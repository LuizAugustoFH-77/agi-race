# Architecture & Engineering Rules — AGI Race

## 1. Build & Verification Gate
- Always run `npm run build` (`tsc --noEmit && vite build`) after code changes and confirm **0 TypeScript or bundler errors** before finishing.
- Never leave temporary files, debug renders, soundfonts, logs, or scratch scripts in the repository root. Keep generators in `scripts/` and remove any temporary build folders (`temp/`) when done.

## 2. Subpath-Safe Asset Resolution (GitHub Pages & Local Dev)
- `vite.config.ts` uses `base: './'` so the static bundle works both at `http://localhost:5173/` and under subpaths like `https://<user>.github.io/agi-race/`.
- **Never** `fetch()` or `GLTFLoader.load()` raw root-absolute paths (`/models/...`, `/audio/...`) directly. Always resolve through `import.meta.env.BASE_URL`:
  ```ts
  const resolveAssetUrl = (path: string) =>
    `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;
  ```
- Keep `src/vite-env.d.ts` (`/// <reference types="vite/client" />`) intact so `import.meta.env` type-checks cleanly.
- Keep `server.watch.ignored` covering `['**/temp/**', '**/scripts/**', '**/blender/**']` in `vite.config.ts` so background script exports do not crash Vite on Windows (`EBUSY`).

## 3. Three.js Geometry & Road/Terrain Invariants
- **Upward CCW Ribbon Winding**: Track and highway road ribbons must wind upward counter-clockwise (`(a, b, c), (b, d, c)`) so standard front-side rendering never backface-culls road surfaces.
- **Right-Handed Frame Basis**: Align boost pads, ramps, portals, and track props using a right-handed basis (`makeBasis(right, up, tangent.clone().negate())`) so meshes never mirror or stand vertically.
- **Zero Terrain Poke-Through**: Sculpt underlying terrain smoothly below road corridors (`terrainY <= roadY - 0.16`) except under bridges/viaducts, and verify `sampleGround(x, z, prevY)` resolves bridges cleanly without falling through or snagging.
- **Strict Road Clearance**: Every roadside prop, tree, boulder, building, or pillar must satisfy `distToAnyRoad > roadWidth * 0.72 + propRadius`. Drive-through arches/gantries (`biome_portal_arch`, `highway_sign_gantry`, `p_switch_gate`, `glass_tunnel_arch`, `quantum_ring_gate`) must clear the full drivable lane width.
- **Resource Disposal**: Switching between Menu, Closed Circuit Race, and Open World must cleanly remove/dispose previous scene groups, particles, and active loops to prevent WebGL or Web Audio leaks.

## 4. State Persistence & QA Hooks
- Use namespaced `localStorage` keys wrapped in `try/catch`:
  - `agi_race_best_<trackId>` (best circuit times)
  - `agi_world_shards_v1` (collected Open World AGI Shards)
  - `agi_world_challenges_v1` (completed P-Switch Challenges)
- Preserve `window.__agiInspect` (circuit tour) and `window.__agiOpenWorldInspect` (`getState`, `fastTravel`, `teleport`, `triggerChallenge`) for automated visual QA without affecting normal gameplay.
