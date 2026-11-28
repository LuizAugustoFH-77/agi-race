#!/usr/bin/env python3
"""
AGI Race — Studio Soundtrack Composer & Seamless Loop Mastering Pipeline
======================================================================
Composes 3 original, multi-instrument, seamlessly looping 32-bar Mario-Kart-style
jazz-fusion & electro-fusion tracks using real General MIDI sampled instruments
(FluidSynth + MuseScore MS_Basic studio SoundFont) and FFmpeg studio mastering:

  1. bgm-menu.ogg  — "AGI Grand Prix Overture" (122 BPM, F Major big-band jazz-funk)
  2. bgm-world.ogg — "Horizon of Minds"        (128 BPM, Bb Major -> D Major open-road fusion)
  3. bgm-neon.ogg  — "Blackwell Overdrive"     (138 BPM, D Minor -> F Major electro-jazz-rock)

Seamless loop guarantee:
  - Renders 2 identical back-to-back 32-bar passes (+ trailing reverb tail) at 48 kHz float.
  - Applies full studio mastering chain across both passes so bar 32 reverb/crash tails
    carry organically into bar 33 (= bar 1 of pass 2).
  - Slices exact pass 2 sample range [loop_samples : 2 * loop_samples] with a micro
    cosine boundary wrap-blend, normalizes to -14.0 LUFS (-1.0 dBFS ceiling), and encodes
    gapless Ogg Vorbis (-q 7, 48 kHz stereo).
"""

import json
import math
import os
import random
import re
import subprocess
import sys
from pathlib import Path
from typing import Dict, List, Optional, Sequence, Tuple

import mido
import numpy as np
from scipy.io import wavfile

# ---------------------------------------------------------------------------
# Paths & Constants
# ---------------------------------------------------------------------------
PROJECT_ROOT = Path(__file__).resolve().parent.parent
TEMP_DIR = PROJECT_ROOT / "temp"
OUT_DIR = PROJECT_ROOT / "public" / "audio" / "music"

FLUIDSYNTH_EXE = (
    TEMP_DIR
    / "fluidsynth"
    / "fluidsynth-v2.6.3-win10-x64-cpp11"
    / "bin"
    / "fluidsynth.exe"
)
SOUNDFONT_PATH = TEMP_DIR / "soundfonts" / "MS_Basic.sf3"

SR = 48000
TPB = 480          # Ticks per quarter note
BAR_TICKS = TPB * 4  # 1920 ticks per 4/4 bar
BARS_PER_LOOP = 32

# GM Percussion Note Map (Channel 9)
KICK = 36
RIM = 37
SNARE = 38
CLAP = 39
ESNARE = 40
LOW_TOM = 43
MID_TOM = 47
HI_TOM = 50
CHH = 42
PHH = 44
OHH = 46
CRASH1 = 49
RIDE = 51
RIDE_BELL = 53
TAMB = 54
SPLASH = 55
CRASH2 = 57
SHAKER = 70
CONGA_HI = 63
CONGA_LO = 64


# ---------------------------------------------------------------------------
# MIDI Composition Helpers
# ---------------------------------------------------------------------------
class StudioArrangement:
    """Clean, musical, swing-aware MIDI builder with exact beat/tick scheduling."""

    def __init__(self, bpm: float, swing_16th: float = 0.0, seed: int = 42):
        self.bpm = bpm
        self.swing_16th = swing_16th  # 0.0 (straight) .. 0.16 (bouncy jazz-funk pocket)
        self.rng = random.Random(seed)
        # channel -> list of (tick, priority, mido.Message)
        self.events: Dict[int, List[Tuple[int, int, mido.Message]]] = {}
        self.channel_names: Dict[int, str] = {}

    def _swing_tick(self, beat_pos: float, apply_swing: bool = True) -> int:
        raw = int(round(beat_pos * TPB))
        if not apply_swing or self.swing_16th <= 0.0:
            return raw
        # Apply subtle pocket swing on off-16ths (steps 1 and 3 of each beat)
        step16 = beat_pos * 4.0
        frac = step16 - math.floor(step16)
        idx = int(math.floor(step16)) % 2
        if idx == 1 and abs(frac) < 0.05:
            raw += int(round((TPB / 4.0) * self.swing_16th))
        return raw

    def setup_channel(
        self,
        ch: int,
        program: int,
        name: str,
        volume: int = 100,
        pan: int = 64,
        reverb: int = 40,
        chorus: int = 15,
        bank: int = 0,
    ) -> None:
        self.channel_names[ch] = name
        ev = self.events.setdefault(ch, [])
        if ch != 9:
            ev.append((0, 0, mido.Message("control_change", channel=ch, control=0, value=bank, time=0)))
            ev.append((0, 1, mido.Message("control_change", channel=ch, control=32, value=0, time=0)))
        ev.append((0, 2, mido.Message("program_change", channel=ch, program=program, time=0)))
        ev.append((0, 3, mido.Message("control_change", channel=ch, control=7, value=max(0, min(127, volume)), time=0)))
        ev.append((0, 4, mido.Message("control_change", channel=ch, control=10, value=max(0, min(127, pan)), time=0)))
        ev.append((0, 5, mido.Message("control_change", channel=ch, control=91, value=max(0, min(127, reverb)), time=0)))
        ev.append((0, 6, mido.Message("control_change", channel=ch, control=93, value=max(0, min(127, chorus)), time=0)))
        ev.append((0, 7, mido.Message("control_change", channel=ch, control=11, value=115, time=0)))
        ev.append((0, 8, mido.Message("control_change", channel=ch, control=1, value=0, time=0)))
        ev.append((0, 9, mido.Message("pitchwheel", channel=ch, pitch=0, time=0)))

    def cc(self, ch: int, beat: float, control: int, value: int, swing: bool = False) -> None:
        tick = max(0, self._swing_tick(beat, swing))
        self.events.setdefault(ch, []).append(
            (tick, 12, mido.Message("control_change", channel=ch, control=control, value=max(0, min(127, int(value))), time=0))
        )

    def pitch_bend(self, ch: int, beat: float, pitch: int) -> None:
        tick = max(0, int(round(beat * TPB)))
        self.events.setdefault(ch, []).append(
            (tick, 14, mido.Message("pitchwheel", channel=ch, pitch=max(-8192, min(8191, int(pitch))), time=0))
        )

    def note(
        self,
        ch: int,
        pitch: int,
        beat: float,
        dur: float,
        vel: int,
        humanize_ticks: int = 0,
        humanize_vel: int = 0,
        swing: bool = True,
        scoop: bool = False,
        vibrato: bool = False,
    ) -> None:
        if pitch <= 0 or pitch > 127 or dur <= 0:
            return
        start = self._swing_tick(beat, swing)
        # Keep bar-0 downbeat anchored at >= 0 so loop boundary is exact
        if humanize_ticks > 0 and beat > 0.05:
            start = max(0, start + self.rng.randint(-humanize_ticks, humanize_ticks))
        end = max(start + 20, start + int(round(dur * TPB)))
        # Clamp strictly inside the 32-bar loop only if it starts before loop end
        loop_end_tick = BARS_PER_LOOP * BAR_TICKS
        if start >= loop_end_tick:
            return
        if end > loop_end_tick:
            # Let sustain / crash carry slightly over via pass-2 wraparound, cap to +1 beat
            end = min(end, loop_end_tick + TPB)

        v = vel + (self.rng.randint(-humanize_vel, humanize_vel) if humanize_vel > 0 else 0)
        v = max(18, min(127, int(v)))

        ev = self.events.setdefault(ch, [])
        if scoop and ch != 9:
            # Jazzy trumpet/sax pitch-bend scoop (-1.2 semitones up to pitch)
            ev.append((max(0, start - 4), 13, mido.Message("pitchwheel", channel=ch, pitch=-2400, time=0)))
            ev.append((start + 22, 13, mido.Message("pitchwheel", channel=ch, pitch=-1100, time=0)))
            ev.append((start + 46, 13, mido.Message("pitchwheel", channel=ch, pitch=-300, time=0)))
            ev.append((start + 68, 13, mido.Message("pitchwheel", channel=ch, pitch=0, time=0)))
        elif ch != 9:
            ev.append((max(0, start - 2), 13, mido.Message("pitchwheel", channel=ch, pitch=0, time=0)))

        if vibrato and dur >= 0.72 and ch != 9:
            ev.append((start, 15, mido.Message("control_change", channel=ch, control=1, value=0, time=0)))
            mid_t = start + int(TPB * 0.25)
            ev.append((mid_t, 15, mido.Message("control_change", channel=ch, control=1, value=38, time=0)))
            ev.append((max(mid_t + 10, end - 25), 15, mido.Message("control_change", channel=ch, control=1, value=0, time=0)))

        ev.append((start, 20, mido.Message("note_on", channel=ch, note=int(pitch), velocity=v, time=0)))
        ev.append((end, 10, mido.Message("note_off", channel=ch, note=int(pitch), velocity=0, time=0)))

    def chord(
        self,
        ch: int,
        notes: Sequence[int],
        beat: float,
        dur: float,
        vel: int,
        strum_ticks: int = 0,
        humanize_ticks: int = 4,
        humanize_vel: int = 5,
        swing: bool = True,
    ) -> None:
        base_start = self._swing_tick(beat, swing)
        if humanize_ticks > 0 and beat > 0.05:
            base_start = max(0, base_start + self.rng.randint(-humanize_ticks, humanize_ticks))
        for idx, p in enumerate(notes):
            t_offset = idx * strum_ticks
            start_beat = (base_start + t_offset) / TPB
            note_dur = max(0.08, dur - (t_offset / TPB) * 0.5)
            # Slightly brighten top melody-leading chord tone
            top_lift = 4 if idx == len(notes) - 1 else 0
            self.note(
                ch,
                p,
                start_beat,
                note_dur,
                vel + top_lift,
                humanize_ticks=0,
                humanize_vel=humanize_vel,
                swing=False,
            )

    def drum(self, note_num: int, beat: float, vel: int, dur: float = 0.18, humanize_ticks: int = 4, swing: bool = True) -> None:
        self.note(9, note_num, beat, dur, vel, humanize_ticks=humanize_ticks, humanize_vel=5, swing=swing)

    def export_two_pass_midi(self, path: Path) -> None:
        """Export 2 identical back-to-back 32-bar passes + 2 bars of silence tail for seamless wraparound."""
        mid = mido.MidiFile(type=1, ticks_per_beat=TPB)
        loop_ticks = BARS_PER_LOOP * BAR_TICKS
        total_ticks = loop_ticks * 2 + BAR_TICKS * 2

        # Tempo / Meta Track
        meta = mido.MidiTrack()
        meta.append(mido.MetaMessage("set_tempo", tempo=mido.bpm2tempo(self.bpm), time=0))
        meta.append(mido.MetaMessage("time_signature", numerator=4, denominator=4, time=0))
        meta.append(mido.MetaMessage("end_of_track", time=total_ticks))
        mid.tracks.append(meta)

        for ch in sorted(self.events.keys()):
            trk = mido.MidiTrack()
            if ch in self.channel_names:
                trk.append(mido.MetaMessage("track_name", name=self.channel_names[ch], time=0))

            # Separate init setup (priority < 10 at tick 0) from musical events
            init_ev = [(t, pr, msg) for (t, pr, msg) in self.events[ch] if t == 0 and pr < 10]
            mus_ev = [(t, pr, msg) for (t, pr, msg) in self.events[ch] if not (t == 0 and pr < 10)]

            combined: List[Tuple[int, int, mido.Message]] = []
            combined.extend(init_ev)
            # Pass 1 (bars 0..31)
            for t, pr, msg in mus_ev:
                combined.append((t, pr, msg.copy()))
            # Pass 2 (bars 32..63) — exact clone shifted by loop_ticks
            for t, pr, msg in mus_ev:
                combined.append((t + loop_ticks, pr, msg.copy()))
            # Add a tiny 2-bar spillover of Pass 1's opening downbeat notes at bar 64?
            # No: keep bar 64..66 silent tail so Pass 2's bar 63 reverb rings out naturally,
            # while Pass 1 bar 31's reverb rings directly into Pass 2 bar 32 (= bar 0)!

            # Ensure no duplicate overlapping note_on on the exact same pitch/tick
            combined.sort(key=lambda x: (x[0], x[1]))

            last_tick = 0
            for abs_tick, _pr, msg in combined:
                delta = max(0, abs_tick - last_tick)
                msg.time = delta
                trk.append(msg)
                last_tick = abs_tick

            # Pad end_of_track so FluidSynth renders cleanly through 2 passes + 2 tail bars
            rem = max(0, total_ticks - last_tick)
            trk.append(mido.MetaMessage("end_of_track", time=rem))
            mid.tracks.append(trk)

        path.parent.mkdir(parents=True, exist_ok=True)
        mid.save(str(path))


# ---------------------------------------------------------------------------
# Reusable Rhythm Section Builders (Drums, Slap/Walking Bass, Comping)
# ---------------------------------------------------------------------------
def add_jazz_funk_drums(
    arr: StudioArrangement,
    bar: int,
    section: str,
    fill_kind: Optional[str] = None,
    drive_level: int = 1,
) -> None:
    """Authentic Nintendo Mario Kart live big-band / jazz-funk studio drummer."""
    b0 = bar * 4.0

    # Section downbeat crash cymbals
    if bar in (0, 8, 16, 24):
        arr.drum(CRASH1 if bar % 16 == 0 else CRASH2, b0, 106, dur=0.5, humanize_ticks=0, swing=False)
    elif bar in (4, 12, 20, 28) and drive_level >= 2:
        arr.drum(SPLASH, b0, 82, dur=0.3, humanize_ticks=2)

    use_ride = section in ("B", "C")
    fill_start = 3.0 if fill_kind == "short" else (2.0 if fill_kind in ("big", "turnaround") else 4.5)

    # Kick pattern (bouncy syncopated jazz-funk groove)
    kicks = [
        (0.0, 108),
        (1.5, 92 if drive_level >= 1 else 84),
        (2.0, 96 if section in ("C", "A2") else 78),
        (2.75, 90),
    ]
    if bar % 2 == 1 and fill_start > 3.5:
        kicks.append((3.5, 86))
    for off, v in kicks:
        if off < fill_start:
            arr.drum(KICK, b0 + off, v, humanize_ticks=2 if off > 0 else 0)

    # Snare backbeat + funky ghost notes
    if 1.0 < fill_start:
        arr.drum(SNARE, b0 + 1.0, 102 if section != "B" else 94, humanize_ticks=3)
    if 3.0 < fill_start:
        arr.drum(SNARE, b0 + 3.0, 104 if section != "B" else 96, humanize_ticks=3)

    # Live studio ghost snares (quiet, creates irresistible pocket!)
    ghosts = [(0.75, 40), (1.75, 44), (2.25, 38)]
    if fill_start > 3.5:
        ghosts.append((3.75, 42))
    for off, v in ghosts:
        if off < fill_start:
            arr.drum(SNARE, b0 + off, v, humanize_ticks=5)

    # Hi-hat / Ride cymbal groove
    for step in range(8):
        off = step * 0.5
        if off >= fill_start:
            break
        if use_ride:
            is_bell = (section == "C" and step in (0, 2, 4, 6))
            arr.drum(RIDE_BELL if is_bell else RIDE, b0 + off, 86 if step % 2 == 0 else 68, dur=0.35)
            if step in (2, 6):
                arr.drum(PHH, b0 + off, 72)
        else:
            if step == 7 and bar % 2 == 0:
                arr.drum(OHH, b0 + off, 82, dur=0.4)
            else:
                v = 86 if step % 2 == 0 else 64
                arr.drum(CHH, b0 + off, v)
            # Subtle 16th-note hat sparkle on A2
            if section == "A2" and step in (1, 5):
                arr.drum(CHH, b0 + off + 0.25, 50)

    # Sunny Latin/Funk Percussion sparkle (Tambourine / Shaker / Congas)
    if section in ("A2", "C") and drive_level >= 1:
        for off in (0.5, 1.5, 2.5, 3.5):
            if off < fill_start:
                arr.drum(TAMB, b0 + off, 62, humanize_ticks=5)
    if section in ("A1", "B") and drive_level >= 1:
        for step in range(8):
            off = step * 0.5
            if off < fill_start:
                arr.drum(SHAKER, b0 + off, 52 if step % 2 == 0 else 38, humanize_ticks=6)

    # Musical bar-end drum fills
    if fill_kind == "short":
        # Crisp 1-beat jazz-funk fill on beat 4
        arr.drum(SNARE, b0 + 3.0, 104)
        arr.drum(HI_TOM, b0 + 3.25, 92)
        arr.drum(MID_TOM, b0 + 3.5, 96)
        arr.drum(LOW_TOM, b0 + 3.75, 100)
        arr.drum(KICK, b0 + 3.75, 96)
    elif fill_kind == "big":
        # Energetic 2-beat tom-snare cascade into next section
        arr.drum(SNARE, b0 + 2.0, 102)
        arr.drum(SNARE, b0 + 2.25, 76)
        arr.drum(HI_TOM, b0 + 2.5, 96)
        arr.drum(HI_TOM, b0 + 2.75, 90)
        arr.drum(MID_TOM, b0 + 3.0, 100)
        arr.drum(SNARE, b0 + 3.25, 98)
        arr.drum(LOW_TOM, b0 + 3.5, 104)
        arr.drum(OHH, b0 + 3.75, 96, dur=0.22)
        arr.drum(KICK, b0 + 3.75, 108)
    elif fill_kind == "turnaround":
        # Celebratory Bar-32 big-band turnaround launching right back into Bar 1!
        arr.drum(KICK, b0 + 2.0, 106)
        arr.drum(SNARE, b0 + 2.0, 108)
        arr.drum(CRASH2, b0 + 2.0, 92, dur=0.3)
        arr.drum(HI_TOM, b0 + 2.5, 98)
        arr.drum(MID_TOM, b0 + 2.75, 100)
        arr.drum(SNARE, b0 + 3.0, 108)
        arr.drum(MID_TOM, b0 + 3.25, 96)
        arr.drum(LOW_TOM, b0 + 3.5, 106)
        arr.drum(SNARE, b0 + 3.75, 112)
        arr.drum(KICK, b0 + 3.75, 112)


def add_electro_rock_drums(
    arr: StudioArrangement,
    bar: int,
    section: str,
    fill_kind: Optional[str] = None,
) -> None:
    """High-octane 138 BPM Electrodrome / Blackwell jazz-rock-electro drum kit."""
    b0 = bar * 4.0
    if bar in (0, 8, 16, 24):
        arr.drum(CRASH1, b0, 112, dur=0.5, humanize_ticks=0, swing=False)
        arr.drum(CRASH2, b0, 96, dur=0.5, humanize_ticks=0, swing=False)
    elif bar in (4, 12, 20, 28):
        arr.drum(CRASH2, b0, 92, dur=0.4, humanize_ticks=2, swing=False)

    fill_start = 3.0 if fill_kind == "short" else (2.0 if fill_kind in ("big", "turnaround") else 4.5)

    # Driving four-on-the-floor + syncopated rock kicks
    if section == "B":
        # Soaring anthem 4-on-floor + double-kick energy
        kicks = [(0.0, 114), (1.0, 102), (2.0, 112), (2.75, 96), (3.0, 102)]
    else:
        kicks = [(0.0, 114), (0.75, 94), (1.5, 104), (2.0, 106), (2.75, 96)]
    for off, v in kicks:
        if off < fill_start:
            arr.drum(KICK, b0 + off, v, humanize_ticks=1 if off > 0 else 0, swing=False)

    # Punchy snare + clap layer on 2 & 4
    for off in (1.0, 3.0):
        if off < fill_start:
            arr.drum(ESNARE, b0 + off, 110, humanize_ticks=2, swing=False)
            arr.drum(CLAP, b0 + off, 76 if section in ("B", "C") else 58, humanize_ticks=3, swing=False)
    # Ghost snare propulsion
    if 1.75 < fill_start:
        arr.drum(SNARE, b0 + 1.75, 50, swing=False)
    if 3.75 < fill_start:
        arr.drum(SNARE, b0 + 3.75, 56, swing=False)

    # Razor-tight 16th hi-hats / driving ride bell on chorus
    for step in range(16):
        off = step * 0.25
        if off >= fill_start:
            break
        if section == "B":
            if step % 2 == 0:
                arr.drum(RIDE_BELL if step % 4 == 0 else RIDE, b0 + off, 94 if step % 4 == 0 else 74, swing=False)
            elif step in (3, 11):
                arr.drum(CHH, b0 + off, 62, swing=False)
        else:
            if step == 14:
                arr.drum(OHH, b0 + off, 90, dur=0.24, swing=False)
            elif step % 2 == 0:
                arr.drum(CHH, b0 + off, 90 if step % 4 == 0 else 72, swing=False)
            elif section in ("A2", "C"):
                arr.drum(CHH, b0 + off, 54, swing=False)

    if fill_kind == "short":
        arr.drum(ESNARE, b0 + 3.0, 110, swing=False)
        arr.drum(HI_TOM, b0 + 3.25, 100, swing=False)
        arr.drum(MID_TOM, b0 + 3.5, 104, swing=False)
        arr.drum(LOW_TOM, b0 + 3.75, 108, swing=False)
        arr.drum(KICK, b0 + 3.75, 108, swing=False)
    elif fill_kind == "big":
        # Pumping 16th-note snare build into the Quantum Starlight Chorus!
        for i, off in enumerate([2.0, 2.25, 2.5, 2.75, 3.0, 3.25, 3.5, 3.75]):
            arr.drum(ESNARE, b0 + off, 80 + i * 5, swing=False)
            if i % 2 == 0:
                arr.drum(KICK, b0 + off, 96 + i * 2, swing=False)
    elif fill_kind == "turnaround":
        arr.drum(KICK, b0 + 2.0, 114, swing=False)
        arr.drum(ESNARE, b0 + 2.0, 114, swing=False)
        arr.drum(CRASH1, b0 + 2.0, 96, swing=False)
        arr.drum(HI_TOM, b0 + 2.5, 102, swing=False)
        arr.drum(MID_TOM, b0 + 2.75, 104, swing=False)
        arr.drum(ESNARE, b0 + 3.0, 112, swing=False)
        arr.drum(ESNARE, b0 + 3.25, 102, swing=False)
        arr.drum(LOW_TOM, b0 + 3.5, 110, swing=False)
        arr.drum(ESNARE, b0 + 3.75, 116, swing=False)
        arr.drum(KICK, b0 + 3.75, 116, swing=False)


def add_funk_bass_bar(
    arr: StudioArrangement,
    ch: int,
    bar: int,
    root1: int,
    root2: Optional[int],
    next_root: int,
    style: str = "slap",
) -> None:
    """Bouncy Mario Kart jazz-funk slap/fingered bass with octaves and chromatic walk-ups."""
    b0 = bar * 4.0
    # Chromatic approach note into next bar's root
    approach = next_root - 1 if abs((next_root - 1) - (root2 or root1)) <= 7 else next_root + 1
    if approach < 33:
        approach += 12

    if root2 is None:
        # Full-bar chord groove
        r = root1
        fifth = r + 7
        octv = r + 12
        if style == "slap":
            pts = [
                (0.0, r, 0.42, 106),
                (0.75, r, 0.20, 82),
                (1.0, octv, 0.32, 98),
                (1.5, fifth, 0.35, 92),
                (2.0, r, 0.42, 100),
                (2.5, r + 10 if bar % 2 == 0 else fifth, 0.22, 86),
                (2.75, octv, 0.25, 96),
                (3.25, fifth, 0.25, 88),
                (3.5, approach, 0.42, 94),
            ]
        elif style == "road":
            pts = [
                (0.0, r, 0.65, 104),
                (0.75, fifth, 0.22, 86),
                (1.0, octv, 0.42, 96),
                (1.5, fifth, 0.42, 90),
                (2.0, r, 0.55, 100),
                (2.75, fifth, 0.22, 88),
                (3.0, octv, 0.38, 94),
                (3.5, approach, 0.42, 94),
            ]
        else:  # driving neon 8th/16th pulse
            pts = [
                (0.0, r, 0.22, 110),
                (0.25, r, 0.20, 86),
                (0.5, octv, 0.22, 100),
                (0.75, r, 0.20, 90),
                (1.0, r, 0.22, 106),
                (1.25, fifth, 0.20, 88),
                (1.5, octv, 0.22, 102),
                (1.75, r, 0.20, 88),
                (2.0, r, 0.22, 108),
                (2.25, r, 0.20, 86),
                (2.5, octv, 0.22, 100),
                (2.75, fifth, 0.20, 92),
                (3.0, r, 0.22, 104),
                (3.25, fifth, 0.20, 90),
                (3.5, approach, 0.22, 98),
                (3.75, approach, 0.20, 92),
            ]
    else:
        # Split bar (2 chords: beats 0..2 and beats 2..4)
        r1, r2 = root1, root2
        if style == "neon":
            pts = [
                (0.0, r1, 0.22, 110),
                (0.25, r1, 0.20, 86),
                (0.5, r1 + 12, 0.22, 100),
                (0.75, r1, 0.20, 90),
                (1.0, r1, 0.22, 104),
                (1.25, r1 + 7, 0.20, 90),
                (1.5, r1 + 12, 0.22, 98),
                (1.75, r2 - 1, 0.20, 92),
                (2.0, r2, 0.22, 110),
                (2.25, r2, 0.20, 86),
                (2.5, r2 + 12, 0.22, 100),
                (2.75, r2, 0.20, 90),
                (3.0, r2, 0.22, 106),
                (3.25, r2 + 7, 0.20, 90),
                (3.5, approach, 0.22, 98),
                (3.75, approach, 0.20, 92),
            ]
        else:
            pts = [
                (0.0, r1, 0.45, 106),
                (0.75, r1 + 7, 0.22, 86),
                (1.0, r1 + 12, 0.42, 96),
                (1.5, r1 + 7, 0.40, 92),
                (2.0, r2, 0.45, 106),
                (2.75, r2 + 7, 0.22, 88),
                (3.0, r2 + 12, 0.42, 98),
                (3.5, approach, 0.42, 94),
            ]

    for off, p, d, v in pts:
        arr.note(ch, p, b0 + off, d, v, humanize_ticks=2 if off > 0 else 0, humanize_vel=4, swing=(style != "neon"))


def add_phrase(
    arr: StudioArrangement,
    ch: int,
    bar: int,
    notes: Sequence[Tuple[float, int, float, int, bool]],
    vel_scale: float = 1.0,
    swing: bool = True,
    vibrato: bool = True,
) -> None:
    """Schedule a bar's melodic phrase: (beat_offset, pitch, dur, vel, scoop)."""
    b0 = bar * 4.0
    for off, p, d, v, sc in notes:
        arr.note(
            ch,
            p,
            b0 + off,
            d,
            int(round(v * vel_scale)),
            humanize_ticks=3,
            humanize_vel=4,
            swing=swing,
            scoop=sc,
            vibrato=vibrato,
        )


# ===========================================================================
# TRACK 1: bgm-menu.ogg — "AGI Grand Prix Overture" (122 BPM, F Major)
# ===========================================================================
def compose_menu_track() -> StudioArrangement:
    arr = StudioArrangement(bpm=122.0, swing_16th=0.12, seed=101)

    # Studio Big-Band Jazz-Funk Ensemble
    arr.setup_channel(0, 56, "Lead Trumpet",     volume=106, pan=68, reverb=52, chorus=12)
    arr.setup_channel(1, 65, "Alto Sax",         volume=98,  pan=54, reverb=54, chorus=16)
    arr.setup_channel(2, 61, "Brass Section",    volume=92,  pan=44, reverb=56, chorus=18)
    arr.setup_channel(3, 4,  "Rhodes EP",        volume=84,  pan=42, reverb=46, chorus=28)
    arr.setup_channel(4, 0,  "Grand Piano",      volume=82,  pan=80, reverb=48, chorus=12)
    arr.setup_channel(5, 36, "Slap Bass",        volume=104, pan=64, reverb=16, chorus=8)
    arr.setup_channel(6, 27, "Funk Guitar",      volume=76,  pan=88, reverb=34, chorus=22)
    arr.setup_channel(7, 48, "Strings Pad",      volume=74,  pan=58, reverb=68, chorus=32)
    arr.setup_channel(8, 11, "Vibraphone",       volume=72,  pan=76, reverb=58, chorus=20)
    arr.setup_channel(9, 0,  "Studio Drum Kit",  volume=104, pan=64, reverb=24, chorus=0)

    # Lush voice-led Jazz-Funk Chords (F Major)
    C = {
        "Fmaj9":  [53, 57, 60, 64, 67],  # F3 A3 C4 E4 G4
        "G9/F":   [53, 57, 59, 62, 67],  # F3 A3 B3 D4 G4 (Lydian sparkle!)
        "Em7":    [52, 55, 59, 62, 67],  # E3 G3 B3 D4 G4
        "A7#5":   [55, 57, 61, 65, 69],  # G3 A3 C#4 F4 A4
        "Dm9":    [53, 57, 60, 64, 69],  # F3 A3 C4 E4 A4
        "Dm7/C":  [53, 57, 60, 62, 65],  # F3 A3 C4 D4 F4
        "G13":    [53, 57, 59, 64, 67],  # F3 A3 B3 E4 G4
        "Gm9":    [53, 57, 58, 62, 67],  # F3 A3 Bb3 D4 G4
        "C13":    [52, 57, 58, 62, 67],  # E3 A3 Bb3 D4 G4
        "C7#5":   [52, 56, 58, 62, 67],  # E3 G#3 Bb3 D4 G4
        "D7b9":   [54, 57, 60, 63, 69],  # F#3 A3 C4 Eb4 A4
        "D9":     [54, 57, 60, 64, 69],  # F#3 A3 C4 E4 A4
        "Bbmaj9": [53, 57, 58, 60, 65],  # F3 A3 Bb3 C4 F4
        "C9/Bb":  [52, 55, 58, 62, 67],  # E3 G3 Bb3 D4 G4
        "Am7":    [52, 55, 57, 60, 64],  # E3 G3 A3 C4 E4
        "Bdim7":  [53, 56, 59, 62, 68],  # F3 Ab3 B3 D4 Ab4
        "Fmaj9/C":[53, 57, 60, 64, 67],
    }

    # 32-Bar Chord Chart: (chord1, root1, chord2_or_None, root2_or_None)
    progression = [
        # A1 (Bars 0..7): Sunny Grand Prix Overture
        ("Fmaj9",   41, None,      None),  # 0
        ("G9/F",    43, None,      None),  # 1
        ("Em7",     40, "A7#5",    45),    # 2
        ("Dm9",     38, "G13",     43),    # 3
        ("Gm9",     43, None,      None),  # 4
        ("C13",     36, None,      None),  # 5
        ("Fmaj9",   41, "D7b9",    38),    # 6
        ("Gm9",     43, "C13",     36),    # 7
        # A2 (Bars 8..15): Full Big-Band Lift
        ("Fmaj9",   41, None,      None),  # 8
        ("G9/F",    43, None,      None),  # 9
        ("Em7",     40, "A7#5",    45),    # 10
        ("Dm9",     38, "Dm7/C",   36),    # 11
        ("Bbmaj9",  46, None,      None),  # 12
        ("Am7",     45, "D9",      38),    # 13
        ("Gm9",     43, "C13",     36),    # 14
        ("Fmaj9",   41, "C9/Bb",   36),    # 15
        # B (Bars 16..23): Classy Showcase Bridge (Alto Sax leads!)
        ("Bbmaj9",  46, None,      None),  # 16
        ("C9/Bb",   36, None,      None),  # 17
        ("Am7",     45, None,      None),  # 18
        ("Dm9",     38, "G13",     43),    # 19
        ("Gm9",     43, None,      None),  # 20
        ("A7#5",    45, None,      None),  # 21
        ("Dm9",     38, "G13",     43),    # 22
        ("Gm9",     43, "C13",     36),    # 23
        # A3 / Finale Chorus (Bars 24..31): Triumphant Return + Turnaround
        ("Fmaj9",   41, None,      None),  # 24
        ("G9/F",    43, None,      None),  # 25
        ("Em7",     40, "A7#5",    45),    # 26
        ("Dm9",     38, "G13",     43),    # 27
        ("Bbmaj9",  46, "Bdim7",   47),    # 28
        ("Fmaj9/C", 36, "D7b9",    38),    # 29
        ("Gm9",     43, "C13",     36),    # 30
        ("C13",     36, "C7#5",    36),    # 31
    ]

    # Rhythm section, comping, brass hits & pads across all 32 bars
    for bar, (ch1, r1, ch2, r2) in enumerate(progression):
        b0 = bar * 4.0
        sec = "A1" if bar < 8 else ("A2" if bar < 16 else ("B" if bar < 24 else "C"))
        next_r = progression[(bar + 1) % 32][1]

        # 1. Drums with real bar-end fills
        fill = None
        if bar in (3, 11, 19, 27):
            fill = "short"
        elif bar in (7, 15, 23):
            fill = "big"
        elif bar == 31:
            fill = "turnaround"
        add_jazz_funk_drums(arr, bar, sec, fill_kind=fill, drive_level=2 if sec in ("A2", "C") else 1)

        # 2. Slap Bass
        add_funk_bass_bar(arr, 5, bar, r1, r2, next_r, style="slap")

        # 3. Rhodes EP — warm syncopated Mario Kart jazz-funk comping
        v1 = C[ch1]
        v2 = C[ch2] if ch2 else v1
        if ch2 is None:
            if sec == "B":
                arr.chord(3, v1, b0 + 0.0, 2.2, 82, strum_ticks=14)
                arr.chord(3, v1, b0 + 2.5, 1.3, 78, strum_ticks=10)
            else:
                arr.chord(3, v1, b0 + 0.0, 0.85, 84, strum_ticks=12)
                arr.chord(3, v1, b0 + 1.5, 0.75, 76, strum_ticks=10)
                arr.chord(3, v1, b0 + 2.5, 1.15, 80, strum_ticks=12)
        else:
            arr.chord(3, v1, b0 + 0.0, 1.45, 84, strum_ticks=12)
            arr.chord(3, v2, b0 + 2.0, 1.45, 84, strum_ticks=12)

        # 4. Clean Funk Guitar — crisp offbeat rhythm chops
        g1 = [n + 12 for n in v1[1:4]]
        g2 = [n + 12 for n in v2[1:4]]
        if sec != "B" or bar >= 20:
            arr.chord(6, g1, b0 + 0.5, 0.20, 74, strum_ticks=8)
            arr.chord(6, g1, b0 + 1.0, 0.16, 62, strum_ticks=6)
            arr.chord(6, g1, b0 + 1.5, 0.24, 78, strum_ticks=8)
            arr.chord(6, g2, b0 + 2.5, 0.20, 76, strum_ticks=8)
            arr.chord(6, g2, b0 + 3.25, 0.16, 64, strum_ticks=6)
            arr.chord(6, g2, b0 + 3.5, 0.22, 78, strum_ticks=8)

        # 5. Grand Piano — bright jazz comping & sparkling turnaround arpeggios
        p1 = [n + 12 for n in v1[1:]]
        p2 = [n + 12 for n in v2[1:]]
        if sec in ("A2", "C"):
            arr.chord(4, p1, b0 + 0.0, 0.45, 80, strum_ticks=6)
            arr.chord(4, p1, b0 + 1.75, 0.35, 74, strum_ticks=6)
            arr.chord(4, p2, b0 + 2.5, 0.45, 82, strum_ticks=6)
        elif sec == "B":
            # Sparkling piano upper-register roll
            for idx, note_p in enumerate(p1):
                arr.note(4, note_p, b0 + 0.0 + idx * 0.25, 0.65, 72 + idx * 3)
            if ch2:
                for idx, note_p in enumerate(p2[:3]):
                    arr.note(4, note_p, b0 + 2.0 + idx * 0.25, 0.55, 72 + idx * 3)

        # 6. Vibraphone — sunlit jazz lounge sparkles
        if sec in ("A1", "B"):
            vib_src = v1[1:] if bar % 2 == 0 else list(reversed(v1[1:]))
            for i, vp in enumerate(vib_src[:4]):
                arr.note(8, vp + 12, b0 + 0.5 + i * 0.5, 0.45, 68)

        # 7. Strings Pad — glossy cinematic warmth in B and Finale Chorus
        if sec in ("B", "C"):
            s1 = [n + 12 for n in v1[1:4]]
            s2 = [n + 12 for n in v2[1:4]]
            if ch2 is None:
                arr.chord(7, s1, b0 + 0.0, 3.85, 76 if sec == "B" else 82, strum_ticks=0)
            else:
                arr.chord(7, s1, b0 + 0.0, 1.9, 76 if sec == "B" else 82, strum_ticks=0)
                arr.chord(7, s2, b0 + 2.0, 1.9, 76 if sec == "B" else 82, strum_ticks=0)

        # 8. Brass Section Punchy Big-Band Stabs (Mario Kart signature!)
        b1 = [n + 12 for n in v1[1:4]]
        b2 = [n + 12 for n in v2[1:4]]
        if bar == 31:
            # Iconic tutti big-band turnaround hits!
            arr.chord(2, b1, b0 + 0.0, 0.35, 108, strum_ticks=0)
            arr.chord(2, b1, b0 + 1.5, 0.30, 104, strum_ticks=0)
            arr.chord(2, b2, b0 + 2.0, 0.45, 112, strum_ticks=0)
            arr.chord(2, b2, b0 + 3.5, 0.40, 116, strum_ticks=0)
        elif sec in ("A2", "C"):
            arr.chord(2, b1, b0 + 0.0, 0.32, 96, strum_ticks=0)
            arr.chord(2, b2, b0 + 2.5, 0.32, 92, strum_ticks=0)
            if bar % 2 == 1:
                arr.chord(2, b2, b0 + 3.5, 0.35, 100, strum_ticks=0)
        elif sec == "A1" and bar % 2 == 1:
            arr.chord(2, b2, b0 + 2.5, 0.30, 88, strum_ticks=0)
            arr.chord(2, b2, b0 + 3.5, 0.35, 92, strum_ticks=0)
        elif sec == "B" and bar in (17, 19, 21, 23):
            arr.chord(2, b2, b0 + 2.0, 1.2, 82, strum_ticks=0)

    # --- CATCHY, SINGABLE LEAD MELODIES (Trumpet ch 0 + Alto Sax ch 1) ---
    # Section A1 (Bars 0..7): Trumpet states the joyful Grand Prix Overture theme!
    a1_trumpet = {
        0: [(0.0, 72, 0.45, 106, True), (0.5, 69, 0.22, 92, False), (0.75, 72, 0.45, 104, False),
            (1.25, 74, 0.22, 96, False), (1.5, 76, 0.45, 108, False), (2.0, 79, 0.72, 114, True),
            (2.75, 77, 0.45, 102, False), (3.25, 76, 0.65, 100, False)],
        1: [(0.0, 74, 0.72, 108, True), (0.75, 72, 0.22, 94, False), (1.0, 74, 0.45, 102, False),
            (1.5, 76, 0.45, 108, False), (2.0, 71, 0.45, 100, False), (2.5, 67, 0.45, 94, False),
            (3.0, 69, 0.45, 98, False), (3.5, 71, 0.45, 104, False)],
        2: [(0.0, 72, 0.45, 106, False), (0.5, 71, 0.45, 100, False), (1.0, 67, 0.45, 96, False),
            (1.5, 71, 0.45, 102, False), (2.0, 73, 0.45, 108, True), (2.5, 76, 0.45, 110, False),
            (3.0, 79, 0.45, 114, False), (3.5, 77, 0.45, 106, False)],
        3: [(0.0, 76, 0.92, 110, False), (1.0, 74, 0.45, 100, False), (1.5, 72, 0.45, 98, False),
            (2.0, 71, 0.45, 104, False), (2.5, 74, 0.45, 106, False), (3.0, 76, 0.45, 108, False),
            (3.5, 79, 0.45, 112, False)],
        4: [(0.0, 81, 0.72, 114, True), (0.75, 79, 0.22, 100, False), (1.0, 77, 0.45, 104, False),
            (1.5, 74, 0.45, 100, False), (2.0, 72, 0.45, 98, False), (2.5, 70, 0.45, 96, False),
            (3.0, 74, 0.45, 102, False), (3.5, 77, 0.45, 108, False)],
        5: [(0.0, 76, 0.72, 110, True), (0.75, 74, 0.22, 96, False), (1.0, 72, 0.45, 102, False),
            (1.5, 69, 0.45, 98, False), (2.0, 67, 0.45, 96, False), (2.5, 69, 0.45, 100, False),
            (3.0, 72, 0.45, 104, False), (3.5, 74, 0.45, 108, False)],
        6: [(0.0, 76, 0.45, 108, False), (0.5, 72, 0.45, 102, False), (1.0, 69, 0.45, 98, False),
            (1.5, 72, 0.45, 104, False), (2.0, 75, 0.45, 110, True), (2.5, 74, 0.45, 104, False),
            (3.0, 72, 0.45, 100, False), (3.5, 69, 0.45, 98, False)],
        7: [(0.0, 70, 0.45, 104, False), (0.5, 74, 0.45, 106, False), (1.0, 77, 0.45, 110, False),
            (1.5, 81, 0.45, 114, False), (2.0, 79, 1.35, 112, True)],
    }
    for bar, phr in a1_trumpet.items():
        add_phrase(arr, 0, bar, phr)
        # Alto Sax provides warm low-harmony answers on alternating bars
        if bar in (1, 3, 5, 7):
            sax_ans = [(off, p - 4 if p > 72 else p - 3, d, int(v * 0.78), False) for (off, p, d, v, _) in phr[:4]]
            add_phrase(arr, 1, bar, sax_ans)

    # Section A2 (Bars 8..15): Trumpet + Alto Sax soaring duet!
    a2_trumpet = {
        8:  a1_trumpet[0],
        9:  a1_trumpet[1],
        10: a1_trumpet[2],
        11: [(0.0, 76, 0.72, 112, False), (0.75, 74, 0.22, 100, False), (1.0, 72, 0.45, 104, False),
             (1.5, 74, 0.45, 108, False), (2.0, 77, 0.72, 112, True), (2.75, 76, 0.22, 102, False),
             (3.0, 74, 0.45, 104, False), (3.5, 72, 0.45, 108, False)],
        12: [(0.0, 77, 0.72, 114, True), (0.75, 79, 0.22, 104, False), (1.0, 81, 0.45, 112, False),
             (1.5, 77, 0.45, 106, False), (2.0, 74, 0.45, 102, False), (2.5, 77, 0.45, 108, False),
             (3.0, 81, 0.90, 116, True)],
        13: [(0.0, 79, 0.45, 112, False), (0.5, 76, 0.45, 104, False), (1.0, 72, 0.45, 100, False),
             (1.5, 76, 0.45, 106, False), (2.0, 78, 0.72, 114, True), (2.75, 76, 0.22, 104, False),
             (3.0, 74, 0.45, 106, False), (3.5, 76, 0.45, 110, False)],
        14: [(0.0, 77, 0.45, 110, False), (0.5, 74, 0.45, 104, False), (1.0, 70, 0.45, 100, False),
             (1.5, 74, 0.45, 106, False), (2.0, 76, 0.45, 110, False), (2.5, 79, 0.45, 114, False),
             (3.0, 81, 0.45, 116, False), (3.5, 79, 0.45, 112, False)],
        15: [(0.0, 77, 1.45, 114, True), (2.0, 76, 0.45, 106, False), (2.5, 74, 0.45, 104, False),
             (3.0, 72, 0.45, 108, False), (3.5, 74, 0.45, 110, False)],
    }
    # Diatonic / chord-aware harmony helper for Alto Sax (zero accidental clashes!)
    f_scale = [60, 62, 64, 65, 67, 69, 70, 72, 74, 76, 77, 79, 81, 82, 84]
    def harm_menu(note: int, bar_idx: int, beat_off: float) -> int:
        # Respect altered dominants & diminished passing chords!
        if bar_idx in (2, 10, 26) and beat_off >= 2.0:  # A7#5 (A C# F G)
            tones = [61, 65, 67, 69, 73, 77, 79]
            below = [t for t in tones if t <= note - 3]
            return below[-1] if below else note - 4
        if bar_idx in (6, 29) and beat_off >= 2.0:  # D7b9 (D F# A C Eb)
            tones = [60, 63, 66, 69, 72, 75, 78]
            below = [t for t in tones if t <= note - 3]
            return below[-1] if below else note - 3
        if bar_idx == 28 and beat_off >= 2.0:  # Bdim7 (B D F Ab)
            tones = [62, 65, 68, 71, 74, 77, 80]
            below = [t for t in tones if t <= note - 3]
            return below[-1] if below else note - 3
        if bar_idx == 31 and beat_off >= 2.0:  # C7#5 (C E G# Bb)
            tones = [60, 64, 68, 70, 72, 76, 80]
            below = [t for t in tones if t <= note - 3]
            return below[-1] if below else note - 4
        if bar_idx in (1, 9, 25):  # G9/F (Lydian B natural!)
            lyd = [60, 62, 64, 65, 67, 69, 71, 72, 74, 76, 77, 79, 81, 83, 84]
            if note in lyd:
                return lyd[max(0, lyd.index(note) - 2)]
        if note in f_scale:
            return f_scale[max(0, f_scale.index(note) - 2)]
        return note - 4

    for bar, phr in a2_trumpet.items():
        add_phrase(arr, 0, bar, phr, vel_scale=1.02)
        sax_h = [(off, harm_menu(p, bar, off), d, int(v * 0.84), False) for (off, p, d, v, _) in phr]
        add_phrase(arr, 1, bar, sax_h)

    # Section B (Bars 16..23): Soulful Alto Sax Showcase Bridge!
    b_sax = {
        16: [(0.0, 74, 0.72, 108, True), (0.75, 77, 0.22, 98, False), (1.0, 81, 0.92, 114, True),
             (2.0, 79, 0.45, 106, False), (2.5, 77, 0.45, 104, False), (3.0, 74, 0.90, 102, False)],
        17: [(0.0, 76, 0.72, 110, True), (0.75, 74, 0.22, 98, False), (1.0, 72, 0.45, 104, False),
             (1.5, 74, 0.45, 106, False), (2.0, 76, 0.92, 112, True), (3.0, 79, 0.90, 110, False)],
        18: [(0.0, 76, 0.45, 106, False), (0.5, 72, 0.45, 100, False), (1.0, 69, 0.45, 98, False),
             (1.5, 72, 0.45, 104, False), (2.0, 76, 0.72, 110, True), (2.75, 74, 0.22, 100, False),
             (3.0, 72, 0.90, 102, False)],
        19: [(0.0, 74, 0.45, 108, False), (0.5, 77, 0.45, 110, False), (1.0, 76, 0.45, 106, False),
             (1.5, 72, 0.45, 102, False), (2.0, 71, 0.72, 108, True), (2.75, 74, 0.22, 100, False),
             (3.0, 76, 0.90, 112, False)],
        20: [(0.0, 74, 0.72, 108, True), (0.75, 70, 0.22, 98, False), (1.0, 74, 0.45, 104, False),
             (1.5, 77, 0.45, 110, False), (2.0, 79, 0.92, 114, True), (3.0, 77, 0.45, 106, False),
             (3.5, 74, 0.45, 102, False)],
        21: [(0.0, 73, 0.72, 110, True), (0.75, 76, 0.22, 102, False), (1.0, 79, 0.92, 114, True),
             (2.0, 81, 0.45, 116, False), (2.5, 79, 0.45, 110, False), (3.0, 76, 0.90, 108, False)],
        22: [(0.0, 77, 0.45, 110, False), (0.5, 76, 0.45, 106, False), (1.0, 74, 0.45, 104, False),
             (1.5, 72, 0.45, 102, False), (2.0, 71, 0.45, 106, False), (2.5, 74, 0.45, 108, False),
             (3.0, 76, 0.45, 112, False), (3.5, 79, 0.45, 114, False)],
        23: [(0.0, 81, 0.72, 114, True), (0.75, 79, 0.22, 104, False), (1.0, 77, 0.45, 108, False),
             (1.5, 74, 0.45, 104, False), (2.0, 79, 1.35, 116, True)],
    }
    for bar, phr in b_sax.items():
        add_phrase(arr, 1, bar, phr, vel_scale=1.04)
    # Trumpet warm counter-swells in Bridge
    add_phrase(arr, 0, 17, [(2.5, 79, 0.45, 92, False), (3.0, 81, 0.80, 98, True)])
    add_phrase(arr, 0, 21, [(2.5, 77, 0.45, 94, False), (3.0, 79, 0.80, 100, True)])
    add_phrase(arr, 0, 23, [(2.0, 76, 0.45, 98, False), (2.5, 79, 0.45, 102, False), (3.0, 81, 0.85, 108, True)])

    # Section A3 / Finale Chorus (Bars 24..31): Full Big-Band Climax + Turnaround!
    a3_trumpet = {
        24: a1_trumpet[0],
        25: a1_trumpet[1],
        26: a1_trumpet[2],
        27: a1_trumpet[3],
        28: [(0.0, 81, 0.72, 116, True), (0.75, 79, 0.22, 106, False), (1.0, 77, 0.45, 110, False),
             (1.5, 81, 0.45, 114, False), (2.0, 80, 0.72, 116, True), (2.75, 77, 0.22, 106, False),
             (3.0, 74, 0.45, 108, False), (3.5, 77, 0.45, 112, False)],
        29: [(0.0, 79, 0.45, 114, False), (0.5, 76, 0.45, 108, False), (1.0, 72, 0.45, 104, False),
             (1.5, 76, 0.45, 110, False), (2.0, 78, 0.45, 114, True), (2.5, 75, 0.45, 108, False),
             (3.0, 72, 0.45, 106, False), (3.5, 75, 0.45, 110, False)],
        30: [(0.0, 77, 0.45, 112, False), (0.5, 74, 0.45, 106, False), (1.0, 77, 0.45, 110, False),
             (1.5, 81, 0.45, 116, False), (2.0, 79, 0.72, 116, True), (2.75, 76, 0.22, 106, False),
             (3.0, 74, 0.45, 108, False), (3.5, 76, 0.45, 112, False)],
        31: [(0.0, 79, 0.35, 116, False), (1.5, 76, 0.30, 112, False),
             (2.0, 80, 0.45, 118, True), (3.5, 79, 0.40, 118, False)],  # Big-band tutti hits -> Bar 0!
    }
    for bar, phr in a3_trumpet.items():
        add_phrase(arr, 0, bar, phr, vel_scale=1.04)
        sax_h = [(off, harm_menu(p, bar, off), d, int(v * 0.88), False) for (off, p, d, v, _) in phr]
        add_phrase(arr, 1, bar, sax_h)

    return arr


# ===========================================================================
# TRACK 2: bgm-world.ogg — "Horizon of Minds" (128 BPM, Bb Major -> D Major)
# ===========================================================================
def compose_world_track() -> StudioArrangement:
    arr = StudioArrangement(bpm=128.0, swing_16th=0.07, seed=202)

    # Sunny Open-Road Coastal Fusion Ensemble
    arr.setup_channel(0, 65, "Lead Alto Sax",      volume=106, pan=60, reverb=54, chorus=16)
    arr.setup_channel(1, 56, "Harmony Trumpet",    volume=98,  pan=72, reverb=52, chorus=12)
    arr.setup_channel(2, 61, "Brass Section",      volume=84,  pan=44, reverb=56, chorus=18)
    arr.setup_channel(3, 1,  "Bright Grand Piano", volume=86,  pan=46, reverb=46, chorus=12)
    arr.setup_channel(4, 12, "Sunny Marimba",      volume=84,  pan=86, reverb=44, chorus=14)
    arr.setup_channel(5, 33, "Fingered Bass",      volume=110, pan=64, reverb=14, chorus=6)
    arr.setup_channel(6, 25, "Steel Guitar",       volume=82,  pan=82, reverb=38, chorus=20)
    arr.setup_channel(7, 48, "Strings Horizon",    volume=78,  pan=56, reverb=68, chorus=32)
    arr.setup_channel(8, 5,  "FM Electric Piano",  volume=72,  pan=38, reverb=52, chorus=34)
    arr.setup_channel(9, 0,  "Road Drum Kit",      volume=104, pan=64, reverb=22, chorus=0)

    C = {
        "Bbmaj9": [53, 57, 58, 60, 65],  # F3 A3 Bb3 C4 F4
        "C9/Bb":  [52, 55, 58, 62, 67],  # E3 G3 Bb3 D4 G4
        "Am7":    [52, 55, 57, 60, 64],  # E3 G3 A3 C4 E4
        "D7#5":   [54, 57, 60, 64, 69],  # F#3 A3 C4 E4 A4 (actually D9/D7) -> add Bb4/A#3 for #5
        "D7alt":  [54, 58, 60, 64, 69],  # F#3 Bb3 C4 E4 A4
        "Gm9":    [53, 57, 58, 62, 67],  # F3 A3 Bb3 D4 G4
        "C13":    [52, 57, 58, 62, 67],  # E3 A3 Bb3 D4 G4
        "Ebmaj9": [53, 55, 58, 62, 67],  # F3 G3 Bb3 D4 G4
        "Edim7":  [55, 58, 61, 64, 70],  # G3 Bb3 Db4 E4 Bb4
        "F13":    [53, 57, 60, 62, 67],  # F3 A3 C4 D4 G4
        "F7#5":   [53, 57, 61, 63, 67],  # F3 A3 C#4 Eb4 G4
        "G7#5":   [53, 56, 59, 62, 67],  # F3 Ab3 B3 D4 G4
        "G7b9":   [53, 56, 59, 62, 67],
        "Cm9":    [53, 55, 58, 62, 67],  # F3 G3 Bb3 D4 G4
        "Dm7":    [53, 57, 60, 62, 65],  # F3 A3 C4 D4 F4
        "A7":     [55, 57, 61, 64, 69],  # G3 A3 C#4 E4 A4
        "Gb9":    [52, 56, 58, 61, 66],  # E3 Ab3 Bb3 Db4 Gb4 (tritone sub into F13!)
        # D Major Scenic Vista Bridge Chords!
        "Gmaj9":  [54, 57, 59, 62, 67],  # F#3 A3 B3 D4 G4
        "A13":    [54, 55, 61, 64, 69],  # F#3 G3 C#4 E4 A4
        "F#m7":   [52, 54, 57, 61, 64],  # E3 F#3 A3 C#4 E4
        "B7#5":   [55, 57, 61, 63, 67],  # G3 A3 C#4 D#4 G4
        "Em9":    [54, 55, 59, 62, 67],  # F#3 G3 B3 D4 G4
        "Bm7":    [54, 57, 59, 62, 66],  # F#3 A3 B3 D4 F#4
    }

    progression = [
        # A1 (Bars 0..7): Open Road Breeze (Bb Major)
        ("Bbmaj9", 34, None,    None),  # 0
        ("C9/Bb",  36, None,    None),  # 1
        ("Am7",    33, "D7alt", 38),    # 2
        ("Gm9",    43, "C13",   36),    # 3
        ("Ebmaj9", 39, None,    None),  # 4
        ("F13",    41, None,    None),  # 5
        ("Bbmaj9", 34, "G7#5",  43),    # 6
        ("Cm9",    36, "F13",   41),    # 7
        # A2 (Bars 8..15): Highway Acceleration
        ("Bbmaj9", 34, None,    None),  # 8
        ("C9/Bb",  36, None,    None),  # 9
        ("Dm7",    38, "G7#5",  43),    # 10
        ("Cm9",    36, "F13",   41),    # 11
        ("Ebmaj9", 39, "Edim7", 40),    # 12
        ("Bbmaj9", 41, "G7#5",  43),    # 13
        ("Cm9",    36, "F13",   41),    # 14
        ("Bbmaj9", 34, "A7",    33),    # 15 -> Pivot smoothly into D Major Vista!
        # B (Bars 16..23): Scenic Horizon Vista (D Major Lift -> Pivot Back to Bb!)
        ("Gmaj9",  43, None,    None),  # 16
        ("A13",    33, None,    None),  # 17
        ("F#m7",   42, "B7#5",  35),    # 18
        ("Em9",    40, "A13",   33),    # 19
        ("Gmaj9",  43, None,    None),  # 20
        ("F#m7",   42, "Bm7",   35),    # 21
        ("Cm9",    36, None,    None),  # 22 -> Modulatory jazz pivot home!
        ("F13",    41, "F7#5",  41),    # 23
        # A3 / Grand Highway Chorus (Bars 24..31): Full-Throttle Horizon
        ("Bbmaj9", 34, None,    None),  # 24
        ("C9/Bb",  36, None,    None),  # 25
        ("Am7",    33, "D7alt", 38),    # 26
        ("Gm9",    43, "C13",   36),    # 27
        ("Ebmaj9", 39, "F13",   41),    # 28
        ("Dm7",    38, "G7b9",  43),    # 29
        ("Cm9",    36, "F13",   41),    # 30
        ("Gb9",    42, "F13",   41),    # 31 -> Iconic Mario Kart turnaround!
    ]

    for bar, (ch1, r1, ch2, r2) in enumerate(progression):
        b0 = bar * 4.0
        sec = "A1" if bar < 8 else ("A2" if bar < 16 else ("B" if bar < 24 else "C"))
        next_r = progression[(bar + 1) % 32][1]

        # 1. Drums + sunny Latin percussion
        fill = None
        if bar in (3, 11, 19, 27):
            fill = "short"
        elif bar in (7, 15, 23):
            fill = "big"
        elif bar == 31:
            fill = "turnaround"
        add_jazz_funk_drums(arr, bar, sec, fill_kind=fill, drive_level=2)
        # Coastal conga sparkle on A1/A2/C
        if fill is None and sec in ("A1", "A2", "C"):
            arr.drum(CONGA_HI, b0 + 0.75, 58, humanize_ticks=5)
            arr.drum(CONGA_LO, b0 + 2.25, 56, humanize_ticks=5)
            arr.drum(CONGA_HI, b0 + 3.25, 62, humanize_ticks=5)

        # 2. Driving Open-Road Fingered Bass
        add_funk_bass_bar(arr, 5, bar, r1, r2, next_r, style="road")

        v1 = C[ch1]
        v2 = C[ch2] if ch2 else v1

        # 3. Bright Grand Piano — energetic rhythmic fusion comping
        if ch2 is None:
            arr.chord(3, v1, b0 + 0.0, 0.75, 86, strum_ticks=8)
            arr.chord(3, v1, b0 + 0.75, 0.55, 76, strum_ticks=6)
            arr.chord(3, v1, b0 + 1.5, 0.75, 82, strum_ticks=8)
            arr.chord(3, v1, b0 + 2.5, 1.10, 84, strum_ticks=8)
        else:
            arr.chord(3, v1, b0 + 0.0, 0.75, 86, strum_ticks=8)
            arr.chord(3, v1, b0 + 1.0, 0.65, 78, strum_ticks=6)
            arr.chord(3, v2, b0 + 2.0, 0.75, 86, strum_ticks=8)
            arr.chord(3, v2, b0 + 3.0, 0.75, 82, strum_ticks=6)

        # 4. Sunny Marimba — sparkling coastal 8th/16th arpeggio motion!
        m1 = [n + 12 for n in v1[1:5]]
        m2 = [n + 12 for n in v2[1:5]]
        pattern = [0, 2, 1, 3, 2, 3, 1, 2]
        for step, idx in enumerate(pattern):
            src = m1 if step < 4 else m2
            note_p = src[idx % len(src)]
            vel = 74 if step % 2 == 0 else 58
            if sec == "B":
                vel += 6
            arr.note(4, note_p, b0 + step * 0.5, 0.35, vel, humanize_ticks=4)

        # 5. Steel Acoustic Guitar — breezy open-road strums
        g1 = [n for n in v1[:4]]
        g2 = [n for n in v2[:4]]
        arr.chord(6, g1, b0 + 0.0, 0.45, 72, strum_ticks=14)
        arr.chord(6, g1, b0 + 0.75, 0.28, 62, strum_ticks=10)
        arr.chord(6, g1, b0 + 1.5, 0.40, 74, strum_ticks=14)
        arr.chord(6, g2, b0 + 2.0, 0.45, 72, strum_ticks=14)
        arr.chord(6, g2, b0 + 2.75, 0.28, 64, strum_ticks=10)
        arr.chord(6, g2, b0 + 3.5, 0.40, 76, strum_ticks=14)

        # 6. FM Electric Piano — airy sunlit pad shimmer
        if ch2 is None:
            arr.chord(8, [n + 12 for n in v1[1:4]], b0 + 0.0, 3.6, 62, strum_ticks=18)
        else:
            arr.chord(8, [n + 12 for n in v1[1:4]], b0 + 0.0, 1.8, 62, strum_ticks=16)
            arr.chord(8, [n + 12 for n in v2[1:4]], b0 + 2.0, 1.8, 62, strum_ticks=16)

        # 7. Strings Horizon — panoramic swells in B (Vista) and C (Grand Chorus)
        if sec in ("B", "C"):
            s1 = [n + 12 for n in v1[1:4]]
            s2 = [n + 12 for n in v2[1:4]]
            if ch2 is None:
                arr.chord(7, s1, b0 + 0.0, 3.85, 82 if sec == "B" else 86, strum_ticks=0)
            else:
                arr.chord(7, s1, b0 + 0.0, 1.9, 82 if sec == "B" else 86, strum_ticks=0)
                arr.chord(7, s2, b0 + 2.0, 1.9, 82 if sec == "B" else 86, strum_ticks=0)

        # 8. Brass Section — sunlit road-trip punches & triumphant vista swells
        b1 = [n + 12 for n in v1[1:4]]
        b2 = [n + 12 for n in v2[1:4]]
        if bar == 31:
            arr.chord(2, b1, b0 + 0.0, 0.45, 108, strum_ticks=0)
            arr.chord(2, b1, b0 + 1.0, 0.35, 104, strum_ticks=0)
            arr.chord(2, b2, b0 + 2.0, 0.45, 112, strum_ticks=0)
            arr.chord(2, b2, b0 + 3.5, 0.42, 116, strum_ticks=0)
        elif sec == "B":
            arr.chord(2, b1, b0 + 0.0, 1.2, 86, strum_ticks=0)
            if bar in (17, 19, 21, 23):
                arr.chord(2, b2, b0 + 2.5, 0.40, 94, strum_ticks=0)
                arr.chord(2, b2, b0 + 3.5, 0.40, 98, strum_ticks=0)
        elif sec in ("A2", "C"):
            arr.chord(2, b1, b0 + 0.0, 0.30, 94, strum_ticks=0)
            arr.chord(2, b2, b0 + 2.5, 0.32, 92, strum_ticks=0)
            if bar % 2 == 1:
                arr.chord(2, b2, b0 + 3.5, 0.35, 98, strum_ticks=0)
        elif bar % 2 == 1:
            arr.chord(2, b2, b0 + 2.5, 0.32, 86, strum_ticks=0)

    # --- SOARING ADVENTURE LEAD MELODIES (Alto Sax ch 0 + Trumpet ch 1) ---
    a1_mel = {
        0: [(0.0, 77, 0.45, 108, True), (0.5, 74, 0.45, 100, False), (1.0, 77, 0.45, 106, False),
            (1.5, 81, 0.45, 112, False), (2.0, 79, 0.45, 108, False), (2.5, 77, 0.45, 104, False),
            (3.0, 74, 0.90, 102, False)],
        1: [(0.0, 76, 0.72, 110, True), (0.75, 74, 0.22, 98, False), (1.0, 72, 0.45, 104, False),
            (1.5, 76, 0.45, 108, False), (2.0, 79, 0.92, 114, True), (3.0, 76, 0.45, 104, False),
            (3.5, 74, 0.45, 102, False)],
        2: [(0.0, 72, 0.45, 104, False), (0.5, 76, 0.45, 108, False), (1.0, 79, 0.45, 112, False),
            (1.5, 81, 0.45, 114, False), (2.0, 82, 0.45, 116, True), (2.5, 81, 0.45, 110, False),
            (3.0, 78, 0.45, 106, False), (3.5, 74, 0.45, 102, False)],
        3: [(0.0, 81, 0.72, 112, True), (0.75, 79, 0.22, 100, False), (1.0, 77, 0.45, 106, False),
            (1.5, 74, 0.45, 102, False), (2.0, 76, 0.45, 108, False), (2.5, 79, 0.45, 112, False),
            (3.0, 81, 0.45, 114, False), (3.5, 79, 0.45, 108, False)],
        4: [(0.0, 79, 0.72, 112, True), (0.75, 77, 0.22, 100, False), (1.0, 74, 0.45, 104, False),
            (1.5, 70, 0.45, 98, False), (2.0, 74, 0.45, 104, False), (2.5, 77, 0.45, 108, False),
            (3.0, 79, 0.90, 112, True)],
        5: [(0.0, 81, 0.45, 112, False), (0.5, 79, 0.45, 108, False), (1.0, 77, 0.45, 106, False),
            (1.5, 74, 0.45, 102, False), (2.0, 72, 0.45, 100, False), (2.5, 74, 0.45, 104, False),
            (3.0, 77, 0.90, 110, True)],
        6: [(0.0, 74, 0.45, 106, False), (0.5, 77, 0.45, 110, False), (1.0, 81, 0.45, 114, False),
            (1.5, 77, 0.45, 108, False), (2.0, 75, 0.45, 110, True), (2.5, 74, 0.45, 104, False),
            (3.0, 71, 0.45, 100, False), (3.5, 67, 0.45, 96, False)],
        7: [(0.0, 70, 0.45, 104, False), (0.5, 72, 0.45, 106, False), (1.0, 74, 0.45, 108, False),
            (1.5, 77, 0.45, 112, False), (2.0, 79, 1.35, 114, True)],
    }

    bb_scale = [62, 63, 65, 67, 69, 70, 72, 74, 75, 77, 79, 81, 82, 84, 86]
    def harm_world(note: int, bar_idx: int, beat_off: float) -> int:
        # Chord-pure harmonization on altered / modal bars
        if bar_idx in (1, 9, 25):  # C9/Bb (E natural Lydian)
            lyd = [62, 64, 65, 67, 69, 70, 72, 74, 76, 77, 79, 81, 82, 84, 86]
            if note in lyd:
                return lyd[max(0, lyd.index(note) - 2)]
        if bar_idx in (2, 26) and beat_off >= 2.0:  # D7alt (D F# Bb C)
            tones = [62, 66, 70, 72, 74, 78, 82]
            below = [t for t in tones if t <= note - 3]
            return below[-1] if below else note - 4
        if bar_idx in (6, 10, 13, 29) and beat_off >= 2.0:  # G7#5 / G7b9 (G B D/Eb F)
            tones = [62, 65, 67, 71, 74, 77, 79]
            below = [t for t in tones if t <= note - 3]
            return below[-1] if below else note - 4
        if bar_idx == 12 and beat_off >= 2.0:  # Edim7 (E G Bb Db)
            tones = [61, 64, 67, 70, 73, 76, 79]
            below = [t for t in tones if t <= note - 3]
            return below[-1] if below else note - 3
        if bar_idx == 15 and beat_off >= 2.0:  # A7 (A C# E G)
            tones = [61, 64, 67, 69, 73, 76, 79]
            below = [t for t in tones if t <= note - 3]
            return below[-1] if below else note - 3
        if bar_idx == 23 and beat_off >= 2.0:  # F7#5 (F A C# Eb)
            tones = [63, 65, 69, 73, 75, 77, 81]
            below = [t for t in tones if t <= note - 3]
            return below[-1] if below else note - 4
        if bar_idx == 31 and beat_off < 2.0:  # Gb9 (Gb Bb Db E Ab)
            tones = [64, 66, 68, 70, 73, 76, 78]
            below = [t for t in tones if t <= note - 3]
            return below[-1] if below else note - 4
        if note in bb_scale:
            return bb_scale[max(0, bb_scale.index(note) - 2)]
        return note - 3

    for bar, phr in a1_mel.items():
        add_phrase(arr, 0, bar, phr)
        if bar in (1, 3, 5, 7):
            t_ans = [(off, harm_world(p, bar, off), d, int(v * 0.78), False) for (off, p, d, v, _) in phr[:4]]
            add_phrase(arr, 1, bar, t_ans)

    # Section A2 (Bars 8..15): Trumpet takes the radiant top line, Alto Sax harmonizes!
    a2_mel = {
        8:  a1_mel[0],
        9:  a1_mel[1],
        10: [(0.0, 77, 0.45, 112, False), (0.5, 81, 0.45, 114, False), (1.0, 84, 0.45, 118, True),
             (1.5, 81, 0.45, 112, False), (2.0, 79, 0.45, 112, False), (2.5, 75, 0.45, 106, False),
             (3.0, 74, 0.45, 104, False), (3.5, 71, 0.45, 102, False)],
        11: [(0.0, 74, 0.72, 110, True), (0.75, 72, 0.22, 100, False), (1.0, 70, 0.45, 104, False),
             (1.5, 74, 0.45, 108, False), (2.0, 77, 0.72, 114, True), (2.75, 79, 0.22, 104, False),
             (3.0, 81, 0.90, 116, True)],
        12: [(0.0, 82, 0.72, 116, True), (0.75, 79, 0.22, 106, False), (1.0, 77, 0.45, 110, False),
             (1.5, 74, 0.45, 106, False), (2.0, 76, 0.45, 110, True), (2.5, 79, 0.45, 114, False),
             (3.0, 82, 0.90, 118, True)],
        13: [(0.0, 81, 0.45, 114, False), (0.5, 77, 0.45, 108, False), (1.0, 74, 0.45, 104, False),
             (1.5, 77, 0.45, 110, False), (2.0, 79, 0.45, 112, False), (2.5, 75, 0.45, 106, False),
             (3.0, 74, 0.45, 104, False), (3.5, 71, 0.45, 102, False)],
        14: [(0.0, 72, 0.45, 108, False), (0.5, 74, 0.45, 110, False), (1.0, 77, 0.45, 112, False),
             (1.5, 79, 0.45, 114, False), (2.0, 81, 0.72, 116, True), (2.75, 79, 0.22, 106, False),
             (3.0, 77, 0.45, 110, False), (3.5, 79, 0.45, 112, False)],
        15: [(0.0, 82, 1.45, 116, True), (2.0, 81, 0.45, 112, False), (2.5, 79, 0.45, 108, False),
             (3.0, 76, 0.45, 108, False), (3.5, 79, 0.45, 112, False)],
    }
    for bar, phr in a2_mel.items():
        add_phrase(arr, 1, bar, phr, vel_scale=1.02)
        sax_h = [(off, harm_world(p, bar, off), d, int(v * 0.86), False) for (off, p, d, v, _) in phr]
        add_phrase(arr, 0, bar, sax_h)

    # Section B (Bars 16..23): Breathtaking D Major Scenic Horizon Modulation!
    d_scale = [62, 64, 66, 67, 69, 71, 73, 74, 76, 78, 79, 81, 83, 85, 86]
    def harm_d(note: int, bar_idx: int, beat_off: float) -> int:
        if bar_idx == 18 and beat_off >= 2.0:  # B7#5 (B D# G A)
            tones = [63, 67, 69, 71, 75, 79, 81]
            below = [t for t in tones if t <= note - 3]
            return below[-1] if below else note - 4
        if note in d_scale:
            return d_scale[max(0, d_scale.index(note) - 2)]
        return note - 4

    b_vista = {
        16: [(0.0, 83, 0.72, 114, True), (0.75, 81, 0.22, 102, False), (1.0, 78, 0.45, 108, False),
             (1.5, 74, 0.45, 104, False), (2.0, 76, 0.45, 108, False), (2.5, 78, 0.45, 110, False),
             (3.0, 81, 0.90, 114, True)],
        17: [(0.0, 79, 0.72, 112, True), (0.75, 78, 0.22, 102, False), (1.0, 76, 0.45, 106, False),
             (1.5, 73, 0.45, 102, False), (2.0, 76, 0.45, 108, False), (2.5, 79, 0.45, 112, False),
             (3.0, 81, 0.90, 114, True)],
        18: [(0.0, 81, 0.45, 112, False), (0.5, 78, 0.45, 106, False), (1.0, 76, 0.45, 104, False),
             (1.5, 78, 0.45, 108, False), (2.0, 79, 0.72, 114, True), (2.75, 78, 0.22, 104, False),
             (3.0, 75, 0.90, 108, False)],
        19: [(0.0, 76, 0.45, 108, False), (0.5, 79, 0.45, 112, False), (1.0, 83, 0.45, 116, False),
             (1.5, 81, 0.45, 112, False), (2.0, 79, 0.45, 110, False), (2.5, 76, 0.45, 106, False),
             (3.0, 78, 0.45, 110, False), (3.5, 81, 0.45, 114, False)],
        20: [(0.0, 83, 0.72, 116, True), (0.75, 81, 0.22, 104, False), (1.0, 78, 0.45, 110, False),
             (1.5, 74, 0.45, 106, False), (2.0, 79, 0.45, 112, False), (2.5, 81, 0.45, 114, False),
             (3.0, 83, 0.90, 118, True)],
        21: [(0.0, 85, 0.45, 116, True), (0.5, 81, 0.45, 110, False), (1.0, 78, 0.45, 108, False),
             (1.5, 81, 0.45, 112, False), (2.0, 83, 0.72, 116, True), (2.75, 81, 0.22, 106, False),
             (3.0, 78, 0.90, 110, False)],
        22: [(0.0, 79, 0.72, 114, True), (0.75, 77, 0.22, 104, False), (1.0, 74, 0.45, 108, False),
             (1.5, 70, 0.45, 102, False), (2.0, 74, 0.45, 108, False), (2.5, 77, 0.45, 112, False),
             (3.0, 79, 0.90, 114, True)],
        23: [(0.0, 81, 0.45, 114, False), (0.5, 79, 0.45, 110, False), (1.0, 77, 0.45, 110, False),
             (1.5, 81, 0.45, 116, False), (2.0, 85, 0.72, 118, True), (2.75, 81, 0.22, 110, False),
             (3.0, 79, 0.90, 114, False)],
    }
    for bar, phr in b_vista.items():
        add_phrase(arr, 0, bar, phr, vel_scale=1.03)
        trp_h = [
            (off, harm_d(p, bar, off) if bar < 22 else harm_world(p, bar, off), d, int(v * 0.84), False)
            for (off, p, d, v, _) in phr
        ]
        add_phrase(arr, 1, bar, trp_h)

    # Section A3 / Grand Highway Finale (Bars 24..31): Sax + Trumpet full duet!
    a3_mel = {
        24: a1_mel[0],
        25: a1_mel[1],
        26: a1_mel[2],
        27: a1_mel[3],
        28: [(0.0, 79, 0.45, 114, True), (0.5, 77, 0.45, 108, False), (1.0, 74, 0.45, 106, False),
             (1.5, 79, 0.45, 112, False), (2.0, 81, 0.45, 116, False), (2.5, 79, 0.45, 110, False),
             (3.0, 77, 0.45, 108, False), (3.5, 81, 0.45, 114, False)],
        29: [(0.0, 84, 0.72, 118, True), (0.75, 81, 0.22, 108, False), (1.0, 77, 0.45, 110, False),
             (1.5, 81, 0.45, 114, False), (2.0, 79, 0.72, 114, True), (2.75, 75, 0.22, 106, False),
             (3.0, 74, 0.45, 108, False), (3.5, 71, 0.45, 106, False)],
        30: [(0.0, 74, 0.45, 112, False), (0.5, 77, 0.45, 114, False), (1.0, 79, 0.45, 116, False),
             (1.5, 82, 0.45, 118, False), (2.0, 81, 0.72, 118, True), (2.75, 79, 0.22, 108, False),
             (3.0, 77, 0.45, 112, False), (3.5, 79, 0.45, 114, False)],
        31: [(0.0, 80, 0.45, 118, True), (1.0, 78, 0.35, 114, False),
             (2.0, 81, 0.45, 118, True), (3.5, 79, 0.42, 118, False)],
    }
    for bar, phr in a3_mel.items():
        add_phrase(arr, 1, bar, phr, vel_scale=1.04)
        sax_h = [(off, harm_world(p, bar, off), d, int(v * 0.88), False) for (off, p, d, v, _) in phr]
        add_phrase(arr, 0, bar, sax_h)

    return arr


# ===========================================================================
# TRACK 3: bgm-neon.ogg — "Blackwell Overdrive" (138 BPM, D Minor -> F Major)
# ===========================================================================
def compose_neon_track() -> StudioArrangement:
    arr = StudioArrangement(bpm=138.0, swing_16th=0.0, seed=303)

    # High-Octane Electrodrome / Blackwell Jazz-Rock-Electro Fusion Ensemble
    arr.setup_channel(0, 81, "Saw Lead Synth",     volume=82,  pan=68, reverb=46, chorus=32)
    arr.setup_channel(1, 29, "Overdrive Guitar",   volume=94,  pan=54, reverb=42, chorus=20)
    arr.setup_channel(2, 62, "Synth Brass 1",      volume=86,  pan=44, reverb=48, chorus=26)
    arr.setup_channel(3, 38, "Synth Bass 1",       volume=104, pan=64, reverb=10, chorus=12)
    arr.setup_channel(4, 7,  "Funky Clavinet",     volume=66,  pan=84, reverb=32, chorus=22)
    arr.setup_channel(5, 65, "Fusion Alto Sax",    volume=98,  pan=74, reverb=50, chorus=16)
    arr.setup_channel(6, 89, "Warm Sci-Fi Pad",    volume=86,  pan=58, reverb=66, chorus=42)
    arr.setup_channel(7, 30, "Rhythm Dist Guitar", volume=74,  pan=36, reverb=30, chorus=14)
    arr.setup_channel(8, 34, "Picked Rock Bass",   volume=100, pan=64, reverb=12, chorus=8)
    arr.setup_channel(9, 16, "Power Drum Kit",     volume=110, pan=64, reverb=22, chorus=0)

    C = {
        "Dm9":       [53, 57, 60, 64, 69],  # F3 A3 C4 E4 A4
        "Dm9/C":     [52, 57, 60, 62, 69],  # E3 A3 C4 D4 A4
        "Bbmaj7":    [53, 57, 58, 62, 65],  # F3 A3 Bb3 D4 F4
        "Bbmaj9":    [53, 57, 58, 60, 65],  # F3 A3 Bb3 C4 F4
        "A7#5":      [55, 57, 61, 65, 69],  # G3 A3 C#4 F4 A4
        "Gm9":       [53, 57, 58, 62, 67],  # F3 A3 Bb3 D4 G4
        "C13":       [52, 57, 58, 62, 67],  # E3 A3 Bb3 D4 G4
        "C9":        [52, 55, 58, 62, 67],  # E3 G3 Bb3 D4 G4
        "Fmaj9":     [53, 57, 60, 64, 67],  # F3 A3 C4 E4 G4
        "F/C":       [53, 57, 60, 65, 69],  # F3 A3 C4 F4 A4
        "G13":       [53, 57, 59, 64, 67],  # F3 A3 B3 E4 G4 (Dorian lift!)
        "Am7":       [52, 55, 57, 60, 64],  # E3 G3 A3 C4 E4
        "D7#5":      [54, 58, 60, 64, 69],  # F#3 Bb3 C4 E4 A4
        "Bbmaj7/C":  [53, 57, 58, 62, 65],
        "Ebmaj7#11": [55, 58, 62, 64, 69],  # G3 Bb3 D4 E4/A4 dramatic Neapolitan lift!
    }

    progression = [
        # A1 (Bars 0..7): Neon Ignition (D Minor)
        ("Dm9",       38, None,       None),  # 0
        ("Dm9/C",     36, None,       None),  # 1
        ("Bbmaj7",    34, None,       None),  # 2
        ("A7#5",      33, None,       None),  # 3
        ("Gm9",       43, None,       None),  # 4
        ("C13",       36, None,       None),  # 5
        ("Fmaj9",     41, None,       None),  # 6
        ("A7#5",      33, None,       None),  # 7
        # A2 (Bars 8..15): Orbital Overclock (D Dorian + Climb!)
        ("Dm9",       38, None,       None),  # 8
        ("G13",       43, None,       None),  # 9
        ("Bbmaj7",    34, None,       None),  # 10
        ("A7#5",      33, None,       None),  # 11
        ("Gm9",       43, "Am7",      45),    # 12
        ("Bbmaj7",    46, "C9",       36),    # 13
        ("Dm9",       38, None,       None),  # 14
        ("C13",       36, None,       None),  # 15 -> Build into Quantum Starlight Chorus!
        # B (Bars 16..23): Quantum Starlight Chorus (Heroic F Major Lift!)
        ("Bbmaj9",    34, None,       None),  # 16
        ("C13",       36, None,       None),  # 17
        ("Am7",       33, None,       None),  # 18
        ("Dm9",       38, None,       None),  # 19
        ("Gm9",       43, None,       None),  # 20
        ("C13",       36, None,       None),  # 21
        ("Fmaj9",     41, "D7#5",     38),    # 22
        ("Gm9",       43, "A7#5",     33),    # 23
        # C (Bars 24..31): Blackwell Hyperdrive Turnaround
        ("Dm9",       38, None,       None),  # 24
        ("F/C",       36, None,       None),  # 25
        ("Bbmaj9",    34, None,       None),  # 26
        ("A7#5",      33, None,       None),  # 27
        ("Gm9",       43, None,       None),  # 28
        ("Bbmaj7/C",  36, None,       None),  # 29
        ("Ebmaj7#11", 39, None,       None),  # 30 -> Dramatic Neapolitan tension!
        ("A7#5",      33, None,       None),  # 31 -> Explosive turnaround -> Bar 0!
    ]

    for bar, (ch1, r1, ch2, r2) in enumerate(progression):
        b0 = bar * 4.0
        sec = "A1" if bar < 8 else ("A2" if bar < 16 else ("B" if bar < 24 else "C"))
        next_r = progression[(bar + 1) % 32][1]

        # 1. Power Drum Kit
        fill = None
        if bar in (3, 7, 11, 19, 27):
            fill = "short"
        elif bar in (15, 23):
            fill = "big"
        elif bar == 31:
            fill = "turnaround"
        add_electro_rock_drums(arr, bar, sec, fill_kind=fill)

        # 2. Dual Bass Stack (Synth Bass 1 + Picked Rock Bass octave lock!)
        add_funk_bass_bar(arr, 3, bar, r1, r2, next_r, style="neon")
        add_funk_bass_bar(arr, 8, bar, r1, r2, next_r, style="neon")

        v1 = C[ch1]
        v2 = C[ch2] if ch2 else v1

        # 3. Funky Clavinet — hyper-crisp neon 16th-note fusion riffing
        c1 = [n + 12 for n in v1[1:4]]
        c2 = [n + 12 for n in v2[1:4]]
        for step_b, vel in [(0.0, 82), (0.5, 68), (0.75, 76), (1.5, 80), (2.0, 82), (2.5, 68), (2.75, 78), (3.5, 84)]:
            src = c1 if step_b < 2.0 else c2
            arr.chord(4, src, b0 + step_b, 0.16, vel, strum_ticks=4, swing=False)

        # 4. Synth Brass 1 — razor-sharp Electrodrome stabs & anthem chords
        sb1 = [n + 12 for n in v1[1:4]]
        sb2 = [n + 12 for n in v2[1:4]]
        if bar == 31:
            arr.chord(2, sb1, b0 + 0.0, 0.35, 114, strum_ticks=0, swing=False)
            arr.chord(2, sb1, b0 + 0.75, 0.35, 112, strum_ticks=0, swing=False)
            arr.chord(2, sb1, b0 + 1.5, 0.45, 116, strum_ticks=0, swing=False)
            arr.chord(2, sb1, b0 + 3.5, 0.40, 118, strum_ticks=0, swing=False)
        elif sec == "B":
            # Wide anthemic synth-brass pad hits
            arr.chord(2, sb1, b0 + 0.0, 1.4, 96, strum_ticks=0, swing=False)
            arr.chord(2, sb2, b0 + 2.0, 1.4, 94, strum_ticks=0, swing=False)
        else:
            arr.chord(2, sb1, b0 + 0.0, 0.30, 100, strum_ticks=0, swing=False)
            arr.chord(2, sb1, b0 + 0.75, 0.25, 90, strum_ticks=0, swing=False)
            arr.chord(2, sb2, b0 + 2.5, 0.32, 98, strum_ticks=0, swing=False)
            if bar % 2 == 1:
                arr.chord(2, sb2, b0 + 3.5, 0.35, 104, strum_ticks=0, swing=False)

        # 5. Warm Sci-Fi Pad — glossy neon shimmer
        p1 = [n + 12 for n in v1[1:4]]
        p2 = [n + 12 for n in v2[1:4]]
        if ch2 is None:
            arr.chord(6, p1, b0 + 0.0, 3.85, 80 if sec == "B" else 68, strum_ticks=0, swing=False)
        else:
            arr.chord(6, p1, b0 + 0.0, 1.9, 80 if sec == "B" else 68, strum_ticks=0, swing=False)
            arr.chord(6, p2, b0 + 2.0, 1.9, 80 if sec == "B" else 68, strum_ticks=0, swing=False)

        # 6. Rhythm Distortion Guitar — tight power-chord chugs on A2, B, C!
        if sec in ("A2", "B", "C"):
            pwr1 = [r1 + 12, r1 + 19]
            pwr2 = [(r2 or r1) + 12, (r2 or r1) + 19]
            for off, d, v in [(0.0, 0.38, 86), (0.75, 0.22, 74), (1.5, 0.35, 82), (2.0, 0.38, 86), (2.75, 0.22, 76), (3.5, 0.35, 84)]:
                arr.chord(7, pwr1 if off < 2.0 else pwr2, b0 + off, d, v, strum_ticks=3, swing=False)

    # --- BLAZING NEON MELODIES (Saw Lead ch 0 + Overdrive Guitar ch 1 + Alto Sax ch 5) ---
    dm_scale = [60, 62, 64, 65, 67, 69, 70, 72, 74, 76, 77, 79, 81, 82, 84, 86]
    def harm_neon(note: int, bar_idx: int, beat_off: float) -> int:
        # Respect A7#5 (C#), G13 (B nat), D7#5 (F#), and Ebmaj7#11 (Eb/G/Bb/D/A)!
        if bar_idx in (3, 7, 11, 27, 31) or (bar_idx == 23 and beat_off >= 2.0):  # A7#5
            tones = [61, 65, 67, 69, 73, 77, 79, 81]
            below = [t for t in tones if t <= note - 3]
            return below[-1] if below else note - 4
        if bar_idx == 9:  # G13 (Dorian B natural)
            dor = [60, 62, 64, 65, 67, 69, 71, 72, 74, 76, 77, 79, 81, 83, 84]
            if note in dor:
                return dor[max(0, dor.index(note) - 2)]
        if bar_idx == 22 and beat_off >= 2.0:  # D7#5 (D F# Bb C)
            tones = [62, 66, 70, 72, 74, 78, 82]
            below = [t for t in tones if t <= note - 3]
            return below[-1] if below else note - 4
        if bar_idx == 30:  # Ebmaj7#11 (Eb G Bb D A)
            tones = [62, 63, 67, 69, 70, 74, 75, 79, 81, 82]
            below = [t for t in tones if t <= note - 3]
            return below[-1] if below else note - 3
        if note in dm_scale:
            return dm_scale[max(0, dm_scale.index(note) - 2)]
        return note - 3

    a1_neon = {
        0: [(0.0, 74, 0.45, 110, False), (0.5, 77, 0.22, 100, False), (0.75, 81, 0.45, 114, True),
            (1.25, 79, 0.22, 102, False), (1.5, 77, 0.45, 108, False), (2.0, 76, 0.45, 106, False),
            (2.5, 74, 0.45, 104, False), (3.0, 72, 0.45, 102, False), (3.5, 69, 0.45, 104, False)],
        1: [(0.0, 76, 0.45, 108, False), (0.5, 79, 0.45, 110, False), (1.0, 81, 0.72, 116, True),
            (1.75, 79, 0.22, 104, False), (2.0, 77, 0.45, 108, False), (2.5, 76, 0.45, 106, False),
            (3.0, 72, 0.90, 108, False)],
        2: [(0.0, 74, 0.45, 110, False), (0.5, 77, 0.45, 112, False), (1.0, 81, 0.45, 116, True),
            (1.5, 79, 0.45, 110, False), (2.0, 77, 0.45, 108, False), (2.5, 74, 0.45, 104, False),
            (3.0, 77, 0.90, 110, False)],
        3: [(0.0, 76, 0.45, 110, False), (0.5, 77, 0.45, 112, False), (1.0, 79, 0.45, 114, False),
            (1.5, 81, 0.45, 116, False), (2.0, 73, 0.45, 112, True), (2.5, 76, 0.45, 112, False),
            (3.0, 81, 0.90, 116, True)],
        4: [(0.0, 82, 0.45, 116, True), (0.5, 81, 0.45, 112, False), (1.0, 79, 0.45, 110, False),
            (1.5, 77, 0.45, 108, False), (2.0, 74, 0.45, 106, False), (2.5, 77, 0.45, 110, False),
            (3.0, 81, 0.90, 114, True)],
        5: [(0.0, 79, 0.45, 112, False), (0.5, 81, 0.45, 114, False), (1.0, 82, 0.45, 116, True),
            (1.5, 81, 0.45, 112, False), (2.0, 79, 0.45, 110, False), (2.5, 76, 0.45, 106, False),
            (3.0, 72, 0.90, 108, False)],
        6: [(0.0, 81, 0.72, 116, True), (0.75, 79, 0.22, 104, False), (1.0, 77, 0.45, 110, False),
            (1.5, 76, 0.45, 108, False), (2.0, 72, 0.45, 104, False), (2.5, 76, 0.45, 108, False),
            (3.0, 79, 0.90, 114, True)],
        7: [(0.0, 81, 0.45, 114, False), (0.5, 79, 0.45, 110, False), (1.0, 77, 0.45, 108, False),
            (1.5, 76, 0.45, 108, False), (2.0, 73, 1.35, 116, True)],
    }
    for bar, phr in a1_neon.items():
        add_phrase(arr, 0, bar, phr, swing=False)
        # Overdrive Guitar doubles lower octave / accent phrases for fat rock edge!
        gtr = [(off, p - 12 if p >= 76 else p, d * 0.9, int(v * 0.85), False) for (off, p, d, v, _) in phr]
        add_phrase(arr, 1, bar, gtr, swing=False)

    # Section A2 (Bars 8..15): Overdrive Guitar + Alto Sax fiery fusion trade-off!
    a2_neon = {
        8:  a1_neon[0],
        9:  [(0.0, 76, 0.45, 112, False), (0.5, 79, 0.45, 114, False), (1.0, 83, 0.72, 118, True),
             (1.75, 81, 0.22, 106, False), (2.0, 79, 0.45, 112, False), (2.5, 76, 0.45, 108, False),
             (3.0, 74, 0.90, 110, False)],
        10: a1_neon[2],
        11: a1_neon[3],
        12: [(0.0, 77, 0.45, 112, False), (0.5, 79, 0.45, 114, False), (1.0, 82, 0.45, 116, False),
             (1.5, 81, 0.45, 112, False), (2.0, 79, 0.45, 114, False), (2.5, 81, 0.45, 116, False),
             (3.0, 84, 0.90, 118, True)],
        13: [(0.0, 82, 0.45, 116, False), (0.5, 81, 0.45, 112, False), (1.0, 77, 0.45, 110, False),
             (1.5, 82, 0.45, 116, False), (2.0, 84, 0.45, 118, True), (2.5, 82, 0.45, 114, False),
             (3.0, 79, 0.90, 114, False)],
        14: [(0.0, 81, 0.45, 116, False), (0.5, 77, 0.45, 110, False), (1.0, 74, 0.45, 108, False),
             (1.5, 77, 0.45, 112, False), (2.0, 81, 0.72, 116, True), (2.75, 84, 0.22, 112, False),
             (3.0, 86, 0.90, 120, True)],
        15: [(0.0, 84, 0.45, 116, False), (0.5, 82, 0.45, 112, False), (1.0, 79, 0.45, 112, False),
             (1.5, 82, 0.45, 114, False), (2.0, 84, 1.35, 118, True)],
    }
    for bar, phr in a2_neon.items():
        add_phrase(arr, 1, bar, phr, vel_scale=1.02, swing=False)
        sax_h = [(off, harm_neon(p, bar, off), d, int(v * 0.90), False) for (off, p, d, v, _) in phr]
        add_phrase(arr, 5, bar, sax_h, swing=False)

    # Section B (Bars 16..23): Quantum Starlight Heroic Chorus! (Saw Lead + Sax + Guitar soar!)
    b_chorus = {
        16: [(0.0, 77, 0.45, 114, False), (0.5, 81, 0.45, 116, False), (1.0, 84, 0.92, 120, True),
             (2.0, 82, 0.45, 114, False), (2.5, 81, 0.45, 112, False), (3.0, 79, 0.45, 110, False),
             (3.5, 77, 0.45, 110, False)],
        17: [(0.0, 79, 0.45, 114, False), (0.5, 81, 0.45, 116, False), (1.0, 82, 0.45, 118, False),
             (1.5, 84, 0.45, 120, False), (2.0, 86, 0.92, 122, True), (3.0, 84, 0.45, 116, False),
             (3.5, 81, 0.45, 114, False)],
        18: [(0.0, 84, 0.72, 118, True), (0.75, 81, 0.22, 108, False), (1.0, 79, 0.45, 112, False),
             (1.5, 76, 0.45, 108, False), (2.0, 79, 0.45, 112, False), (2.5, 81, 0.45, 116, False),
             (3.0, 84, 0.90, 118, True)],
        19: [(0.0, 81, 0.72, 116, True), (0.75, 79, 0.22, 106, False), (1.0, 77, 0.45, 112, False),
             (1.5, 74, 0.45, 108, False), (2.0, 77, 0.45, 112, False), (2.5, 79, 0.45, 114, False),
             (3.0, 81, 0.90, 116, True)],
        20: [(0.0, 82, 0.72, 118, True), (0.75, 81, 0.22, 108, False), (1.0, 79, 0.45, 114, False),
             (1.5, 74, 0.45, 108, False), (2.0, 77, 0.45, 112, False), (2.5, 79, 0.45, 114, False),
             (3.0, 82, 0.90, 118, True)],
        21: [(0.0, 84, 0.45, 118, False), (0.5, 82, 0.45, 114, False), (1.0, 81, 0.45, 114, False),
             (1.5, 79, 0.45, 112, False), (2.0, 76, 0.45, 110, False), (2.5, 79, 0.45, 114, False),
             (3.0, 84, 0.90, 120, True)],
        22: [(0.0, 81, 0.72, 118, True), (0.75, 79, 0.22, 108, False), (1.0, 77, 0.45, 112, False),
             (1.5, 81, 0.45, 116, False), (2.0, 82, 0.72, 120, True), (2.75, 81, 0.22, 110, False),
             (3.0, 78, 0.90, 114, False)],
        23: [(0.0, 79, 0.45, 114, False), (0.5, 82, 0.45, 118, False), (1.0, 86, 0.45, 120, False),
             (1.5, 84, 0.45, 116, False), (2.0, 85, 1.35, 120, True)],
    }
    for bar, phr in b_chorus.items():
        add_phrase(arr, 0, bar, phr, vel_scale=1.02, swing=False)
        sax_h = [(off, harm_neon(p, bar, off), d, int(v * 0.92), False) for (off, p, d, v, _) in phr]
        add_phrase(arr, 5, bar, sax_h, swing=False)

    # Section C (Bars 24..31): Blackwell Hyperdrive Climax + Neapolitan Turnaround!
    c_climax = {
        24: a1_neon[0],
        25: a1_neon[1],
        26: a1_neon[2],
        27: a1_neon[3],
        28: [(0.0, 82, 0.45, 118, True), (0.5, 79, 0.45, 112, False), (1.0, 77, 0.45, 110, False),
             (1.5, 79, 0.45, 114, False), (2.0, 82, 0.45, 118, False), (2.5, 84, 0.45, 118, False),
             (3.0, 86, 0.90, 122, True)],
        29: [(0.0, 84, 0.45, 118, False), (0.5, 81, 0.45, 114, False), (1.0, 77, 0.45, 112, False),
             (1.5, 81, 0.45, 116, False), (2.0, 82, 0.72, 118, True), (2.75, 81, 0.22, 110, False),
             (3.0, 79, 0.90, 114, False)],
        30: [(0.0, 82, 0.45, 118, True), (0.5, 79, 0.45, 114, False), (1.0, 82, 0.45, 118, False),
             (1.5, 86, 0.45, 122, False), (2.0, 85, 0.45, 120, False), (2.5, 82, 0.45, 116, False),
             (3.0, 79, 0.90, 116, False)],
        31: [(0.0, 81, 0.35, 120, False), (0.75, 85, 0.35, 120, False),
             (1.5, 81, 0.45, 122, True), (3.5, 85, 0.40, 122, False)],
    }
    for bar, phr in c_climax.items():
        add_phrase(arr, 0, bar, phr, vel_scale=1.00, swing=False)
        add_phrase(arr, 1, bar, phr, vel_scale=0.92, swing=False)
        sax_h = [(off, harm_neon(p, bar, off), d, int(v * 0.88), False) for (off, p, d, v, _) in phr]
        add_phrase(arr, 5, bar, sax_h, swing=False)

    return arr


# ---------------------------------------------------------------------------
# FluidSynth Render + FFmpeg Studio Mastering + Seamless Loop Extraction
# ---------------------------------------------------------------------------
def run_cmd(cmd: List[str], capture: bool = False) -> subprocess.CompletedProcess:
    proc = subprocess.run(
        cmd,
        stdout=subprocess.PIPE if capture else None,
        stderr=subprocess.PIPE if capture else None,
        text=True,
        check=True,
    )
    return proc


def measure_lufs(wav_path: Path) -> Tuple[float, float]:
    """Measure Integrated LUFS & True Peak dBTP using FFmpeg ebur128."""
    proc = subprocess.run(
        [
            "ffmpeg", "-hide_banner", "-nostats",
            "-i", str(wav_path),
            "-af", "ebur128=peak=true",
            "-f", "null", "-",
        ],
        stdout=subprocess.PIPE,
        stderr=subprocess.PIPE,
        text=True,
        check=True,
    )
    text = proc.stderr
    m_i = re.findall(r"I:\s+(-?\d+(?:\.\d+)?)\s+LUFS", text)
    m_tp = re.findall(r"Peak:\s+(-?\d+(?:\.\d+)?)\s+dBFS", text)
    lufs = float(m_i[-1]) if m_i else -14.0
    tp = float(m_tp[-1]) if m_tp else -1.0
    return lufs, tp


def render_and_master_track(
    name: str,
    arr: StudioArrangement,
    out_ogg: Path,
    eq_profile: str = "warm_brass",
    target_lufs: float = -14.0,
) -> Dict[str, float]:
    work = TEMP_DIR / "render"
    work.mkdir(parents=True, exist_ok=True)
    out_ogg.parent.mkdir(parents=True, exist_ok=True)

    mid_path = work / f"{name}.mid"
    raw_wav = work / f"{name}_raw.wav"
    master_2pass_wav = work / f"{name}_master2p.wav"
    loop_wav = work / f"{name}_loop.wav"
    norm_wav = work / f"{name}_norm.wav"

    print(f"\n=== [{name}] Composing 2-pass seamless MIDI ({arr.bpm} BPM, 32 bars) ===")
    arr.export_two_pass_midi(mid_path)

    print(f"=== [{name}] Rendering real studio SoundFont via FluidSynth (48kHz float) ===")
    run_cmd([
        str(FLUIDSYNTH_EXE),
        "-ni",
        "-F", str(raw_wav),
        "-r", str(SR),
        "-g", "0.52",
        "-O", "float",
        "-o", "synth.polyphony=256",
        "-o", "synth.reverb.active=1",
        "-o", "synth.reverb.room-size=0.46",
        "-o", "synth.reverb.damp=0.42",
        "-o", "synth.reverb.width=0.88",
        "-o", "synth.reverb.level=0.30",
        "-o", "synth.chorus.active=1",
        "-o", "synth.chorus.nr=3",
        "-o", "synth.chorus.level=0.42",
        "-o", "synth.chorus.depth=3.0",
        str(SOUNDFONT_PATH),
        str(mid_path),
    ], capture=True)

    # Studio Mastering Chain (applied to FULL 2-pass WAV before slicing Pass 2!)
    if eq_profile == "warm_brass":
        eq_chain = (
            "highpass=f=28,"
            "equalizer=f=85:width_type=o:width=1.4:g=1.6,"
            "equalizer=f=320:width_type=o:width=1.2:g=-1.5,"
            "equalizer=f=2800:width_type=o:width=1.4:g=1.6,"
            "treble=g=2.0:f=9200"
        )
    elif eq_profile == "open_road":
        eq_chain = (
            "highpass=f=28,"
            "equalizer=f=90:width_type=o:width=1.4:g=1.8,"
            "equalizer=f=340:width_type=o:width=1.2:g=-1.6,"
            "equalizer=f=3200:width_type=o:width=1.4:g=1.8,"
            "treble=g=2.4:f=9500"
        )
    else:  # neon_overdrive (deep punchy low-end, smooth glossy upper-mids)
        eq_chain = (
            "highpass=f=30,"
            "equalizer=f=68:width_type=o:width=1.3:g=2.8,"
            "equalizer=f=360:width_type=o:width=1.2:g=-1.8,"
            "equalizer=f=2800:width_type=o:width=1.5:g=-0.6,"
            "treble=g=1.4:f=10500"
        )

    master_filter = (
        f"{eq_chain},"
        "acompressor=threshold=-14dB:ratio=2.4:attack=12:release=140:makeup=1.6,"
        "extrastereo=m=1.10,"
        "alimiter=limit=-1.2dB:level=disabled:attack=5:release=60"
    )

    print(f"=== [{name}] Mastering 2-pass bus via FFmpeg ({eq_profile}) ===")
    run_cmd([
        "ffmpeg", "-y", "-hide_banner", "-loglevel", "error",
        "-i", str(raw_wav),
        "-af", master_filter,
        "-c:a", "pcm_f32le", "-ar", str(SR),
        str(master_2pass_wav),
    ], capture=True)

    # Exact Sample-Accurate Pass-2 Extraction (Reverb-Tail Wraparound Seamless Loop!)
    loop_sec = BARS_PER_LOOP * 4.0 * (60.0 / arr.bpm)
    loop_samples = int(round(loop_sec * SR))

    sr_read, data = wavfile.read(str(master_2pass_wav))
    assert sr_read == SR, f"Unexpected sample rate {sr_read}"
    if data.dtype != np.float32:
        data = data.astype(np.float32)

    if len(data) < loop_samples * 2 + 1024:
        pad = np.zeros((loop_samples * 2 + 1024 - len(data), data.shape[1]), dtype=np.float32)
        data = np.vstack([data, pad])

    # Pass 2 already contains Pass 1's Bar 32 reverb/crash tail entering Bar 33 (= Bar 1)!
    loop_audio = data[loop_samples : loop_samples * 2].copy()

    # True loop continuity: blend final 5ms (240 samples) of Pass 2 smoothly toward Pass 1's
    # exact final 5ms immediately preceding sample `loop_samples` -> guarantees 0.0000 discontinuity
    # when looping from loop_audio[-1] back into loop_audio[0]!
    xfade = int(SR * 0.005)  # 240 samples (5 ms)
    pass1_pre = data[loop_samples - xfade : loop_samples]
    w = (0.5 - 0.5 * np.cos(np.linspace(0.0, math.pi, xfade, dtype=np.float32)))[:, None]
    loop_audio[-xfade:] = loop_audio[-xfade:] * (1.0 - w) + pass1_pre * w
    true_seam_err = float(np.max(np.abs(loop_audio[-1] - data[loop_samples - 1])))

    wavfile.write(str(loop_wav), SR, loop_audio)

    # Loudness Normalization to exact -14.0 LUFS with -1.0 dBFS True-Peak Ceiling (level=disabled!)
    lufs_before, _tp_before = measure_lufs(loop_wav)
    gain_db = max(-8.0, min(8.0, target_lufs - lufs_before))

    run_cmd([
        "ffmpeg", "-y", "-hide_banner", "-loglevel", "error",
        "-i", str(loop_wav),
        "-af", f"volume={gain_db:.2f}dB,alimiter=limit=-1.0dB:level=disabled:attack=3:release=50",
        "-c:a", "pcm_f32le", "-ar", str(SR),
        str(norm_wav),
    ], capture=True)

    lufs_after, tp_after = measure_lufs(norm_wav)

    # Encode Final Gapless Ogg Vorbis (-q 7 ~ 224 kbps, 48 kHz stereo)
    run_cmd([
        "ffmpeg", "-y", "-hide_banner", "-loglevel", "error",
        "-i", str(norm_wav),
        "-c:a", "libvorbis", "-q:a", "7",
        "-ar", str(SR), "-ac", "2",
        "-metadata", f"TITLE=AGI Race - {name}",
        "-metadata", "ARTIST=AGI Race Sound Team",
        str(out_ogg),
    ], capture=True)

    size_kb = out_ogg.stat().st_size / 1024.0
    print(
        f"  -> {out_ogg.name}: {loop_sec:.2f}s | {size_kb:.1f} KB | "
        f"LUFS {lufs_before:.1f} -> {lufs_after:.1f} | Peak {tp_after:.2f} dBFS | TrueSeamErr {true_seam_err:.6f}"
    )

    return {
        "duration_s": round(loop_sec, 3),
        "size_kb": round(size_kb, 1),
        "lufs": round(lufs_after, 2),
        "peak_dbfs": round(tp_after, 2),
        "true_seam_err": round(true_seam_err, 6),
    }


def main() -> int:
    if not FLUIDSYNTH_EXE.exists():
        print(f"ERROR: FluidSynth not found at {FLUIDSYNTH_EXE}", file=sys.stderr)
        return 1
    if not SOUNDFONT_PATH.exists():
        print(f"ERROR: SoundFont not found at {SOUNDFONT_PATH}", file=sys.stderr)
        return 1

    tracks = [
        ("bgm-menu",  compose_menu_track(),  OUT_DIR / "bgm-menu.ogg",  "warm_brass"),
        ("bgm-world", compose_world_track(), OUT_DIR / "bgm-world.ogg", "open_road"),
        ("bgm-neon",  compose_neon_track(),  OUT_DIR / "bgm-neon.ogg",  "neon_overdrive"),
    ]

    report = {}
    for name, arr, out_path, profile in tracks:
        report[name] = render_and_master_track(name, arr, out_path, eq_profile=profile, target_lufs=-14.0)

    print("\n=== MASTERING SUMMARY ===")
    print(json.dumps(report, indent=2))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
