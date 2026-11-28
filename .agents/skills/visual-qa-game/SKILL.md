---
name: visual-qa-game
description: >-
  Run end-to-end live browser visual and functional QA on AGI Race across the
  4-screen commercial menu flow, closed circuits, and 6-biome Open World. Use
  after UI, track, open-world, 3D asset, or audio changes.
---

# Live Visual & Functional QA — AGI Race

Verify every visual or gameplay change directly in a real WebGL browser before reporting completion.

## 1. Prerequisites
1. Run `npm run build` first and confirm 0 TypeScript/Vite errors.
2. Start (or confirm running) the Vite dev server on port `5173`:
   ```powershell
   npm run dev -- --port 5173 --strictPort
   ```

## 2. Inspection Checklist (`http://localhost:5173/`, `1280×800`)
- **Zero Errors & Zero Jargon**:
  - `0` uncaught console errors or page errors.
  - `0` failed GLB, OGG, WAV, or manifest network requests (ignoring optional browser `/favicon.ico`).
  - `0` visible occurrences of forbidden jargon (`Blender`, `Lumina`, `HRTF`, `Binaural`, `Three.js`, `GLB`, `Mario Kart`, raw audio filenames).
- **Menu Flow & Audio Controls**:
  - **Title Screen**: Live 3D attract race running smoothly behind the SVG `AGI RACE` crest logo and `JOGAR` CTA.
  - **Main Hub**: All 5 mode tiles (`Mundo Aberto`, `Grand Prix`, `Corrida Rápida`, `Contra o Relógio`, `Opções e Controles`) legible on the left; rotating 3D pilot + glowing turntable framed cleanly on the right with zero overlap.
  - **Options Modal**: `Música` toggle, `Volume da Música` slider, `Volume dos Efeitos` slider, `Áudio Espacial (Fones)`, and keyboard legend including `M`.
  - **Pilot Select**: Compact `2×5` roster hugging its 5 rows without wasted vertical space or truncated names; 3D kart sits cleanly above the spotlight card.
- **Open World Free Roam (`Mundo Aberto`)**:
  - Spawn cleanly on **Praça da Singularidade** roundabout; drive along paved highways confirming smooth asphalt, zero terrain poking through roads, zero floating landmarks, and visible roaming AI rival karts.
  - Trigger a **P-Switch Challenge Gate** and confirm live timer/progress banner activates cleanly.
  - Press **`M`** to open the **Interactive World Map**; confirm all 6 biomes, paved highways, player arrow, rivals, shards, P-gates, and all 6 Fast-Travel cards fit with zero clipping.
  - Fast Travel to at least 2 outer biomes (e.g., **Porto Orbital de Computação**, **Metrópole Blackwell**, **Baía do Silício Solar**) and confirm smooth sky/fog/biome banner transitions.
- **Closed Circuits (`?tour=sunway|spaceport&t=0.0..1.0&view=road|aerial`)**:
  - When modifying circuit geometry, inspect key zones via URL tour mode and confirm zero road obstructions or canyon/terrain intrusions.

## 3. Capture & Review Evidence
Inspect full-window screenshots directly before concluding; fix any framing, clipping, contrast, or clearance defects and re-verify.
