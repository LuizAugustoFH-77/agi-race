import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const LUMINA_DIR = 'C:\\Users\\Dede\\.gemini\\config\\skills\\lumina-sfx';
const DEST_DIR = 'C:\\Users\\Dede\\Desktop\\Gemini Things\\AGI Race\\public\\audio';

fs.mkdirSync(DEST_DIR, { recursive: true });

const CUES = [
  { source: 'club-racer-hatchback-pit-lane-idle-loop', id: 'engine-idle', args: ['--pitchShift=3', '--punch=0.35'] },
  { source: 'club-racer-hatchback-wide-open-exhaust-loop', id: 'engine-power', args: ['--pitchShift=2', '--punch=0.45', '--grit=0.2'] },
  { source: 'v10-inspired-gt-wide-open-exhaust-loop', id: 'engine-rival', args: ['--pitchShift=1', '--size=0.55'] },
  { source: 'dry-asphalt-tire-breaks-loose', id: 'drift-skid', args: ['--punch=0.35', '--pitchShift=2'] },
  { source: 'gravel-handbrake-slide-scattering-stones', id: 'offroad-skid', args: ['--size=0.6'] },

  { source: 'race-gearbox-dog-ring-upshift', id: 'drift-charge', args: ['--pitchShift=5', '--punch=0.65'] },
  { source: 'arcade-missile-compact-ignition-snap', id: 'boost-mini', args: ['--punch=0.75', '--pitchShift=2'] },
  { source: 'arcade-missile-long-bright-thrust-departure', id: 'boost-super', args: ['--punch=0.85', '--size=0.65', '--fit-seconds=1.15'] },
  { source: 'arcade-supersonic-pass-open-air-departure', id: 'boost-pad', args: ['--punch=0.7', '--fit-seconds=0.85'] },
  { source: 'basketball-hardwood-single-dribble', id: 'kart-hop', format: 'wav', args: ['--pitchShift=8', '--speed=1.6', '--punch=0.7'] },
  { source: 'quest-accepted-chime', id: 'trick-boost', args: ['--pitchShift=4', '--speed=1.25'] },

  { source: 'coin-pickup-chime', id: 'token-coin', args: ['--pitchShift=2', '--punch=0.45'] },
  { source: 'rune-puzzle-solved', id: 'item-box', args: ['--pitchShift=3', '--speed=1.35'] },
  { source: 'settings-slider-knurled-index', id: 'item-roulette', args: ['--pitchShift=6', '--punch=0.5'] },
  { source: 'quest-completed-chime', id: 'item-ready', format: 'wav', args: ['--pitchShift=2', '--speed=1.2'] },
  { source: 'rocket-launch-whoosh', id: 'rocket-fire', args: ['--punch=0.7', '--fit-seconds=0.95'] },
  { source: 'radar-hard-lock-warning-dry-double-burst', id: 'radar-lock', args: ['--pitchShift=2', '--punch=0.5'] },
  { source: 'optical-pulse-snap', id: 'shell-fire', args: ['--punch=0.75', '--size=0.55'] },
  { source: 'menu-item-bounces-out-of-a-slot', id: 'peel-drop', args: ['--pitchShift=-2', '--punch=0.5'] },
  { source: 'ceramic-shield-frame-connects', id: 'shield-on', args: ['--pitchShift=3', '--punch=0.45'] },
  { source: 'close-lightning-thunder', id: 'emp-thunder', args: ['--punch=0.8', '--speed=1.45'] },
  { source: 'close-alley-explosion-concrete-debris', id: 'hit-explosion', args: ['--punch=0.8', '--fit-seconds=1.05'] },
  { source: 'arcade-kill-confirm-dry-ceramic-stamp', id: 'hit-confirm', args: ['--pitchShift=3', '--punch=0.7'] },
  { source: 'car-bumper-bump', id: 'kart-bump', args: ['--punch=0.65', '--fit-seconds=0.42'] },

  { source: 'appliance-timer-warning-single-beep', id: 'countdown-beep', args: ['--pitchShift=2', '--punch=0.5'] },
  { source: 'compact-car-horn', id: 'countdown-go', args: ['--pitchShift=4', '--punch=0.75', '--fit-seconds=0.65'] },
  { source: 'timer-complete-chime', id: 'lap-chime', args: ['--pitchShift=3', '--punch=0.45'] },
  { source: 'quest-completed-chime', id: 'victory-chime', args: ['--pitchShift=1', '--speed=0.88'] },
  { source: 'coastal-walkway-breeze-loop', id: 'ambience-sunway', args: [] },
  { source: 'slow-wind-gusts-loop', id: 'ambience-spaceport', args: ['--pitchShift=-3'] },

  { source: 'settings-focus-felt-tick', id: 'ui-focus', args: ['--pitchShift=3'] },
  { source: 'menu-selection-firm-downclick', id: 'ui-select', args: ['--pitchShift=2'] },
  { source: 'menu-confirm-spring-detent', id: 'ui-confirm', args: ['--pitchShift=3', '--punch=0.5'] },
  { source: 'menu-cancel-felt-stop', id: 'ui-cancel', args: [] },
  { source: 'settings-tab-walnut-detent', id: 'ui-tab', args: ['--pitchShift=2'] },
];

const manifest = { generatedBy: 'Lumina SFX v1.5', generatedAt: new Date().toISOString(), cues: [] };
let ok = 0;
let failed = 0;

for (const cue of CUES) {
  const fmt = cue.format || 'ogg';
  const outFile = path.join(DEST_DIR, `${cue.id}.${fmt}`);

  if (fs.existsSync(outFile) && fs.statSync(outFile).size > 500) {
    ok++;
    manifest.cues.push({ id: cue.id, source: cue.source, file: `/audio/${cue.id}.${fmt}` });
    continue;
  }

  const cliArgs = [
    path.join(LUMINA_DIR, 'scripts', 'remix.mjs'),
    cue.source,
    '--id',
    cue.id,
    '--format',
    fmt,
    '--dest',
    DEST_DIR,
    ...cue.args,
  ];
  try {
    const raw = execFileSync(process.execPath, cliArgs, {
      cwd: LUMINA_DIR,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'pipe'],
    });
    const res = JSON.parse(raw.trim());
    if (res.pass) {
      ok++;
      manifest.cues.push({
        id: cue.id,
        source: cue.source,
        file: `/audio/${cue.id}.${fmt}`,
        credits: res.credits || [],
      });
      console.log(`✓ ${cue.id}.${fmt} <- ${cue.source}`);
    } else {
      failed++;
      console.error(`✗ ${cue.id}: ${res.error || raw}`);
    }
  } catch (err) {
    failed++;
    console.error(`✗ ${cue.id} (${cue.source}):`, err.stdout || err.stderr || err.message);
  }
}

fs.writeFileSync(path.join(DEST_DIR, 'lumina-manifest.json'), JSON.stringify(manifest, null, 2));
console.log(`\nDONE: ${ok}/${CUES.length} passed, ${failed} failed.`);
if (failed > 0) process.exit(1);
