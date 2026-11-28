import * as THREE from 'three';

export type MusicTrackId = 'menu' | 'world' | 'neon';

export type AudioCueId =
  | 'engine-idle'
  | 'engine-power'
  | 'engine-rival'
  | 'drift-skid'
  | 'offroad-skid'
  | 'drift-charge'
  | 'boost-mini'
  | 'boost-super'
  | 'boost-pad'
  | 'kart-hop'
  | 'trick-boost'
  | 'token-coin'
  | 'item-box'
  | 'item-roulette'
  | 'item-ready'
  | 'rocket-fire'
  | 'radar-lock'
  | 'shell-fire'
  | 'peel-drop'
  | 'shield-on'
  | 'emp-thunder'
  | 'hit-explosion'
  | 'hit-confirm'
  | 'kart-bump'
  | 'countdown-beep'
  | 'countdown-go'
  | 'lap-chime'
  | 'victory-chime'
  | 'ambience-sunway'
  | 'ambience-spaceport'
  | 'ui-focus'
  | 'ui-select'
  | 'ui-confirm'
  | 'ui-cancel'
  | 'ui-tab';

interface LoopVoice {
  source: AudioBufferSourceNode;
  gain: GainNode;
  panner?: PannerNode;
}

interface MusicVoice {
  track: MusicTrackId;
  source: AudioBufferSourceNode;
  gain: GainNode;
}

const MUSIC_CROSSFADE_SEC = 0.75;
const ALL_MUSIC_TRACKS: MusicTrackId[] = ['menu', 'world', 'neon'];

export class LuminaAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private sfxGain: GainNode | null = null;
  private musicGain: GainNode | null = null;
  private buffers = new Map<string, AudioBuffer>();
  private loadingPromise: Promise<void> | null = null;

  public binaural3D = true;
  public musicEnabled = true;
  public sfxVolume = 0.88;
  public musicVolume = 0.45;
  public currentMusicTrack: MusicTrackId | null = null;
  public lastCueLabel = 'Audio Ready';
  private onCueCallback: ((label: string, spatial: boolean) => void) | null = null;

  // Continuous race loop voices
  private engineIdle: LoopVoice | null = null;
  private enginePower: LoopVoice | null = null;
  private driftVoice: LoopVoice | null = null;
  private offroadVoice: LoopVoice | null = null;
  private ambienceVoice: LoopVoice | null = null;
  private rivalVoices: LoopVoice[] = [];
  private loopsRunning = false;

  // Studio-mastered seamless looping music engine
  private musicBuffers = new Map<MusicTrackId, AudioBuffer>();
  private musicLoadPromises = new Map<MusicTrackId, Promise<AudioBuffer | null>>();
  private activeMusicVoice: MusicVoice | null = null;
  private pendingMusicTrack: MusicTrackId | null = null;
  private musicFinalLap = false;

  // One-time global user-gesture auto-unlock so menu music starts on first interaction
  private autoUnlockArmed = false;
  private autoUnlockHandler: (() => void) | null = null;

  // Known file extensions (mostly .ogg, with .wav fallback for any cue that required wav)
  private manifestFiles = new Map<string, string>();

  constructor() {
    this.armAutoUnlock();
  }

  public setCueListener(cb: (label: string, spatial: boolean) => void) {
    this.onCueCallback = cb;
  }

  /** Arm a passive one-time listener on pointerdown & keydown so audio unlocks on first gesture. */
  public armAutoUnlock(): void {
    if (typeof window === 'undefined') return;
    if (this.ctx && this.ctx.state === 'running') return;
    if (this.autoUnlockArmed) return;

    this.autoUnlockArmed = true;
    this.autoUnlockHandler = () => {
      this.disarmAutoUnlock();
      void this.unlock().then(() => {
        if (!this.ctx || this.ctx.state !== 'running') {
          this.armAutoUnlock();
        }
      });
    };

    window.addEventListener('pointerdown', this.autoUnlockHandler, { capture: true, passive: true });
    window.addEventListener('keydown', this.autoUnlockHandler, { capture: true, passive: true });
  }

  private disarmAutoUnlock(): void {
    if (typeof window === 'undefined' || !this.autoUnlockHandler) return;
    window.removeEventListener('pointerdown', this.autoUnlockHandler, { capture: true });
    window.removeEventListener('keydown', this.autoUnlockHandler, { capture: true });
    this.autoUnlockHandler = null;
    this.autoUnlockArmed = false;
  }

  public async unlock(): Promise<void> {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();

      const comp = this.ctx.createDynamicsCompressor();
      comp.threshold.value = -10;
      comp.knee.value = 18;
      comp.ratio.value = 4;
      comp.attack.value = 0.005;
      comp.release.value = 0.14;

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.95;

      this.sfxGain = this.ctx.createGain();
      this.sfxGain.gain.value = this.sfxVolume;

      this.musicGain = this.ctx.createGain();
      this.musicGain.gain.value = this.musicEnabled ? this.musicVolume : 0;

      this.sfxGain.connect(comp);
      this.musicGain.connect(comp);
      comp.connect(this.masterGain);
      this.masterGain.connect(this.ctx.destination);
    }

    if (this.ctx.state === 'suspended') {
      try {
        await this.ctx.resume();
      } catch {
        // Browser may still require a direct user gesture
      }
    }

    if (this.ctx.state === 'running') {
      this.disarmAutoUnlock();
      if (this.pendingMusicTrack) {
        void this.startMusicTrackInternal(this.pendingMusicTrack);
      }
    }

    if (!this.loadingPromise) {
      this.loadingPromise = this.preloadAll();
    }
    await this.loadingPromise;

    if (this.ctx.state === 'running' && this.pendingMusicTrack) {
      void this.startMusicTrackInternal(this.pendingMusicTrack);
    }
  }

  private async loadMusicBuffer(track: MusicTrackId): Promise<AudioBuffer | null> {
    const cached = this.musicBuffers.get(track);
    if (cached) return cached;
    if (!this.ctx) return null;

    const existing = this.musicLoadPromises.get(track);
    if (existing) return existing;

    const resolveAssetUrl = (p: string): string =>
      `${import.meta.env.BASE_URL}${p.replace(/^\/+/, '')}`;

    const ctx = this.ctx;
    const promise = (async () => {
      try {
        const res = await fetch(resolveAssetUrl(`/audio/music/bgm-${track}.ogg`));
        if (!res.ok) return null;
        const arr = await res.arrayBuffer();
        const decoded = await ctx.decodeAudioData(arr);
        this.musicBuffers.set(track, decoded);
        return decoded;
      } catch {
        return null;
      } finally {
        this.musicLoadPromises.delete(track);
      }
    })();

    this.musicLoadPromises.set(track, promise);
    return promise;
  }

  private async preloadAll(): Promise<void> {
    const resolveAssetUrl = (p: string): string =>
      `${import.meta.env.BASE_URL}${p.replace(/^\/+/, '')}`;

    try {
      const res = await fetch(resolveAssetUrl('/audio/lumina-manifest.json'));
      if (res.ok) {
        const data = await res.json();
        for (const c of data.cues || []) {
          this.manifestFiles.set(c.id, c.file);
        }
      }
    } catch {
      // Fallback to default .ogg paths
    }

    const allIds: AudioCueId[] = [
      'engine-idle', 'engine-power', 'engine-rival', 'drift-skid', 'offroad-skid',
      'drift-charge', 'boost-mini', 'boost-super', 'boost-pad', 'kart-hop', 'trick-boost',
      'token-coin', 'item-box', 'item-roulette', 'item-ready', 'rocket-fire', 'radar-lock',
      'shell-fire', 'peel-drop', 'shield-on', 'emp-thunder', 'hit-explosion', 'hit-confirm',
      'kart-bump', 'countdown-beep', 'countdown-go', 'lap-chime', 'victory-chime',
      'ambience-sunway', 'ambience-spaceport',
      'ui-focus', 'ui-select', 'ui-confirm', 'ui-cancel', 'ui-tab',
    ];

    // Preload menu music immediately alongside SFX, and warm world/neon tracks in background
    const priorityMusic: MusicTrackId = this.pendingMusicTrack ?? 'menu';
    const priorityMusicLoad = this.loadMusicBuffer(priorityMusic);
    for (const track of ALL_MUSIC_TRACKS) {
      if (track !== priorityMusic) {
        void this.loadMusicBuffer(track);
      }
    }

    await Promise.all([
      priorityMusicLoad,
      ...allIds.map(async (id) => {
        if (!this.ctx) return;
        const url = resolveAssetUrl(this.manifestFiles.get(id) ?? `/audio/${id}.ogg`);
        try {
          const r = await fetch(url);
          if (!r.ok) return;
          const arr = await r.arrayBuffer();
          const buf = await this.ctx.decodeAudioData(arr);
          this.buffers.set(id, buf);
        } catch {
          // Skip missing/unreadable clip cleanly
        }
      }),
    ]);
  }

  public getLoadedCount(): number {
    return this.buffers.size + this.musicBuffers.size;
  }

  public setBinaural(enabled: boolean) {
    this.binaural3D = enabled;
    const model: PanningModelType = enabled ? 'HRTF' : 'equalpower';
    for (const v of this.rivalVoices) {
      if (v.panner) v.panner.panningModel = model;
    }
  }

  public setMusicEnabled(enabled: boolean): void {
    this.musicEnabled = enabled;
    if (this.musicGain && this.ctx) {
      this.musicGain.gain.setTargetAtTime(enabled ? this.musicVolume : 0, this.ctx.currentTime, 0.08);
    }
  }

  public setMusicVolume(val: number): void {
    this.musicVolume = Math.max(0, Math.min(1.2, val));
    if (this.musicGain && this.ctx && this.musicEnabled) {
      this.musicGain.gain.setTargetAtTime(this.musicVolume, this.ctx.currentTime, 0.06);
    }
  }

  public setSfxVolume(val: number) {
    this.sfxVolume = Math.max(0, Math.min(1.2, val));
    if (this.sfxGain && this.ctx) {
      this.sfxGain.gain.setTargetAtTime(this.sfxVolume, this.ctx.currentTime, 0.05);
    }
  }

  /** Seamlessly play or crossfade (0.75s) into a studio-mastered looping soundtrack track. */
  public playMusic(track: MusicTrackId): void {
    this.pendingMusicTrack = track;
    if (track === 'menu') {
      this.musicFinalLap = false;
    }

    if (this.activeMusicVoice?.track === track && this.currentMusicTrack === track) {
      return;
    }

    if (!this.ctx || this.ctx.state !== 'running') {
      this.armAutoUnlock();
      return;
    }

    void this.startMusicTrackInternal(track);
  }

  private async startMusicTrackInternal(track: MusicTrackId): Promise<void> {
    if (!this.ctx || !this.musicGain || this.ctx.state !== 'running') return;
    if (this.activeMusicVoice?.track === track && this.currentMusicTrack === track) return;

    const buf = await this.loadMusicBuffer(track);
    if (!buf || !this.ctx || !this.musicGain || this.ctx.state !== 'running') return;
    if (this.pendingMusicTrack !== track) return;
    if (this.activeMusicVoice?.track === track && this.currentMusicTrack === track) return;

    const now = this.ctx.currentTime;
    const prev = this.activeMusicVoice;

    if (prev) {
      this.fadeOutAndStopVoice(prev, MUSIC_CROSSFADE_SEC);
    }

    const src = this.ctx.createBufferSource();
    src.buffer = buf;
    src.loop = true;
    src.playbackRate.setValueAtTime(this.musicFinalLap && track !== 'menu' ? 1.07 : 1.0, now);

    const voiceGain = this.ctx.createGain();
    voiceGain.gain.setValueAtTime(0.0001, now);
    voiceGain.gain.linearRampToValueAtTime(1.0, now + MUSIC_CROSSFADE_SEC);

    src.connect(voiceGain);
    voiceGain.connect(this.musicGain);
    src.start(now);

    this.activeMusicVoice = { track, source: src, gain: voiceGain };
    this.currentMusicTrack = track;
  }

  private fadeOutAndStopVoice(voice: MusicVoice, fadeSec: number): void {
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    try {
      voice.gain.gain.cancelScheduledValues(now);
      voice.gain.gain.setValueAtTime(Math.max(0.0001, voice.gain.gain.value), now);
      voice.gain.gain.linearRampToValueAtTime(0.0001, now + fadeSec);
      voice.source.onended = () => {
        try {
          voice.source.disconnect();
          voice.gain.disconnect();
        } catch {
          // already disconnected
        }
      };
      voice.source.stop(now + fadeSec + 0.05);
    } catch {
      try {
        voice.source.disconnect();
        voice.gain.disconnect();
      } catch {
        // already cleaned up
      }
    }
  }

  public stopMusic(): void {
    this.pendingMusicTrack = null;
    this.currentMusicTrack = null;
    this.musicFinalLap = false;
    if (this.activeMusicVoice) {
      this.fadeOutAndStopVoice(this.activeMusicVoice, 0.45);
      this.activeMusicVoice = null;
    }
  }

  public setFinalLap(isFinal: boolean): void {
    this.musicFinalLap = isFinal;
    if (this.activeMusicVoice && this.ctx) {
      const targetRate = isFinal && this.activeMusicVoice.track !== 'menu' ? 1.07 : 1.0;
      this.activeMusicVoice.source.playbackRate.setTargetAtTime(targetRate, this.ctx.currentTime, 0.18);
    }
  }

  private emitCue(id: string, spatial: boolean) {
    this.lastCueLabel = id;
    if (this.onCueCallback) this.onCueCallback(id, spatial);
  }

  /** Play a crisp listener-relative 2D cue (UI, player feedback, fanfares). */
  public play2D(id: AudioCueId, gain = 0.75, rate = 1.0, jitter = 0.03): void {
    if (!this.ctx || !this.sfxGain || this.ctx.state !== 'running') return;
    const buf = this.buffers.get(id);
    if (!buf) return;

    const src = this.ctx.createBufferSource();
    src.buffer = buf;
    const pitchJitter = jitter > 0 ? 1 + (Math.random() * 2 - 1) * jitter : 1;
    src.playbackRate.value = Math.max(0.25, Math.min(4.0, rate * pitchJitter));

    const g = this.ctx.createGain();
    g.gain.value = gain;

    src.connect(g);
    g.connect(this.sfxGain);
    src.start();

    if (!id.startsWith('ui-focus') && !id.startsWith('item-roulette')) {
      this.emitCue(id, false);
    }
  }

  /** Play a Binaural 3D HRTF spatialized cue at an exact 3D world position! */
  public play3D(id: AudioCueId, pos: THREE.Vector3, gain = 0.9, rate = 1.0, refDistance = 10): void {
    if (!this.ctx || !this.sfxGain || this.ctx.state !== 'running') return;
    const buf = this.buffers.get(id);
    if (!buf) return;

    const src = this.ctx.createBufferSource();
    src.buffer = buf;
    src.playbackRate.value = Math.max(0.25, Math.min(4.0, rate * (0.97 + Math.random() * 0.06)));

    const panner = this.ctx.createPanner();
    panner.panningModel = this.binaural3D ? 'HRTF' : 'equalpower';
    panner.distanceModel = 'inverse';
    panner.refDistance = refDistance;
    panner.maxDistance = 160;
    panner.rolloffFactor = 1.35;
    panner.positionX.value = pos.x;
    panner.positionY.value = pos.y;
    panner.positionZ.value = pos.z;

    const g = this.ctx.createGain();
    g.gain.value = gain;

    src.connect(panner);
    panner.connect(g);
    g.connect(this.sfxGain);
    src.start();

    this.emitCue(id, true);
  }

  private createLoop(id: AudioCueId, spatial = false, initialGain = 0.0): LoopVoice | null {
    if (!this.ctx || !this.sfxGain) return null;
    const buf = this.buffers.get(id);
    if (!buf) return null;

    const src = this.ctx.createBufferSource();
    src.buffer = buf;
    src.loop = true;

    const gain = this.ctx.createGain();
    gain.gain.value = initialGain;

    let panner: PannerNode | undefined;
    if (spatial) {
      panner = this.ctx.createPanner();
      panner.panningModel = this.binaural3D ? 'HRTF' : 'equalpower';
      panner.distanceModel = 'inverse';
      panner.refDistance = 7;
      panner.maxDistance = 90;
      panner.rolloffFactor = 1.65;
      src.connect(panner);
      panner.connect(gain);
    } else {
      src.connect(gain);
    }
    gain.connect(this.sfxGain);
    src.start(0, Math.random() * Math.min(1.2, buf.duration * 0.5));
    return { source: src, gain, panner };
  }

  public startRaceLoops(trackId: 'sunway' | 'spaceport' | 'openworld'): void {
    this.stopRaceLoops();
    this.setFinalLap(false);
    this.playMusic(trackId === 'spaceport' ? 'neon' : 'world');

    if (!this.ctx || this.ctx.state !== 'running') return;

    this.engineIdle = this.createLoop('engine-idle', false, 0.22);
    this.enginePower = this.createLoop('engine-power', false, 0.0);
    this.driftVoice = this.createLoop('drift-skid', false, 0.0);
    this.offroadVoice = this.createLoop('offroad-skid', false, 0.0);
    this.ambienceVoice = this.createLoop(
      trackId === 'spaceport' ? 'ambience-spaceport' : 'ambience-sunway',
      false,
      0.16
    );

    // 3 spatialized 3D rival kart engines (nearest opponents!)
    this.rivalVoices = [];
    for (let i = 0; i < 3; i++) {
      const rv = this.createLoop('engine-rival', true, 0.0);
      if (rv) this.rivalVoices.push(rv);
    }

    this.loopsRunning = true;
  }

  public stopRaceLoops(): void {
    this.loopsRunning = false;
    const stopOne = (v: LoopVoice | null) => {
      if (!v) return;
      try {
        v.source.stop();
        v.source.disconnect();
        v.gain.disconnect();
        v.panner?.disconnect();
      } catch {
        // already stopped
      }
    };
    stopOne(this.engineIdle);
    stopOne(this.enginePower);
    stopOne(this.driftVoice);
    stopOne(this.offroadVoice);
    stopOne(this.ambienceVoice);
    for (const rv of this.rivalVoices) stopOne(rv);

    this.engineIdle = null;
    this.enginePower = null;
    this.driftVoice = null;
    this.offroadVoice = null;
    this.ambienceVoice = null;
    this.rivalVoices = [];
  }

  /** Update 3D Web Audio listener + live engine/drift/rival spatialization every frame. */
  public updateRaceAudio(params: {
    cameraPos: THREE.Vector3;
    cameraForward: THREE.Vector3;
    cameraUp: THREE.Vector3;
    playerSpeedRatio: number; // 0..1.4
    playerThrottle: number;   // 0..1
    isBoosting: boolean;
    isDrifting: boolean;
    driftCharge: number;      // 0..3
    isOffroad: boolean;
    isAirborne: boolean;
    nearestRivals: { pos: THREE.Vector3; speedRatio: number; dist: number }[];
  }): void {
    if (!this.ctx || !this.loopsRunning || this.ctx.state !== 'running') return;
    const now = this.ctx.currentTime;

    // 1. Update 3D Binaural Listener pose from camera!
    const L = this.ctx.listener;
    if (L.positionX) {
      L.positionX.setTargetAtTime(params.cameraPos.x, now, 0.02);
      L.positionY.setTargetAtTime(params.cameraPos.y, now, 0.02);
      L.positionZ.setTargetAtTime(params.cameraPos.z, now, 0.02);
      L.forwardX.setTargetAtTime(params.cameraForward.x, now, 0.02);
      L.forwardY.setTargetAtTime(params.cameraForward.y, now, 0.02);
      L.forwardZ.setTargetAtTime(params.cameraForward.z, now, 0.02);
      L.upX.setTargetAtTime(params.cameraUp.x, now, 0.02);
      L.upY.setTargetAtTime(params.cameraUp.y, now, 0.02);
      L.upZ.setTargetAtTime(params.cameraUp.z, now, 0.02);
    }

    // 2. Smooth player engine crossfade & RPM pitch
    const spd = Math.max(0, Math.min(1.5, params.playerSpeedRatio));
    const load = Math.max(spd * 0.85, params.playerThrottle * 0.55);
    const boostLift = params.isBoosting ? 0.28 : 0.0;

    if (this.engineIdle) {
      const idleGain = Math.max(0.05, 0.24 * (1 - load * 0.72));
      this.engineIdle.gain.gain.setTargetAtTime(idleGain, now, 0.06);
      this.engineIdle.source.playbackRate.setTargetAtTime(0.88 + spd * 0.55, now, 0.06);
    }
    if (this.enginePower) {
      const pwrGain = 0.04 + load * 0.34 + (params.isBoosting ? 0.08 : 0);
      this.enginePower.gain.gain.setTargetAtTime(pwrGain, now, 0.06);
      this.enginePower.source.playbackRate.setTargetAtTime(0.76 + spd * 0.72 + boostLift, now, 0.05);
    }

    // 3. Drift tire screech & offroad gravel rumble
    if (this.driftVoice) {
      const dGain = params.isDrifting && !params.isAirborne && spd > 0.25 ? 0.26 + Math.min(0.14, params.driftCharge * 0.04) : 0.0;
      this.driftVoice.gain.gain.setTargetAtTime(dGain, now, 0.05);
      this.driftVoice.source.playbackRate.setTargetAtTime(0.95 + params.driftCharge * 0.14, now, 0.06);
    }
    if (this.offroadVoice) {
      const oGain = params.isOffroad && !params.isAirborne && spd > 0.18 ? 0.34 : 0.0;
      this.offroadVoice.gain.gain.setTargetAtTime(oGain, now, 0.06);
      this.offroadVoice.source.playbackRate.setTargetAtTime(0.85 + spd * 0.4, now, 0.06);
    }

    // 4. 3D Spatialized nearby rival karts!
    for (let i = 0; i < this.rivalVoices.length; i++) {
      const v = this.rivalVoices[i];
      const rival = params.nearestRivals[i];
      if (rival && rival.dist < 75 && v.panner) {
        v.panner.positionX.setTargetAtTime(rival.pos.x, now, 0.03);
        v.panner.positionY.setTargetAtTime(rival.pos.y, now, 0.03);
        v.panner.positionZ.setTargetAtTime(rival.pos.z, now, 0.03);
        v.gain.gain.setTargetAtTime(0.28, now, 0.08);
        v.source.playbackRate.setTargetAtTime(0.82 + rival.speedRatio * 0.65, now, 0.08);
      } else {
        v.gain.gain.setTargetAtTime(0.0, now, 0.1);
      }
    }
  }
}
