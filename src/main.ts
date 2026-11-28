import './styles.css';
import { AssetLoader } from './game/AssetLoader';
import { LuminaAudioEngine } from './audio/LuminaAudioEngine';
import { RaceEngine } from './game/RaceEngine';
import { GameUI } from './ui/GameUI';
import { TrackId } from './tracks/trackData';

async function bootstrap() {
  const canvas = document.getElementById('game-canvas') as HTMLCanvasElement;
  const uiLayer = document.getElementById('ui-layer') as HTMLElement;

  const assets = new AssetLoader();
  const audio = new LuminaAudioEngine();
  const engine = new RaceEngine(canvas, assets, audio);
  const ui = new GameUI(uiLayer, engine);

  ui.showLoading(5, 'Preparando a pista...');

  await assets.preloadAll((pct, label) => {
    ui.showLoading(pct, label);
  });

  engine.startLoop();

  // Optional clean URL tour mode (?tour=sunway|spaceport&t=0.20&view=road|aerial) for end-to-end visual inspection!
  const params = new URLSearchParams(window.location.search);
  const tourTrack = params.get('tour') as TrackId | null;
  if (tourTrack === 'sunway' || tourTrack === 'spaceport') {
    const t = parseFloat(params.get('t') ?? '0.01');
    const view = params.get('view') === 'aerial' ? 'aerial' : 'road';
    const api = (window as unknown as {
      __agiInspect?: { viewTrackPoint: (id: TrackId, tVal: number, v: 'road' | 'aerial') => { totalLengthMeters: number; zone: string } };
    }).__agiInspect;
    const info = api?.viewTrackPoint(tourTrack, isNaN(t) ? 0.01 : t, view);
    uiLayer.innerHTML = `<div style="position:fixed;top:12px;left:12px;background:rgba(15,23,42,0.82);color:#ffd43b;font-family:Fredoka,sans-serif;font-weight:700;padding:6px 14px;border-radius:999px;border:2px solid #00e5ff;font-size:14px;">TOUR: ${tourTrack.toUpperCase()} · t=${t.toFixed(2)} · ${info?.zone ?? ''} · ${info?.totalLengthMeters ?? 0}m (${view})</div>`;
    ui.hideLoading();
    return;
  }

  ui.renderMainMenu();
  ui.hideLoading();
}

bootstrap().catch((err) => {
  console.error('Erro ao inicializar AGI Race:', err);
});
