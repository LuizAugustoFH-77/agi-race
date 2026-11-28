# AGENTS.md — AGI Race

Welcome to **AGI Race**, a 3D browser kart racing and 6-biome AI Open World game built with **TypeScript, Three.js, Vite, Blender 5.2, and Web Audio 3D**.

This file is the universal entry point for coding agents (Antigravity, OpenCode, Codex, Claude Code, Cursor). Detailed domain rules and repeatable runbooks live under `.agents/`.

## Quick Commands

| Task | Command |
| :--- | :--- |
| Dev server (port 5173) | `npm run dev` |
| Type-check & production build (required before finishing) | `npm run build` (`tsc --noEmit && vite build`) |
| Preview built `dist/` | `npm run preview` |

## Repository Map

- `src/game/RaceEngine.ts` — Main Three.js loop, cameras, mode router (`attract | menu | flyover | intro | countdown | racing | openworld | paused | finished`), and audio hooks.
- `src/game/KartRacer.ts` — Circuit kart physics, 3-tier drift + CTR boost, AI rubber-banding, and shared `extractKartRig()` animation helper.
- `src/game/AssetLoader.ts` — GLB preloader (`RACERS` + `PropKey` props) using `import.meta.env.BASE_URL`.
- `src/openworld/openWorldData.ts` — 6-biome definitions, interconnected road network specs, 6 P-Switch challenges, and 30 AGI Shards.
- `src/openworld/OpenWorldBuilder.ts` — Continuous sculpted terrain, paved highway ribbons, bridges, landmarks, strict road clearance, and O(1) spatial-hash `sampleGround(x, z, prevY)`.
- `src/openworld/OpenWorldSession.ts` — 360° free-roam kart physics, 9 roaming AI rivals, P-Switch challenge state machine, sky/biome blending, Fast Travel, and `window.__agiOpenWorldInspect`.
- `src/tracks/trackData.ts` & `src/tracks/TrackBuilder.ts` — Closed-circuit splines (`sunway`, `spaceport`) and world builders.
- `src/audio/LuminaAudioEngine.ts` — Web Audio 3D HRTF spatial SFX (35 cues) + gapless crossfading 3-track OGG soundtrack (`menu`, `world`, `neon`).
- `src/ui/GameUI.ts` & `src/styles.css` — Multi-screen commercial game UI, Race & Open World HUDs, Options modal, and Interactive World Map (`M`) with Fast Travel.
- `scripts/` — Headless Blender 5.2 model generators and Python/FluidSynth/FFmpeg soundtrack pipeline.

## Workspace Customizations (`.agents/`)

- **Rules (`.agents/rules/`):**
  - `.agents/rules/architecture-and-code.md` — Core engineering invariants, asset path safety, road/terrain math, and workspace cleanliness.
  - `.agents/rules/ui-and-player-copy.md` — Commercial game UI design rules (Portuguese player copy, zero developer jargon, typography, motion).
  - `.agents/rules/3d-and-audio-pipelines.md` — Blender 5.2 GLB rig/grounding specs, road clearance math, and gapless OGG soundtrack mastering standards.
- **Skills (`.agents/skills/`):**
  - `add-racer-or-landmark` — Add a new rigged racer or 3D landmark in Blender and wire it into the game.
  - `deploy-github-pages` — Build and deploy `dist/` cleanly to the `gh-pages` branch and verify live HTTP 200.
  - `visual-qa-game` — Run end-to-end live browser QA across menus, closed circuits, and all 6 open-world biomes.
