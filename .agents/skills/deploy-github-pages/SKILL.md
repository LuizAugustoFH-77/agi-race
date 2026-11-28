---
name: deploy-github-pages
description: >-
  Build and deploy AGI Race as a static bundle to GitHub Pages (gh-pages branch)
  and verify the live URL and static assets. Use when publishing updates or
  checking subpath hosting compatibility.
---

# Deploy AGI Race to GitHub Pages

Use this workflow to build and publish **AGI Race** to `https://luizaugustofh-77.github.io/agi-race/`.

## 1. Pre-Flight Subpath Safety Check
1. Confirm `vite.config.ts` sets `base: './'`.
2. Confirm `src/vite-env.d.ts` contains `/// <reference types="vite/client" />`.
3. Confirm no raw root-absolute `fetch('/audio/...')` or `loader.load('/models/...')` calls bypass `import.meta.env.BASE_URL` in `src/game/AssetLoader.ts` or `src/audio/LuminaAudioEngine.ts`.

## 2. Production Build & Verify `dist/index.html`
```powershell
npm run build
Get-Content dist\index.html
```
- Confirm `tsc --noEmit && vite build` exits `0`.
- Confirm `<script>` and `<link>` tags in `dist/index.html` use relative `./assets/...` paths.

## 3. Push Source (`main`) & Publish Static Bundle (`gh-pages`)
```powershell
git add -A
git commit -m "<concise release message>"
git push origin main

New-Item -ItemType File -Path "dist\.nojekyll" -Force | Out-Null
$tmpPages = Join-Path $env:TEMP "agi_race_ghpages"
if (Test-Path $tmpPages) { Remove-Item -Recurse -Force $tmpPages }
Copy-Item -Recurse -Force "dist" $tmpPages
Push-Location $tmpPages
git init -b gh-pages
git add -A
git commit -m "Deploy AGI Race to GitHub Pages"
git remote add origin "https://github.com/LuizAugustoFH-77/agi-race.git"
git push -f origin gh-pages
Pop-Location
Remove-Item -Recurse -Force $tmpPages
```

## 4. Verify Live Deployment
Check GitHub Pages status and verify HTTP `200` on the root page plus a model and soundtrack file:
```powershell
gh api repos/LuizAugustoFH-77/agi-race/pages --jq '{html_url, status}'
foreach ($u in @(
  "https://luizaugustofh-77.github.io/agi-race/",
  "https://luizaugustofh-77.github.io/agi-race/audio/music/bgm-menu.ogg",
  "https://luizaugustofh-77.github.io/agi-race/models/racers/tibo.glb"
)) {
  $r = Invoke-WebRequest -Uri $u -Method Head -UseBasicParsing -TimeoutSec 10
  Write-Output "$($r.StatusCode) $u"
}
```
All three must return `200`.
