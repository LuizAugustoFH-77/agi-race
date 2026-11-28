# 3D Modeling (Blender) & Audio Pipelines — AGI Race

## 1. Blender 5.2 Headless Asset Pipeline
- Run all Blender generators headlessly via:
  `"C:\Program Files\Blender Foundation\Blender 5.2\blender.exe" --background --python scripts/<script>.py`
- Never call `bpy.ops.wm.read_factory_settings(use_empty=True)` when attached to a live Blender MCP session (it drops the socket); delete `bpy.data.*` objects cleanly or run headless.
- **Cartoon Aesthetic**: Match vibrant, sunlit Nintendo/arcade PBR colors with crisp emissive accents, smooth-shaded stylized silhouettes, and zero pitch-black shadowed faces (keep dark metals/plastics lifted above `#181c28`).
- **Grounding & Orientation**:
  - Ground all static architectural/world landmarks cleanly at `Z = 0` in Blender (`Y = 0` in glTF).
  - Center floating collectibles (`token_coin`, `item_box`, `token_shard`) around the origin so runtime bobbing at `groundY + 1.6` sits cleanly above asphalt.
  - Orient drive-through arches/gantries spanning along local `X` with open drive-through clearance along `Z` in glTF (`Y` in Blender), and verify inner opening width exceeds road width + margin.
- **Mandatory Rigged Racer Node Names** (consumed by `extractKartRig()` in `src/game/KartRacer.ts`):
  - `Wheel_FL`, `Wheel_FR`, `Wheel_RL`, `Wheel_RR`
  - `Steer_Wheel`
  - `Driver_Body`, `Driver_Head`, `Arm_L`, `Arm_R`
  - Optional animated props: `Special_Prop`, `Special_Fan_0`, `Special_Fan_1`, `Rotor_Hub`, `Core_Ring_0..2`, `Core_Crystal`.
- Register every new prop in `PropKey` and `props[]` in `src/game/AssetLoader.ts` (and verify graceful fallback if cloned before load).

## 2. Soundtrack & Spatial 3D Audio Standards
- **Real Multi-Instrument Music Only**: Never replace soundtrack tracks with raw Web Audio oscillator beep loops.
- **3 Seamless OGG Vorbis Masters (`public/audio/music/`)**:
  - `bgm-menu.ogg` (`'menu'`) — Title Screen, Main Hub, Pilot & Circuit selection.
  - `bgm-world.ogg` (`'world'`) — Open World daylight/coastal biomes & Silicon Sunway GP.
  - `bgm-neon.ogg` (`'neon'`) — Compute Spaceport, Blackwell Metropolis, and active P-Switch Challenges.
- **Gapless Loop Mastering**: Render 2 full passes back-to-back and slice out pass #2 at exact sample-aligned bar boundaries so reverb tails wrap seamlessly across the loop point (`0` click, `0` dead gap, mastered around `-14 LUFS`, 48 kHz stereo OGG).
- **Web Audio Unlock & Crossfading**:
  - Always arm passive global `pointerdown`/`keydown` auto-unlock in `LuminaAudioEngine` so Title Screen music starts immediately on first user interaction.
  - Crossfade smoothly (`~0.75s`) between music tracks and gently ramp `playbackRate` to `1.07` during Final Lap.
  - Preserve all 35 SFX cues in `public/audio/` + `lumina-manifest.json` and keep 3D spatial `PannerNode` panning (`HRTF` vs `equalpower`) toggleable in Options.
