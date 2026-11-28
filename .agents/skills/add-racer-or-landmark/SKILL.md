---
name: add-racer-or-landmark
description: >-
  Model, rig, export, visually verify, and register a new stylized 3D cartoon
  racer or world landmark GLB in Blender 5.2 for AGI Race. Use when adding a new
  playable AI personality, custom kart, circuit prop, or open-world monument.
---

# Add a New Racer or 3D Landmark

Follow this procedure whenever adding a new `.glb` asset to **AGI Race**.

## 1. Author or Extend a Headless Blender Generator
- Inspect `scripts/generate_racers_blender.py` (for rigged characters) or `scripts/generate_openworld_assets_blender.py` (for world landmarks) to match the existing vibrant cartoon PBR palette and smooth-shaded low-poly style.
- **For a new Racer (`public/models/racers/<id>.glb`)**:
  - Name the articulated meshes exactly so `extractKartRig()` in `src/game/KartRacer.ts` animates them automatically: `Wheel_FL`, `Wheel_FR`, `Wheel_RL`, `Wheel_RR`, `Steer_Wheel`, `Driver_Body`, `Driver_Head`, `Arm_L`, `Arm_R`, plus optional `Special_Prop` / `Special_Fan_0..N`.
  - Keep wheels grounded cleanly at `Z = 0` in Blender (`Y = 0` in glTF) and kart length around `~2.4m–2.8m`.
- **For a new Landmark / Prop (`public/models/props/<key>.glb`)**:
  - Ground static structures at `Z = 0`; center floating collectibles at origin.
  - For drive-through arches/gantries, span across local `X` with open clearance along `Z` in glTF (`Y` in Blender) wider than the target road (`>= 24m` for 18–22m highways, `>= 12m` for P-Switch gates).

## 2. Export & Verify Visually in Headless Blender
1. Run Blender headlessly:
   ```powershell
   & "C:\Program Files\Blender Foundation\Blender 5.2\blender.exe" --background --python scripts/<your_script>.py
   ```
2. Optionally render a quick headless EEVEE preview into a temporary folder outside the repo root (or clean it up immediately after inspecting) to verify bright cartoon shading, silhouette clarity, and zero inverted normals.

## 3. Register in TypeScript
- **New Racer**: Add a balanced `RacerProfile` entry to `RACERS` in `src/data/racers.ts` (use `modelPath: '/models/racers/<id>.glb'` — `AssetLoader` resolves it through `import.meta.env.BASE_URL`), and adjust `.racer-grid` layout in `src/styles.css` if the roster size changes.
- **New Landmark**: Add `<key>` to the `PropKey` union and `props[]` array in `src/game/AssetLoader.ts` (keep loading label copy player-facing, zero mention of Blender/GLB), then place it in `src/openworld/OpenWorldBuilder.ts` or `src/tracks/TrackBuilder.ts` obeying `distToAnyRoad > roadWidth * 0.72 + propRadius`.

## 4. Validate
- Run `npm run build` and confirm **0 errors**.
- Verify the new GLB loads in the live browser with **HTTP 200**, zero console errors, proper animations, and zero road clipping.
