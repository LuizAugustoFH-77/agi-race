# Commercial UI & Player Copy Rules — AGI Race

## 1. Zero Developer or Tool Jargon in Player-Facing UI
Never display internal tooling, engine names, file formats, audio filenames, or third-party franchise titles anywhere visible to the player (HTML `<title>`, loading screen, menus, track cards, options modal, or in-game HUD):
- **Forbidden in visible copy**: `Blender`, `Lumina SFX`, `3D HRTF`, `Binaural`, `Three.js`, `GLB`, `WebGL`, `Mario Kart`, `Crash Team Racing`, `DK Spaceport`, raw audio filenames (e.g., `boost-mini`, `kart-bump`).
- **Allowed player-facing equivalents**: `"Preparando a pista..."`, `"Preparando os circuitos..."`, `"Áudio Espacial (Fones)"`, `"Volume da Música"`, `"Volume dos Efeitos"`, immersive in-universe biome and circuit descriptions in natural Brazilian Portuguese.

## 2. Visual System & Motion
- **Typography**: Stick to the 2-font system loaded in `index.html` (`Fredoka` for display/headings/numbers with `tabular-nums`, `Nunito` for body/subtitles).
- **Explicit CSS Transitions**: Never write `transition: all`. Always list explicit animated properties (`transform`, `opacity`, `border-color`, `background`, `box-shadow`).
- **Reduced Motion**: Honor `@media (prefers-reduced-motion: reduce)` across animations and wipe transitions.
- **Clean Framing over 3D Canvas**: Keep menus anchored cleanly on the left/bottom with readable dark-glass backing so the live 3D attract race, rotating kart showcase, or aerial track flyover breathes in the open viewport without text overlap or truncation.
- **Commercial Flow Discipline**: Keep the 4-screen console hierarchy intact:
  1. Full-bleed **Title Screen** (live 3D attract race + SVG crest logo + click/any-key unlock)
  2. **Main Hub** (Mundo Aberto, Grand Prix, Corrida Rápida, Contra o Relógio, Opções e Controles)
  3. **Pilot Select** (`2×5` compact roster hugging its rows + live rotating/waving 3D kart stage + stat spotlight card)
  4. **Circuit & Class Select** (live aerial flyover + `50cc / 100cc / 150cc` segmented selector) or direct **Open World** launch.
- **No Unnecessary Clutter**: Avoid decorative non-interactive pills, telemetry strips, or debug counters in the HUD. Keep top-right HUD focused on controls (`Mapa (M)` + `Pausa`) and the live minimap/mini-radar.
