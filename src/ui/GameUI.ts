import { RACERS } from '../data/racers';
import { ITEMS } from '../data/items';
import { TRACKS, TrackId } from '../tracks/trackData';
import { DifficultyCC } from '../game/KartRacer';
import { OpenWorldHUDState, RaceEngine, RaceHUDState, RacePlayMode } from '../game/RaceEngine';

type MenuScreen = 'title' | 'hub' | 'pilots' | 'tracks' | 'racing' | 'openworld';
type OpenWorldBiomeId = OpenWorldHUDState['biomeId'];

function formatTime(sec: number): string {
  if (!isFinite(sec) || sec <= 0) return '0:00.00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  const cs = Math.floor((sec % 1) * 100);
  return `${m}:${String(s).padStart(2, '0')}.${String(cs).padStart(2, '0')}`;
}

const CUP_POINTS = [15, 12, 10, 8, 6, 5, 4, 3, 2, 1];
const CUP_ORDER: TrackId[] = ['sunway', 'spaceport'];

function getSavedRecord(trackId: TrackId): number | null {
  try {
    const raw = localStorage.getItem(`agi_race_best_${trackId}`);
    return raw ? parseFloat(raw) : null;
  } catch {
    return null;
  }
}

function saveRecordIfBest(trackId: TrackId, timeSec: number): boolean {
  try {
    const prev = getSavedRecord(trackId);
    if (prev === null || timeSec < prev) {
      localStorage.setItem(`agi_race_best_${trackId}`, String(timeSec));
      return true;
    }
  } catch {
    // ignore storage errors
  }
  return false;
}

/** Custom illustrated racing crest SVG logo for the Title Screen! */
function renderGameLogoSVG(): string {
  return `
    <svg class="game-logo-svg" viewBox="0 0 640 190" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="AGI Race">
      <defs>
        <linearGradient id="logoGold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#FFFDF0"/>
          <stop offset="48%" stop-color="#FFD43B"/>
          <stop offset="100%" stop-color="#FF5738"/>
        </linearGradient>
        <linearGradient id="logoRibbon" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#0284C7"/>
          <stop offset="50%" stop-color="#38BDF8"/>
          <stop offset="100%" stop-color="#FF2D95"/>
        </linearGradient>
      </defs>
      <!-- Dynamic speed swooshes behind emblem -->
      <path d="M52 136 L588 136 L562 162 L28 162 Z" fill="url(#logoRibbon)" stroke="#0C1426" stroke-width="6"/>
      <!-- Checkered racing accent on ribbon -->
      <g opacity="0.92">
        <rect x="66" y="140" width="14" height="9" fill="#FFFFFF"/>
        <rect x="80" y="149" width="14" height="9" fill="#FFFFFF"/>
        <rect x="94" y="140" width="14" height="9" fill="#FFFFFF"/>
        <rect x="526" y="140" width="14" height="9" fill="#FFFFFF"/>
        <rect x="540" y="149" width="14" height="9" fill="#FFFFFF"/>
      </g>
      <text x="320" y="154" text-anchor="middle" fill="#FFFFFF" font-family="Fredoka, Nunito, sans-serif" font-weight="700" font-size="18" letter-spacing="5">GRAND PRIX</text>
      <!-- Monumental Cartoon Title Wordmark -->
      <g transform="skewX(-8) translate(22, 0)">
        <text x="310" y="114" text-anchor="middle" stroke="#0C1426" stroke-width="22" stroke-linejoin="round" font-family="Fredoka, Nunito, sans-serif" font-weight="700" font-size="112" letter-spacing="2">AGI RACE</text>
        <text x="310" y="114" text-anchor="middle" stroke="#FFFFFF" stroke-width="8" stroke-linejoin="round" font-family="Fredoka, Nunito, sans-serif" font-weight="700" font-size="112" letter-spacing="2">AGI RACE</text>
        <text x="310" y="114" text-anchor="middle" fill="url(#logoGold)" font-family="Fredoka, Nunito, sans-serif" font-weight="700" font-size="112" letter-spacing="2">AGI RACE</text>
      </g>
    </svg>
  `;
}

function drawStarShape(ctx: CanvasRenderingContext2D, cx: number, cy: number, outerR: number, innerR: number): void {
  ctx.beginPath();
  for (let i = 0; i < 8; i++) {
    const r = i % 2 === 0 ? outerR : innerR;
    const angle = (i * Math.PI) / 4 - Math.PI / 2;
    const px = cx + Math.cos(angle) * r;
    const py = cy + Math.sin(angle) * r;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
}

function drawPlayerArrow(ctx: CanvasRenderingContext2D, cx: number, cy: number, heading: number, scale: number): void {
  const pulse = 0.5 + 0.5 * Math.sin(performance.now() * 0.008);
  ctx.save();
  ctx.translate(cx, cy);

  // Soft golden pulsing halo
  ctx.beginPath();
  ctx.arc(0, 0, (11 + pulse * 5) * scale, 0, Math.PI * 2);
  ctx.fillStyle = `rgba(255, 212, 59, ${0.22 + pulse * 0.16})`;
  ctx.fill();

  // Forward heading in world XZ is (sin(heading), cos(heading)); on North-Up canvas (+X right, +Z down),
  // rotating local up (0, -1) by (Math.PI - heading) aligns with (sin(heading), cos(heading)).
  ctx.rotate(Math.PI - heading);

  ctx.beginPath();
  ctx.moveTo(0, -11.5 * scale);
  ctx.lineTo(8.5 * scale, 8.5 * scale);
  ctx.lineTo(0, 4.2 * scale);
  ctx.lineTo(-8.5 * scale, 8.5 * scale);
  ctx.closePath();

  ctx.fillStyle = '#ffd43b';
  ctx.fill();
  ctx.lineWidth = 2.4 * scale;
  ctx.strokeStyle = '#ffffff';
  ctx.stroke();
  ctx.restore();
}

export class GameUI {
  private container: HTMLElement;
  private engine: RaceEngine;
  private screen: MenuScreen = 'title';
  private playMode: RacePlayMode = 'grand_prix';
  private isOpenWorldMode = false;
  private selectedRacerId = 'tibo';
  private selectedTrackId: TrackId = 'sunway';
  private selectedCC: DifficultyCC = 100;

  // Grand Prix 2-race cup state
  private cupRaceIndex = 0;
  private cupPoints = new Map<string, number>();

  // Classic Race HUD state
  private hudRoot: HTMLElement | null = null;
  private minimapCanvas: HTMLCanvasElement | null = null;
  private lastMode = '';
  private lastRaceBannerHtml = '';

  // Open World HUD & Interactive Full Map state
  private owHudRoot: HTMLElement | null = null;
  private owRadarCanvas: HTMLCanvasElement | null = null;
  private owMapOpen = false;
  private owMapCanvas: HTMLCanvasElement | null = null;
  private owMapHoverBiome: OpenWorldBiomeId | null = null;
  private owLastHUD: OpenWorldHUDState | null = null;
  private owLastMode = '';
  private owLastBannerHtml = '';
  private owLastToastText = '';
  private owKeyHandler: ((e: KeyboardEvent) => void) | null = null;

  private titleKeyHandler: ((e: KeyboardEvent) => void) | null = null;

  constructor(container: HTMLElement, engine: RaceEngine) {
    this.container = container;
    this.engine = engine;
    this.engine.setHUDListener((hud) => this.updateRaceHUD(hud));
    this.engine.setOpenWorldHUDListener((hud) => this.updateOpenWorldHUD(hud));
  }

  private playWipeTransition(label: string, onMidpoint: () => void): void {
    let curtain = document.getElementById('wipe-curtain');
    if (curtain) curtain.remove();
    curtain = document.createElement('div');
    curtain.id = 'wipe-curtain';
    curtain.className = 'wipe-curtain';
    curtain.innerHTML = `<div class="wipe-curtain-badge">${label}</div>`;
    document.body.appendChild(curtain);

    requestAnimationFrame(() => curtain!.classList.add('cover'));
    window.setTimeout(() => {
      onMidpoint();
      curtain!.classList.remove('cover');
      curtain!.classList.add('exit');
      window.setTimeout(() => curtain?.remove(), 400);
    }, 320);
  }

  private cleanupTitleListener(): void {
    if (this.titleKeyHandler) {
      window.removeEventListener('keydown', this.titleKeyHandler);
      this.titleKeyHandler = null;
    }
  }

  private cleanupOpenWorldListeners(): void {
    if (this.owKeyHandler) {
      window.removeEventListener('keydown', this.owKeyHandler, true);
      this.owKeyHandler = null;
    }
    this.owMapOpen = false;
    this.owMapCanvas = null;
    this.owMapHoverBiome = null;
    this.owHudRoot = null;
    this.owRadarCanvas = null;
  }

  public showLoading(pct: number, label: string): void {
    let overlay = document.getElementById('loading-overlay');
    if (!overlay) {
      overlay = document.createElement('div');
      overlay.id = 'loading-overlay';
      overlay.className = 'loading-overlay pointer-auto';
      overlay.innerHTML = `
        ${renderGameLogoSVG()}
        <div class="loading-bar-wrap"><div class="loading-bar-fill" id="load-bar"></div></div>
        <div id="load-label" style="font-family:var(--font-display);font-weight:600;font-size:1.05rem;text-shadow:0 2px 6px rgba(12,20,38,0.6)">Preparando a pista...</div>
      `;
      this.container.appendChild(overlay);
    }
    const bar = document.getElementById('load-bar');
    const lbl = document.getElementById('load-label');
    if (bar) bar.style.width = `${pct}%`;
    if (lbl) lbl.textContent = `${label} (${pct}%)`;
  }

  public hideLoading(): void {
    const overlay = document.getElementById('loading-overlay');
    if (overlay) {
      overlay.classList.add('hidden');
      window.setTimeout(() => overlay.remove(), 480);
    }
  }

  /** Entry point -> Full-Bleed Live Attract-Mode Title Screen! */
  public renderMainMenu(): void {
    this.renderTitleScreen();
  }

  /** ==================== SCREEN 1: CINEMATIC TITLE SCREEN ==================== */
  public renderTitleScreen(): void {
    this.cleanupTitleListener();
    this.cleanupOpenWorldListeners();
    this.screen = 'title';
    this.lastMode = 'attract';
    this.hudRoot = null;
    this.minimapCanvas = null;

    this.engine.startAttractMode('sunway');
    this.engine.audio.playMusic('menu');

    this.container.innerHTML = `
      <div class="title-screen pointer-auto" id="title-screen">
        <div class="title-logo-lockup">
          ${renderGameLogoSVG()}
          <div class="title-tagline">A corrida das mentes mais rápidas do planeta</div>
        </div>

        <div class="title-prompt-area">
          <button class="press-start-btn" id="btn-title-start">JOGAR</button>
          <div class="title-hint-sub">Pressione qualquer tecla ou clique para entrar</div>
        </div>
      </div>
    `;

    const enterHub = async () => {
      if (this.screen !== 'title') return;
      this.cleanupTitleListener();
      await this.engine.audio.unlock();
      this.engine.audio.playMusic('menu');
      this.engine.audio.play2D('ui-confirm', 0.85);
      this.playWipeTransition('AGI RACE', () => this.renderHubScreen());
    };

    document.getElementById('title-screen')?.addEventListener('click', enterHub);
    this.titleKeyHandler = (e: KeyboardEvent) => {
      if (['Shift', 'Control', 'Alt', 'Meta'].includes(e.key)) return;
      void enterHub();
    };
    window.addEventListener('keydown', this.titleKeyHandler);
  }

  /** ==================== SCREEN 2: MAIN HUB ==================== */
  public renderHubScreen(): void {
    this.cleanupTitleListener();
    this.cleanupOpenWorldListeners();
    this.screen = 'hub';
    this.lastMode = 'menu';
    this.hudRoot = null;
    this.minimapCanvas = null;

    this.engine.showMenuShowcase(this.selectedRacerId, this.selectedTrackId, true);
    this.engine.audio.playMusic('menu');
    const prof = RACERS.find((r) => r.id === this.selectedRacerId) ?? RACERS[0];

    this.container.innerHTML = `
      <div class="hub-screen">
        <div class="hub-topbar pointer-auto">
          <div class="hub-wordmark">AGI RACE</div>
          <button class="hub-nav-back" id="hub-back-title">← Tela Inicial</button>
        </div>

        <div class="hub-menu-stack pointer-auto">
          <button class="mode-tile world-flagship" data-mode="open_world">
            <div class="mode-icon">🌍</div>
            <div class="mode-tile-text">
              <div class="mode-tile-head">
                <h2>Mundo Aberto</h2>
                <span class="mode-flagship-tag">DESTAQUE</span>
              </div>
              <p>Explore 6 biomas interconectados, estradas, desafios e fragmentos AGI</p>
            </div>
          </button>

          <button class="mode-tile primary" data-mode="grand_prix">
            <div class="mode-icon">🏆</div>
            <div class="mode-tile-text">
              <h2>Grand Prix</h2>
              <p>Dispute a Copa AGI nas duas arenas e conquiste o troféu</p>
            </div>
          </button>

          <button class="mode-tile" data-mode="quick">
            <div class="mode-icon">🏁</div>
            <div class="mode-tile-text">
              <h2>Corrida Rápida</h2>
              <p>Escolha piloto, pista e cilindrada e caia direto na disputa</p>
            </div>
          </button>

          <button class="mode-tile" data-mode="time_trial">
            <div class="mode-icon">⏱️</div>
            <div class="mode-tile-text">
              <h2>Contra o Relógio</h2>
              <p>Pista livre com 3 turbos para cravar seu melhor recorde</p>
            </div>
          </button>

          <button class="mode-tile" data-mode="options">
            <div class="mode-icon">⚙️</div>
            <div class="mode-tile-text">
              <h2>Opções e Controles</h2>
              <p>Ajuste música, som e confira todos os comandos do kart</p>
            </div>
          </button>
        </div>

        <div class="hub-stage-right">
          <div class="paddock-caption">
            <div class="paddock-caption-name">${prof.name}</div>
            <div class="paddock-caption-sub">${prof.kartName} · ${prof.org}</div>
          </div>
        </div>

        <div class="hub-footer-hints">
          <span>Use <span class="kbd-inline">WASD</span> ou <span class="kbd-inline">Setas</span> para dirigir · <span class="kbd-inline">Espaço</span> Drift &amp; Pulo · <span class="kbd-inline">M</span> Mapa</span>
          <span>Mundo Aberto · 6 Biomas · 10 Pilotos</span>
        </div>
      </div>
      <div id="options-modal-slot"></div>
    `;

    document.getElementById('hub-back-title')?.addEventListener('click', () => {
      this.engine.audio.play2D('ui-cancel', 0.7);
      this.playWipeTransition('AGI RACE', () => this.renderTitleScreen());
    });

    this.container.querySelectorAll<HTMLButtonElement>('[data-mode]').forEach((btn) => {
      btn.addEventListener('mouseenter', () => this.engine.audio.play2D('ui-focus', 0.35));
      btn.addEventListener('click', async () => {
        await this.engine.audio.unlock();
        this.engine.audio.playMusic('menu');
        const mode = btn.dataset.mode!;
        if (mode === 'options') {
          this.engine.audio.play2D('ui-select', 0.7);
          this.openOptionsModal('options-modal-slot');
          return;
        }
        if (mode === 'open_world') {
          this.isOpenWorldMode = true;
          this.engine.audio.play2D('ui-confirm', 0.85);
          this.renderPilotSelectScreen();
          return;
        }
        this.isOpenWorldMode = false;
        this.playMode = mode as RacePlayMode;
        this.engine.audio.play2D('ui-confirm', 0.8);
        this.renderPilotSelectScreen();
      });
    });
  }

  /** ==================== SCREEN 3: DEDICATED PILOT SELECT ==================== */
  public renderPilotSelectScreen(): void {
    this.screen = 'pilots';
    this.engine.showMenuShowcase(this.selectedRacerId, this.selectedTrackId, true);
    this.engine.audio.playMusic('menu');
    const prof = RACERS.find((r) => r.id === this.selectedRacerId) ?? RACERS[0];

    const modeTitle = this.isOpenWorldMode
      ? 'Mundo Aberto'
      : this.playMode === 'grand_prix'
      ? 'Grand Prix · Copa AGI'
      : this.playMode === 'time_trial'
      ? 'Contra o Relógio'
      : 'Corrida Rápida';

    const breadcrumbHtml = this.isOpenWorldMode
      ? `
          <span class="step-item active">Mundo Aberto</span>
          <span style="opacity:0.45;">›</span>
          <span class="step-item active">Escolher Piloto</span>
        `
      : `
          <span class="step-item active">${modeTitle}</span>
          <span style="opacity:0.45;">›</span>
          <span class="step-item active">1. Piloto</span>
          <span style="opacity:0.45;">›</span>
          <span class="step-item">2. Circuito</span>
        `;

    const footerRightHtml = this.isOpenWorldMode
      ? `
          <div class="pilot-footer-actions">
            <div class="segmented-cc compact" id="ow-cc-segmented">
              ${([50, 100, 150] as DifficultyCC[])
                .map(
                  (cc) => `
                <label class="${cc === this.selectedCC ? 'active' : ''}" data-cc="${cc}">
                  <input type="radio" name="ow-cc" value="${cc}" ${cc === this.selectedCC ? 'checked' : ''} />
                  ${cc}cc
                </label>
              `
                )
                .join('')}
            </div>
            <button class="primary-cta-btn world-cta" id="btn-launch-openworld">🌍 Entrar no Mundo Aberto →</button>
          </div>
        `
      : `<button class="primary-cta-btn" id="btn-to-tracks">Escolher Circuito →</button>`;

    this.container.innerHTML = `
      <div class="select-screen">
        <div class="hub-topbar pointer-auto">
          <div class="step-nav">
            <button class="hub-nav-back" id="pilots-back">← Voltar</button>
            <h1 class="screen-heading">Escolha seu Piloto</h1>
          </div>
          <div class="step-progress">${breadcrumbHtml}</div>
        </div>

        <div class="pilot-panel pointer-auto">
          <div class="racer-grid" id="racer-grid">
            ${RACERS.map(
              (r) => `
              <button class="racer-btn ${r.id === this.selectedRacerId ? 'selected' : ''}" data-racer="${r.id}">
                <div class="racer-swatch" style="background:${r.color};">${r.name.slice(0, 2).toUpperCase()}</div>
                <div class="racer-btn-info">
                  <div class="racer-btn-name">${r.name}</div>
                  <div class="racer-btn-org">${r.org}</div>
                </div>
              </button>
            `
            ).join('')}
          </div>
        </div>

        <div class="pilot-stage">
          <div class="spotlight-card" id="spotlight-card">
            ${this.renderSpotlightInner(prof)}
          </div>
        </div>

        <div class="select-footer pointer-auto">
          <div style="font-weight:800;color:rgba(255,255,255,0.88);text-shadow:0 2px 6px rgba(12,20,38,0.8);">
            Clique em um piloto para ver o kart e os atributos
          </div>
          ${footerRightHtml}
        </div>
      </div>
    `;

    document.getElementById('pilots-back')?.addEventListener('click', () => {
      this.engine.audio.play2D('ui-cancel', 0.7);
      this.renderHubScreen();
    });

    this.container.querySelectorAll<HTMLButtonElement>('[data-racer]').forEach((btn) => {
      btn.addEventListener('mouseenter', () => this.engine.audio.play2D('ui-focus', 0.35));
      btn.addEventListener('click', async () => {
        await this.engine.audio.unlock();
        const id = btn.dataset.racer!;
        this.selectedRacerId = id;
        this.engine.audio.play2D('ui-select', 0.75);
        this.engine.updateShowcaseRacer(id);

        this.container.querySelectorAll('[data-racer]').forEach((b) => b.classList.remove('selected'));
        btn.classList.add('selected');
        const nextProf = RACERS.find((r) => r.id === id) ?? RACERS[0];
        const spot = document.getElementById('spotlight-card');
        if (spot) {
          spot.classList.remove('spotlight-pop');
          void spot.offsetWidth;
          spot.innerHTML = this.renderSpotlightInner(nextProf);
          spot.classList.add('spotlight-pop');
        }
      });
    });

    if (this.isOpenWorldMode) {
      this.container.querySelectorAll<HTMLLabelElement>('#ow-cc-segmented [data-cc]').forEach((lbl) => {
        lbl.addEventListener('click', () => {
          this.selectedCC = Number(lbl.dataset.cc) as DifficultyCC;
          this.engine.audio.play2D('ui-select', 0.65);
          this.container.querySelectorAll('#ow-cc-segmented [data-cc]').forEach((l) => l.classList.remove('active'));
          lbl.classList.add('active');
        });
      });

      document.getElementById('btn-launch-openworld')?.addEventListener('click', async () => {
        await this.engine.audio.unlock();
        this.engine.audio.play2D('ui-confirm', 0.9);
        this.launchOpenWorld();
      });
    } else {
      document.getElementById('btn-to-tracks')?.addEventListener('click', () => {
        this.engine.audio.play2D('ui-confirm', 0.8);
        if (this.playMode === 'grand_prix') {
          this.selectedTrackId = 'sunway';
        }
        this.renderTrackSelectScreen();
      });
    }
  }

  private renderSpotlightInner(prof: (typeof RACERS)[number]): string {
    const statRow = (label: string, val: number) => `
      <div class="stat-row">
        <div class="stat-label"><span>${label}</span><span>${val}/10</span></div>
        <div class="stat-bar"><div class="stat-fill" style="width:${val * 10}%;"></div></div>
      </div>
    `;
    return `
      <div class="spotlight-top">
        <div class="spotlight-name">${prof.name}</div>
        <div class="spotlight-kart">${prof.kartName}</div>
      </div>
      <div class="spotlight-role">${prof.org} · ${prof.title}</div>
      <div class="spotlight-quote">${prof.quote}</div>
      <div class="stats-grid">
        ${statRow('Velocidade', prof.stats.speed)}
        ${statRow('Aceleração', prof.stats.accel)}
        ${statRow('Curva', prof.stats.handling)}
        ${statRow('Turbo', prof.stats.drift)}
      </div>
    `;
  }

  /** ==================== SCREEN 4: CIRCUIT & CLASS SELECT OVER LIVE 3D FLYOVER ==================== */
  public renderTrackSelectScreen(): void {
    this.screen = 'tracks';
    this.engine.startTrackFlyover(this.selectedTrackId);
    this.engine.audio.playMusic('menu');

    const prof = RACERS.find((r) => r.id === this.selectedRacerId) ?? RACERS[0];
    const isCup = this.playMode === 'grand_prix';

    this.container.innerHTML = `
      <div class="tracks-screen">
        <div class="hub-topbar pointer-auto">
          <div class="step-nav">
            <button class="hub-nav-back" id="tracks-back">← Pilotos</button>
            <h1 class="screen-heading">${isCup ? 'Copa AGI · 2 Circuitos' : 'Escolha o Circuito'}</h1>
          </div>
          <div class="step-progress">
            <span class="step-item">${prof.name} (${prof.kartName})</span>
            <span style="opacity:0.45;">›</span>
            <span class="step-item active">2. Circuito</span>
          </div>
        </div>

        <div class="tracks-bottom-dock pointer-auto">
          <div class="tracks-cards-row">
            ${(['sunway', 'spaceport'] as TrackId[])
              .map((tid, idx) => {
                const t = TRACKS[tid];
                const rec = getSavedRecord(tid);
                const selected = tid === this.selectedTrackId;
                return `
                <button class="circuit-card ${selected ? 'selected' : ''}" data-track="${tid}" style="background:${t.previewGradient};">
                  <div class="circuit-card-head">
                    <h3>${isCup ? `Etapa ${idx + 1}: ` : ''}${t.name}</h3>
                    <span class="circuit-record">${rec ? `Recorde ${formatTime(rec)}` : '3 Voltas'}</span>
                  </div>
                  <p>${t.description}</p>
                  <div class="circuit-zones-line">${t.zones.join(' · ')}</div>
                </button>
              `;
              })
              .join('')}
          </div>

          <div class="launch-controls-box">
            <div style="font-family:var(--font-display);font-weight:700;font-size:1rem;color:#ffd43b;">Cilindrada</div>
            <div class="segmented-cc" id="cc-segmented">
              ${([50, 100, 150] as DifficultyCC[])
                .map(
                  (cc) => `
                <label class="${cc === this.selectedCC ? 'active' : ''}" data-cc="${cc}">
                  <input type="radio" name="cc" value="${cc}" ${cc === this.selectedCC ? 'checked' : ''} />
                  ${cc}cc
                </label>
              `
                )
                .join('')}
            </div>

            <button class="primary-cta-btn" id="btn-launch-race">
              ${isCup ? '🏆 Iniciar Copa AGI' : this.playMode === 'time_trial' ? '⏱️ Iniciar Tomada' : '🏁 Largar Agora!'}
            </button>
          </div>
        </div>
      </div>
    `;

    document.getElementById('tracks-back')?.addEventListener('click', () => {
      this.engine.audio.play2D('ui-cancel', 0.7);
      this.renderPilotSelectScreen();
    });

    this.container.querySelectorAll<HTMLButtonElement>('[data-track]').forEach((card) => {
      card.addEventListener('click', () => {
        const tid = card.dataset.track as TrackId;
        if (tid === this.selectedTrackId) return;
        this.selectedTrackId = tid;
        this.engine.audio.play2D('ui-tab', 0.78);
        this.engine.startTrackFlyover(tid);
        this.container.querySelectorAll('[data-track]').forEach((c) => c.classList.remove('selected'));
        card.classList.add('selected');
      });
    });

    this.container.querySelectorAll<HTMLLabelElement>('[data-cc]').forEach((lbl) => {
      lbl.addEventListener('click', () => {
        this.selectedCC = Number(lbl.dataset.cc) as DifficultyCC;
        this.engine.audio.play2D('ui-select', 0.65);
        this.container.querySelectorAll('[data-cc]').forEach((l) => l.classList.remove('active'));
        lbl.classList.add('active');
      });
    });

    document.getElementById('btn-launch-race')?.addEventListener('click', async () => {
      await this.engine.audio.unlock();
      this.engine.audio.play2D('ui-confirm', 0.9);
      if (this.playMode === 'grand_prix') {
        this.cupRaceIndex = 0;
        this.cupPoints.clear();
        RACERS.forEach((r) => this.cupPoints.set(r.id, 0));
        this.selectedTrackId = CUP_ORDER[0];
      }
      this.launchCurrentRace();
    });
  }

  private launchCurrentRace(): void {
    this.cleanupOpenWorldListeners();
    this.screen = 'racing';
    this.lastMode = '';
    this.lastRaceBannerHtml = '';
    const trackName = TRACKS[this.selectedTrackId].name.toUpperCase();
    this.playWipeTransition(`🏁 ${trackName}`, () => {
      this.mountRaceHUD();
      this.engine.startRace(this.selectedRacerId, this.selectedTrackId, this.selectedCC, this.playMode);
    });
  }

  private launchOpenWorld(): void {
    this.cleanupTitleListener();
    this.cleanupOpenWorldListeners();
    this.screen = 'openworld';
    this.owLastMode = '';
    this.owLastBannerHtml = '';
    this.owLastToastText = '';
    this.owLastHUD = null;
    this.playWipeTransition('AGI WORLD', () => {
      this.renderOpenWorldHUD();
      this.engine.startOpenWorld(this.selectedRacerId, this.selectedCC);
    });
  }

  /** ==================== OPTIONS & CONTROLS MODAL ==================== */
  private openOptionsModal(slotId: string, onClose?: () => void): void {
    const slot = document.getElementById(slotId);
    if (!slot) return;

    const musicPct = Math.round(this.engine.audio.musicVolume * 100);
    const sfxPct = Math.round(this.engine.audio.sfxVolume * 100);

    slot.innerHTML = `
      <div class="modal-backdrop" id="options-backdrop">
        <div class="modal-card">
          <h2>Opções e Controles</h2>
          <div class="options-grid">
            <div class="option-row">
              <div>
                <div class="option-label">Música</div>
                <div class="option-sub">Trilha sonora nos menus, pistas e mundo aberto</div>
              </div>
              <button class="toggle-switch ${this.engine.audio.musicEnabled ? 'on' : ''}" id="opt-music">
                ${this.engine.audio.musicEnabled ? 'Ligada' : 'Desligada'}
              </button>
            </div>

            <div class="option-row">
              <div>
                <div class="option-label">Volume da Música</div>
                <div class="option-sub">Ajuste a intensidade da trilha musical</div>
              </div>
              <div class="slider-control">
                <input type="range" min="0" max="100" value="${musicPct}" class="range-slider" id="opt-music-vol" />
                <span class="slider-val-label" id="opt-music-vol-val">${musicPct}%</span>
              </div>
            </div>

            <div class="option-row">
              <div>
                <div class="option-label">Volume dos Efeitos</div>
                <div class="option-sub">Motores, drift, turbos, fragmentos e impactos</div>
              </div>
              <div class="slider-control">
                <input type="range" min="0" max="100" value="${sfxPct}" class="range-slider" id="opt-sfx-vol" />
                <span class="slider-val-label" id="opt-sfx-vol-val">${sfxPct}%</span>
              </div>
            </div>

            <div class="option-row">
              <div>
                <div class="option-label">Áudio Espacial (Fones)</div>
                <div class="option-sub">Direção 3D envolvente para motores rivais e itens</div>
              </div>
              <button class="toggle-switch ${this.engine.audio.binaural3D ? 'on' : ''}" id="opt-spatial">
                ${this.engine.audio.binaural3D ? 'Ativado' : 'Estéreo'}
              </button>
            </div>
          </div>

          <div class="controls-legend">
            <div><span class="kbd-inline">WASD</span> / <span class="kbd-inline">Setas</span> Dirigir</div>
            <div><span class="kbd-inline">Espaço</span> Pular, Drift e Salto</div>
            <div><span class="kbd-inline">F</span> / <span class="kbd-inline">Ctrl</span> Combo Turbo no Drift</div>
            <div><span class="kbd-inline">E</span> / <span class="kbd-inline">Enter</span> Usar Item</div>
            <div><span class="kbd-inline">M</span> Mapa e Teleporte</div>
            <div><span class="kbd-inline">C</span> Olhar para Trás</div>
            <div><span class="kbd-inline">R</span> Resgate na Estrada</div>
            <div><span class="kbd-inline">Esc</span> Pausa</div>
          </div>

          <div class="modal-actions">
            <button class="action-btn" id="opt-close">Fechar</button>
          </div>
        </div>
      </div>
    `;

    document.getElementById('opt-music')?.addEventListener('click', (e) => {
      const next = !this.engine.audio.musicEnabled;
      this.engine.audio.setMusicEnabled(next);
      this.engine.audio.play2D('ui-select', 0.65);
      const b = e.currentTarget as HTMLButtonElement;
      b.classList.toggle('on', next);
      b.textContent = next ? 'Ligada' : 'Desligada';
    });

    document.getElementById('opt-music-vol')?.addEventListener('input', (e) => {
      const raw = Number((e.currentTarget as HTMLInputElement).value);
      this.engine.audio.setMusicVolume(raw / 100);
      const lbl = document.getElementById('opt-music-vol-val');
      if (lbl) lbl.textContent = `${raw}%`;
    });

    document.getElementById('opt-sfx-vol')?.addEventListener('input', (e) => {
      const raw = Number((e.currentTarget as HTMLInputElement).value);
      this.engine.audio.setSfxVolume(raw / 100);
      const lbl = document.getElementById('opt-sfx-vol-val');
      if (lbl) lbl.textContent = `${raw}%`;
    });

    document.getElementById('opt-spatial')?.addEventListener('click', (e) => {
      const next = !this.engine.audio.binaural3D;
      this.engine.audio.setBinaural(next);
      this.engine.audio.play2D('ui-select', 0.65);
      const b = e.currentTarget as HTMLButtonElement;
      b.classList.toggle('on', next);
      b.textContent = next ? 'Ativado' : 'Estéreo';
    });

    const close = () => {
      this.engine.audio.play2D('ui-cancel', 0.65);
      slot.innerHTML = '';
      onClose?.();
    };
    document.getElementById('opt-close')?.addEventListener('click', close);
    document.getElementById('options-backdrop')?.addEventListener('click', (e) => {
      if (e.target === e.currentTarget) close();
    });
  }

  /** ==================== OPEN WORLD FREE-ROAM HUD ==================== */
  private renderOpenWorldHUD(): void {
    this.hudRoot = null;
    this.minimapCanvas = null;

    this.container.innerHTML = `
      <div class="ow-hud" id="ow-hud">
        <div class="ow-top-left">
          <div class="ow-progress-row">
            <div class="ow-stat-pill shard-pill">
              <span class="ow-stat-icon">★</span>
              <span id="ow-shards">0/30</span>
              <small>Fragmentos</small>
            </div>
            <div class="ow-stat-pill challenge-pill">
              <span class="ow-stat-icon">⚡</span>
              <span id="ow-challenges">0/6</span>
              <small>Desafios</small>
            </div>
          </div>

          <div class="ow-challenge-card" id="ow-challenge-card">
            <div class="ow-challenge-head">
              <div class="ow-challenge-title-wrap">
                <div class="ow-p-badge">P</div>
                <div class="ow-challenge-title" id="ow-ch-title">Desafio Ativo</div>
              </div>
              <div class="ow-challenge-timer" id="ow-ch-timer">30.0s</div>
            </div>
            <div class="ow-challenge-foot">
              <span class="ow-challenge-progress-text" id="ow-ch-progress">0/0</span>
              <div class="ow-challenge-bar-bg">
                <div class="ow-challenge-bar-fill" id="ow-ch-bar"></div>
              </div>
            </div>
          </div>
        </div>

        <div class="ow-top-center">
          <div class="ow-biome-pill" id="ow-biome-pill">
            <span class="ow-biome-dot" id="ow-biome-dot"></span>
            <span class="ow-biome-name" id="ow-biome-name">Praça da Singularidade</span>
          </div>
          <div class="ow-biome-toast" id="ow-biome-toast">
            <div class="ow-biome-toast-kicker">REGIÃO</div>
            <div class="ow-biome-toast-title" id="ow-biome-toast-title"></div>
            <div class="ow-biome-toast-sub" id="ow-biome-toast-sub"></div>
          </div>
        </div>

        <div class="ow-top-right">
          <div class="ow-action-row">
            <button class="pause-icon-btn ow-map-btn" id="ow-btn-map">🗺️ Mapa (M)</button>
            <button class="pause-icon-btn" id="ow-btn-pause">⏸ Pausa</button>
          </div>
          <div class="ow-radar-box">
            <div class="ow-radar-compass">N</div>
            <canvas id="ow-radar-canvas" width="160" height="160"></canvas>
          </div>
        </div>

        <div class="center-banner" id="ow-center-banner"></div>

        <div class="ow-bottom-left">
          <div class="ow-surface-pill" id="ow-surface-pill">🛣️ Estrada</div>
          <div class="ow-shortcut-bar">
            <span class="kbd-inline">M</span> Mapa · <span class="kbd-inline">Espaço</span> Drift · <span class="kbd-inline">R</span> Resgate
          </div>
        </div>

        <div class="bottom-right-hud">
          <div class="ctr-gauge-wrap" id="ow-ctr-wrap" style="opacity:0.42;">
            <div class="ctr-gauge-header">
              <span id="ow-drift-label">Drift Turbo</span>
              <span id="ow-drift-tier" style="color:#ffd43b;">Espaço + F</span>
            </div>
            <div class="ctr-bar-bg">
              <div class="ctr-sweet-zone"></div>
              <div class="ctr-bar-fill" id="ow-ctr-fill"></div>
            </div>
          </div>
          <div class="speed-badge" id="ow-speed-badge">
            <span class="speed-val" id="ow-speed-val">0</span>
            <span class="speed-unit">KM/H</span>
          </div>
        </div>
      </div>
      <div id="ow-map-slot"></div>
      <div id="ow-modal-slot"></div>
    `;

    this.owHudRoot = document.getElementById('ow-hud');
    this.owRadarCanvas = document.getElementById('ow-radar-canvas') as HTMLCanvasElement | null;

    document.getElementById('ow-btn-map')?.addEventListener('click', () => {
      this.toggleWorldMap();
    });
    document.getElementById('ow-btn-pause')?.addEventListener('click', () => {
      if (this.owMapOpen) this.closeWorldMap(false);
      this.engine.togglePause();
    });

    this.owKeyHandler = (e: KeyboardEvent) => {
      if (this.screen !== 'openworld') return;
      if (e.code === 'KeyM') {
        e.preventDefault();
        e.stopImmediatePropagation();
        this.toggleWorldMap();
      } else if (e.code === 'Escape' && this.owMapOpen) {
        e.preventDefault();
        e.stopImmediatePropagation();
        this.closeWorldMap(true);
      }
    };
    window.addEventListener('keydown', this.owKeyHandler, true);
  }

  private updateOpenWorldHUD(hud: OpenWorldHUDState): void {
    if (this.screen !== 'openworld' || !this.owHudRoot) return;
    this.owLastHUD = hud;

    // 1. Exploration Progress Pills
    const shardsEl = document.getElementById('ow-shards');
    const challengesEl = document.getElementById('ow-challenges');
    if (shardsEl) shardsEl.textContent = `${hud.shardsCollected}/${hud.shardsTotal}`;
    if (challengesEl) challengesEl.textContent = `${hud.challengesCompleted}/${hud.challengesTotal}`;

    // 2. Active P-Switch Challenge Banner
    const chCard = document.getElementById('ow-challenge-card');
    if (chCard) {
      if (hud.activeChallenge) {
        const ch = hud.activeChallenge;
        chCard.classList.add('active');
        const titleEl = document.getElementById('ow-ch-title');
        const timerEl = document.getElementById('ow-ch-timer');
        const progEl = document.getElementById('ow-ch-progress');
        const barEl = document.getElementById('ow-ch-bar');
        if (titleEl) titleEl.textContent = ch.title;
        if (timerEl) {
          timerEl.textContent = `${Math.max(0, ch.timeLeft).toFixed(1)}s`;
          timerEl.classList.toggle('urgent', ch.timeLeft < 6);
        }
        if (progEl) progEl.textContent = `${ch.progress}/${ch.total}`;
        if (barEl) {
          const pct = ch.total > 0 ? Math.min(100, Math.round((ch.progress / ch.total) * 100)) : 0;
          barEl.style.width = `${pct}%`;
        }
      } else {
        chCard.classList.remove('active');
      }
    }

    // 3. Current Biome Badge + Cinematic Entry Toast (mutually exclusive with non-duplicate center banners so they never stack!)
    const bDot = document.getElementById('ow-biome-dot');
    const bName = document.getElementById('ow-biome-name');
    if (bDot) {
      bDot.style.background = hud.biomeColor;
      bDot.style.boxShadow = `0 0 12px ${hud.biomeColor}`;
    }
    if (bName) bName.textContent = hud.biomeName;

    const normalizedBanner = hud.bannerText.trim().toLowerCase();
    const normalizedToast = hud.biomeToast.trim().toLowerCase();
    const isDuplicateBiomeBanner =
      Boolean(normalizedToast) &&
      Boolean(normalizedBanner) &&
      normalizedBanner.includes(normalizedToast);
    const showEventBanner = Boolean(hud.bannerText) && !isDuplicateBiomeBanner;
    const showBiomeToast = Boolean(hud.biomeToast) && !showEventBanner;

    const toastEl = document.getElementById('ow-biome-toast');
    if (toastEl) {
      if (showBiomeToast) {
        if (hud.biomeToast !== this.owLastToastText) {
          this.owLastToastText = hud.biomeToast;
          toastEl.style.borderTopColor = hud.biomeColor;
          const tTitle = document.getElementById('ow-biome-toast-title');
          const tSub = document.getElementById('ow-biome-toast-sub');
          if (tTitle) tTitle.textContent = hud.biomeToast;
          if (tSub) tSub.textContent = hud.biomeSubtitle;
        }
        toastEl.classList.add('visible');
      } else {
        toastEl.classList.remove('visible');
        if (!hud.biomeToast) this.owLastToastText = '';
      }
    }

    // 4. Center Event Banner + Stunt Trick Prompt
    const centerEl = document.getElementById('ow-center-banner');
    if (centerEl) {
      let html = '';
      if (showEventBanner) html += `<div class="event-banner">${hud.bannerText}</div>`;
      if (hud.trickArmed) html += `<div><span class="trick-pill">Aperte Espaço para Salto Turbo!</span></div>`;
      if (html !== this.owLastBannerHtml) {
        this.owLastBannerHtml = html;
        centerEl.innerHTML = html;
      }
    }

    // 5. Road / Off-Road Surface Indicator
    const surfaceEl = document.getElementById('ow-surface-pill');
    if (surfaceEl) {
      surfaceEl.classList.toggle('off-road', !hud.onRoad);
      surfaceEl.textContent = hud.onRoad ? '🛣️ Estrada' : '🏜️ Fora de Estrada';
    }

    // 6. Speedometer + Drift / Turbo Gauge
    const spdVal = document.getElementById('ow-speed-val');
    const spdBadge = document.getElementById('ow-speed-badge');
    if (spdVal) spdVal.textContent = String(hud.speedKmh);
    if (spdBadge) spdBadge.classList.toggle('boosting', hud.isBoosting);

    const ctrWrap = document.getElementById('ow-ctr-wrap');
    const ctrFill = document.getElementById('ow-ctr-fill');
    const dLabel = document.getElementById('ow-drift-label');
    const dTier = document.getElementById('ow-drift-tier');
    if (ctrWrap && ctrFill && dLabel && dTier) {
      ctrWrap.style.opacity = hud.isDrifting || hud.isBoosting ? '1' : '0.42';
      ctrFill.style.width = `${Math.round(hud.ctrBoostGauge * 100)}%`;
      if (hud.isDrifting) {
        const tierNames = ['Carregando...', 'Mini-Turbo', 'Super-Turbo', 'Ultra Turbo!'];
        dLabel.textContent = tierNames[hud.driftTier];
        dTier.textContent = hud.ctrBoostGauge >= 0.68 ? 'Aperte F!' : `Combo ×${hud.ctrCombo}`;
      } else if (hud.isBoosting) {
        dLabel.textContent = 'Turbo Ativo!';
        dTier.textContent = 'Velocidade Máxima';
        ctrFill.style.width = '100%';
      } else {
        dLabel.textContent = 'Drift Turbo';
        dTier.textContent = 'Espaço + F';
      }
    }

    // 7. Live Mini-Radar Canvas & Full World Map Canvas (when open)
    this.drawOpenWorldRadar(hud);
    if (this.owMapOpen) {
      this.updateFullWorldMapCounters(hud);
      this.drawFullWorldMap(hud);
    }

    // 8. Pause State Modal Handling
    if (hud.mode !== this.owLastMode) {
      this.owLastMode = hud.mode;
      const modalSlot = document.getElementById('ow-modal-slot');
      if (!modalSlot) return;

      if (hud.mode === 'paused') {
        if (this.owMapOpen) this.closeWorldMap(false);
        this.renderOpenWorldPauseModal(modalSlot, hud);
      } else {
        modalSlot.innerHTML = '';
      }
    }
  }

  private renderOpenWorldPauseModal(modalSlot: HTMLElement, hud: OpenWorldHUDState): void {
    const prof = RACERS.find((r) => r.id === this.selectedRacerId) ?? RACERS[0];
    modalSlot.innerHTML = `
      <div class="modal-backdrop">
        <div class="modal-card" style="width:min(470px,92vw);text-align:center;">
          <h2>Mundo Aberto Pausado</h2>
          <div style="color:#cbd5e1;font-weight:800;">
            ${hud.biomeName} · ${prof.name} (${this.selectedCC}cc)
          </div>
          <div class="modal-actions" style="flex-direction:column;align-items:stretch;">
            <button class="action-btn" id="ow-pause-resume">▶ Continuar</button>
            <button class="action-btn secondary" id="ow-pause-map">🗺️ Mapa e Teleporte</button>
            <button class="action-btn secondary" id="ow-pause-pilot">🏎️ Trocar Piloto</button>
            <button class="action-btn secondary" id="ow-pause-options">⚙️ Opções</button>
            <button class="action-btn secondary" id="ow-pause-menu">🏠 Menu Principal</button>
          </div>
        </div>
      </div>
    `;

    document.getElementById('ow-pause-resume')?.addEventListener('click', () => {
      this.engine.togglePause();
    });

    document.getElementById('ow-pause-map')?.addEventListener('click', () => {
      this.engine.togglePause();
      this.openWorldMap();
    });

    document.getElementById('ow-pause-pilot')?.addEventListener('click', () => {
      this.engine.audio.play2D('ui-select', 0.7);
      this.openInlinePilotSwitcher(modalSlot, hud);
    });

    document.getElementById('ow-pause-options')?.addEventListener('click', () => {
      this.engine.audio.play2D('ui-select', 0.7);
      this.openOptionsModal('ow-modal-slot', () => {
        this.owLastMode = '';
        if (this.owLastHUD) this.updateOpenWorldHUD(this.owLastHUD);
      });
    });

    document.getElementById('ow-pause-menu')?.addEventListener('click', () => {
      this.engine.audio.play2D('ui-cancel', 0.7);
      this.playWipeTransition('AGI RACE', () => this.renderHubScreen());
    });
  }

  private openInlinePilotSwitcher(modalSlot: HTMLElement, hud: OpenWorldHUDState): void {
    modalSlot.innerHTML = `
      <div class="modal-backdrop" id="ow-pilot-backdrop">
        <div class="modal-card" style="width:min(560px,94vw);">
          <h2>Trocar Piloto</h2>
          <div style="color:#cbd5e1;font-weight:700;font-size:0.9rem;margin-top:-6px;">
            Escolha qualquer piloto para continuar explorando em ${hud.biomeName}
          </div>
          <div class="racer-grid" style="max-height:46vh;">
            ${RACERS.map(
              (r) => `
              <button class="racer-btn ${r.id === this.selectedRacerId ? 'selected' : ''}" data-ow-racer="${r.id}">
                <div class="racer-swatch" style="background:${r.color};">${r.name.slice(0, 2).toUpperCase()}</div>
                <div class="racer-btn-info">
                  <div class="racer-btn-name">${r.name}</div>
                  <div class="racer-btn-org">${r.kartName} · ${r.org}</div>
                </div>
              </button>
            `
            ).join('')}
          </div>
          <div class="modal-actions">
            <button class="action-btn secondary" id="ow-pilot-back">← Voltar</button>
          </div>
        </div>
      </div>
    `;

    modalSlot.querySelectorAll<HTMLButtonElement>('[data-ow-racer]').forEach((btn) => {
      btn.addEventListener('mouseenter', () => this.engine.audio.play2D('ui-focus', 0.35));
      btn.addEventListener('click', () => {
        const id = btn.dataset.owRacer!;
        this.selectedRacerId = id;
        this.engine.audio.play2D('ui-confirm', 0.85);
        this.engine.switchOpenWorldRacer(id);
        this.engine.togglePause();
      });
    });

    const backToPause = () => {
      this.engine.audio.play2D('ui-cancel', 0.65);
      this.renderOpenWorldPauseModal(modalSlot, hud);
    };
    document.getElementById('ow-pilot-back')?.addEventListener('click', backToPause);
    document.getElementById('ow-pilot-backdrop')?.addEventListener('click', (e) => {
      if (e.target === e.currentTarget) backToPause();
    });
  }

  /** ==================== LIVE OPEN-WORLD MINI-RADAR ==================== */
  private drawOpenWorldRadar(hud: OpenWorldHUDState): void {
    const canvas = this.owRadarCanvas;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const W = canvas.width;
    const H = canvas.height;
    const cx = W * 0.5;
    const cy = H * 0.5;
    const rad = W * 0.5;
    const viewRange = 250; // meters from center to edge
    const scale = rad / viewRange;

    const toRadar = (wx: number, wz: number) => ({
      x: cx + (wx - hud.playerX) * scale,
      y: cy + (wz - hud.playerZ) * scale,
    });

    ctx.clearRect(0, 0, W, H);
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, rad - 1, 0, Math.PI * 2);
    ctx.clip();

    // Ocean / island surface backdrop
    ctx.fillStyle = '#072b47';
    ctx.fillRect(0, 0, W, H);

    // Island landmass disk centered at world (0,0)
    const origin = toRadar(0, 0);
    ctx.beginPath();
    ctx.arc(origin.x, origin.y, 685 * scale, 0, Math.PI * 2);
    ctx.fillStyle = '#153447';
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = 'rgba(253, 224, 71, 0.35)';
    ctx.stroke();

    // Soft biome territory tints
    for (const b of hud.biomes) {
      const bp = toRadar(b.x, b.z);
      const bRad = (b.id === 'singularity' ? 185 : 255) * scale;
      const g = ctx.createRadialGradient(bp.x, bp.y, 4, bp.x, bp.y, bRad);
      g.addColorStop(0, `${b.color}44`);
      g.addColorStop(1, `${b.color}00`);
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(bp.x, bp.y, bRad, 0, Math.PI * 2);
      ctx.fill();
    }

    // Subtle radar range ring
    ctx.beginPath();
    ctx.arc(cx, cy, rad * 0.55, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.10)';
    ctx.lineWidth = 1;
    ctx.stroke();

    // Nearby interconnected roads
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    for (const road of hud.roadPolylines) {
      if (road.points.length < 2) continue;
      ctx.beginPath();
      road.points.forEach((pt, idx) => {
        const p = toRadar(pt.x, pt.z);
        if (idx === 0) ctx.moveTo(p.x, p.y);
        else ctx.lineTo(p.x, p.y);
      });
      if (road.closed) ctx.closePath();

      ctx.lineWidth = 8.5;
      ctx.strokeStyle = 'rgba(12, 20, 38, 0.82)';
      ctx.stroke();

      ctx.lineWidth = 5;
      ctx.strokeStyle = '#64748b';
      ctx.stroke();

      ctx.lineWidth = 1.1;
      ctx.strokeStyle = 'rgba(255, 212, 59, 0.65)';
      ctx.stroke();
    }

    // Nearby uncollected AGI Shards
    for (const s of hud.shards) {
      if (s.collected) continue;
      const p = toRadar(s.x, s.z);
      if (p.x < -10 || p.x > W + 10 || p.y < -10 || p.y > H + 10) continue;
      drawStarShape(ctx, p.x, p.y, 4.6, 2.0);
      ctx.fillStyle = '#ffd43b';
      ctx.fill();
      ctx.lineWidth = 1;
      ctx.strokeStyle = '#0c1426';
      ctx.stroke();
    }

    // Nearby P-Switch Challenge Gates
    for (const ch of hud.challenges) {
      const p = toRadar(ch.x, ch.z);
      if (p.x < -12 || p.x > W + 12 || p.y < -12 || p.y > H + 12) continue;
      ctx.beginPath();
      ctx.arc(p.x, p.y, 6.2, 0, Math.PI * 2);
      ctx.fillStyle = ch.completed ? '#10b981' : '#2563eb';
      ctx.fill();
      ctx.lineWidth = 1.6;
      ctx.strokeStyle = '#ffffff';
      ctx.stroke();

      ctx.fillStyle = '#ffffff';
      ctx.font = '700 8px Fredoka, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(ch.completed ? '✓' : 'P', p.x, p.y + 0.5);
    }

    // Roaming AI Rivals
    for (const r of hud.rivals) {
      const p = toRadar(r.x, r.z);
      if (p.x < -8 || p.x > W + 8 || p.y < -8 || p.y > H + 8) continue;
      ctx.beginPath();
      ctx.arc(p.x, p.y, 3.8, 0, Math.PI * 2);
      ctx.fillStyle = r.color;
      ctx.fill();
      ctx.lineWidth = 1.4;
      ctx.strokeStyle = '#ffffff';
      ctx.stroke();
    }

    // Player directional chevron at center
    drawPlayerArrow(ctx, cx, cy, hud.playerHeading, 0.82);

    ctx.restore();
  }

  /** ==================== INTERACTIVE FULL-SCREEN WORLD MAP (M) + FAST TRAVEL ==================== */
  private toggleWorldMap(): void {
    if (this.owMapOpen) {
      this.closeWorldMap(true);
    } else {
      if (this.owLastHUD?.mode === 'paused') {
        this.engine.togglePause();
      }
      this.openWorldMap();
    }
  }

  private openWorldMap(): void {
    const slot = document.getElementById('ow-map-slot');
    const hud = this.owLastHUD;
    if (!slot || !hud) return;

    this.owMapOpen = true;
    this.owMapHoverBiome = null;
    this.engine.audio.play2D('ui-select', 0.72);

    slot.innerHTML = `
      <div class="ow-map-backdrop" id="ow-map-backdrop">
        <div class="ow-map-shell">
          <div class="ow-map-header">
            <div class="ow-map-title-group">
              <h2>🗺️ Mapa do Mundo AGI</h2>
              <div class="ow-map-meta-chips">
                <span class="ow-map-chip" id="ow-map-shards">★ ${hud.shardsCollected}/${hud.shardsTotal} Fragmentos</span>
                <span class="ow-map-chip" id="ow-map-challenges">⚡ ${hud.challengesCompleted}/${hud.challengesTotal} Desafios</span>
              </div>
            </div>

            <div class="ow-map-legend">
              <span class="ow-legend-item"><span class="ow-legend-dot" style="background:#94a3b8;"></span>Estradas</span>
              <span class="ow-legend-item"><span class="ow-legend-dot" style="background:#ffd43b;"></span>Fragmentos</span>
              <span class="ow-legend-item"><span class="ow-legend-dot" style="background:#2563eb;border:1.5px solid #fff;"></span>Desafios P</span>
              <span class="ow-legend-item"><span class="ow-legend-dot" style="background:#fb7185;"></span>Pilotos</span>
              <button class="hub-nav-back" id="ow-map-close">✕ Fechar (M)</button>
            </div>
          </div>

          <div class="ow-map-body">
            <div class="ow-map-canvas-wrap">
              <canvas id="ow-fullmap-canvas" width="760" height="760"></canvas>
              <div class="ow-map-canvas-hint">Clique em um bioma no mapa ou na lista ao lado para Teleporte Rápido</div>
            </div>

            <div class="ow-map-sidebar">
              <div class="ow-sidebar-head">
                <div class="ow-sidebar-title">⚡ Teleporte Rápido</div>
                <div class="ow-sidebar-sub">Viaje instantaneamente para qualquer um dos 6 biomas</div>
              </div>
              <div class="ow-biome-list" id="ow-biome-list">
                ${hud.biomes
                  .map(
                    (b) => `
                  <button class="ow-biome-card" data-ft-biome="${b.id}" style="border-left-color:${b.color};">
                    <div class="ow-biome-card-top">
                      <div class="ow-biome-card-name">
                        <span class="ow-biome-dot" style="background:${b.color};width:10px;height:10px;"></span>
                        <span>${b.name}</span>
                      </div>
                      <div class="ow-biome-card-badges">
                        ${b.id === hud.biomeId ? '<span class="ow-biome-here-tag">Aqui</span>' : ''}
                        <span class="ow-biome-tp-pill">⚡ Ir</span>
                      </div>
                    </div>
                    <div class="ow-biome-card-sub">${b.subtitle}</div>
                  </button>
                `
                  )
                  .join('')}
              </div>
            </div>
          </div>
        </div>
      </div>
    `;

    this.owMapCanvas = document.getElementById('ow-fullmap-canvas') as HTMLCanvasElement | null;

    document.getElementById('ow-map-close')?.addEventListener('click', () => this.closeWorldMap(true));
    document.getElementById('ow-map-backdrop')?.addEventListener('click', (e) => {
      if (e.target === e.currentTarget) this.closeWorldMap(true);
    });

    slot.querySelectorAll<HTMLButtonElement>('[data-ft-biome]').forEach((card) => {
      const biomeId = card.dataset.ftBiome as OpenWorldBiomeId;
      card.addEventListener('mouseenter', () => {
        this.owMapHoverBiome = biomeId;
        this.engine.audio.play2D('ui-focus', 0.3);
        if (this.owLastHUD) this.drawFullWorldMap(this.owLastHUD);
      });
      card.addEventListener('mouseleave', () => {
        if (this.owMapHoverBiome === biomeId) this.owMapHoverBiome = null;
        if (this.owLastHUD) this.drawFullWorldMap(this.owLastHUD);
      });
      card.addEventListener('click', () => {
        const b = this.owLastHUD?.biomes.find((x) => x.id === biomeId);
        this.triggerFastTravel(biomeId, b?.name ?? 'Mundo Aberto');
      });
    });

    if (this.owMapCanvas) {
      const hitTestBiome = (ev: MouseEvent): OpenWorldBiomeId | null => {
        if (!this.owMapCanvas || !this.owLastHUD) return null;
        const rect = this.owMapCanvas.getBoundingClientRect();
        const normX = (ev.clientX - rect.left) / rect.width;
        const normY = (ev.clientY - rect.top) / rect.height;
        const half = this.owLastHUD.worldHalfSize || 780;
        const padFrac = 0.055;
        const usable = 1 - padFrac * 2;
        const wx = ((normX - padFrac) / usable) * (half * 2) - half;
        const wz = ((normY - padFrac) / usable) * (half * 2) - half;

        let best: OpenWorldBiomeId | null = null;
        let bestDist = Infinity;
        for (const b of this.owLastHUD.biomes) {
          const d = Math.hypot(wx - b.x, wz - b.z);
          const hitRadius = b.id === 'singularity' ? 175 : 225;
          if (d < hitRadius && d < bestDist) {
            bestDist = d;
            best = b.id;
          }
        }
        return best;
      };

      this.owMapCanvas.addEventListener('mousemove', (ev) => {
        const hit = hitTestBiome(ev);
        if (hit !== this.owMapHoverBiome) {
          this.owMapHoverBiome = hit;
          this.owMapCanvas!.style.cursor = hit ? 'pointer' : 'default';
          slot.querySelectorAll<HTMLElement>('[data-ft-biome]').forEach((el) => {
            el.classList.toggle('hovered', el.dataset.ftBiome === hit);
          });
          if (this.owLastHUD) this.drawFullWorldMap(this.owLastHUD);
        }
      });

      this.owMapCanvas.addEventListener('mouseleave', () => {
        this.owMapHoverBiome = null;
        if (this.owMapCanvas) this.owMapCanvas.style.cursor = 'default';
        slot.querySelectorAll<HTMLElement>('[data-ft-biome]').forEach((el) => el.classList.remove('hovered'));
        if (this.owLastHUD) this.drawFullWorldMap(this.owLastHUD);
      });

      this.owMapCanvas.addEventListener('click', (ev) => {
        const hit = hitTestBiome(ev);
        if (!hit || !this.owLastHUD) return;
        const b = this.owLastHUD.biomes.find((x) => x.id === hit);
        this.triggerFastTravel(hit, b?.name ?? 'Mundo Aberto');
      });
    }

    this.drawFullWorldMap(hud);
  }

  private closeWorldMap(playSound: boolean): void {
    this.owMapOpen = false;
    this.owMapCanvas = null;
    this.owMapHoverBiome = null;
    const slot = document.getElementById('ow-map-slot');
    if (slot) slot.innerHTML = '';
    if (playSound) this.engine.audio.play2D('ui-cancel', 0.65);
  }

  private triggerFastTravel(biomeId: OpenWorldBiomeId, biomeName: string): void {
    this.closeWorldMap(false);
    this.engine.audio.play2D('ui-confirm', 0.9);
    this.playWipeTransition(`⚡ ${biomeName.toUpperCase()}`, () => {
      this.engine.fastTravelOpenWorld(biomeId);
    });
  }

  private updateFullWorldMapCounters(hud: OpenWorldHUDState): void {
    const shEl = document.getElementById('ow-map-shards');
    const chEl = document.getElementById('ow-map-challenges');
    if (shEl) shEl.textContent = `★ ${hud.shardsCollected}/${hud.shardsTotal} Fragmentos`;
    if (chEl) chEl.textContent = `⚡ ${hud.challengesCompleted}/${hud.challengesTotal} Desafios`;
  }

  private drawFullWorldMap(hud: OpenWorldHUDState): void {
    const canvas = this.owMapCanvas;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const W = canvas.width;
    const H = canvas.height;
    const half = hud.worldHalfSize || 780;
    const pad = W * 0.055;
    const usable = W - pad * 2;
    const toMap = (wx: number, wz: number) => ({
      x: pad + ((wx + half) / (half * 2)) * usable,
      y: pad + ((wz + half) / (half * 2)) * usable,
    });
    const scale = usable / (half * 2);

    ctx.clearRect(0, 0, W, H);

    // 1. Vibrant Turquoise Surrounding Ocean
    const oceanGrad = ctx.createRadialGradient(W * 0.5, H * 0.5, W * 0.14, W * 0.5, H * 0.5, W * 0.62);
    oceanGrad.addColorStop(0, '#0ea5c6');
    oceanGrad.addColorStop(0.58, '#086788');
    oceanGrad.addColorStop(1, '#042a44');
    ctx.fillStyle = oceanGrad;
    ctx.fillRect(0, 0, W, H);

    // Subtle ocean wave rings & compass grid
    const center = toMap(0, 0);
    ctx.strokeStyle = 'rgba(186, 230, 253, 0.14)';
    ctx.lineWidth = 1.5;
    for (const r of [710, 745, 780]) {
      ctx.beginPath();
      ctx.arc(center.x, center.y, r * scale, 0, Math.PI * 2);
      ctx.stroke();
    }

    ctx.strokeStyle = 'rgba(255, 255, 255, 0.06)';
    ctx.lineWidth = 1;
    for (let i = 1; i <= 5; i++) {
      const gx = (W / 6) * i;
      const gy = (H / 6) * i;
      ctx.beginPath();
      ctx.moveTo(gx, 0);
      ctx.lineTo(gx, H);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, gy);
      ctx.lineTo(W, gy);
      ctx.stroke();
    }

    // 2. Island-Continent Landmass Silhouette (with sandy beach rim)
    ctx.beginPath();
    ctx.arc(center.x, center.y, 688 * scale, 0, Math.PI * 2);
    ctx.fillStyle = '#e7d294'; // golden coastal sand halo
    ctx.fill();

    ctx.beginPath();
    ctx.arc(center.x, center.y, 668 * scale, 0, Math.PI * 2);
    ctx.fillStyle = '#183649';
    ctx.fill();

    // 3. Soft Colored Biome Territory Regions
    ctx.save();
    ctx.beginPath();
    ctx.arc(center.x, center.y, 668 * scale, 0, Math.PI * 2);
    ctx.clip();

    for (const b of hud.biomes) {
      const bp = toMap(b.x, b.z);
      const bRad = (b.id === 'singularity' ? 195 : 275) * scale;
      const isHover = this.owMapHoverBiome === b.id;
      const g = ctx.createRadialGradient(bp.x, bp.y, 12, bp.x, bp.y, bRad);
      g.addColorStop(0, isHover ? `${b.color}78` : `${b.color}48`);
      g.addColorStop(0.68, isHover ? `${b.color}36` : `${b.color}1e`);
      g.addColorStop(1, `${b.color}00`);
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(bp.x, bp.y, bRad, 0, Math.PI * 2);
      ctx.fill();

      if (isHover) {
        ctx.beginPath();
        ctx.arc(bp.x, bp.y, bRad * 0.72, 0, Math.PI * 2);
        ctx.setLineDash([8, 6]);
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 2.5;
        ctx.stroke();
        ctx.setLineDash([]);
      }
    }
    ctx.restore();

    // 4. Every Paved Interconnected Highway (roadPolylines)
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    for (const road of hud.roadPolylines) {
      if (road.points.length < 2) continue;
      ctx.beginPath();
      road.points.forEach((pt, idx) => {
        const p = toMap(pt.x, pt.z);
        if (idx === 0) ctx.moveTo(p.x, p.y);
        else ctx.lineTo(p.x, p.y);
      });
      if (road.closed) ctx.closePath();

      // Dark outer road casing
      ctx.lineWidth = 13;
      ctx.strokeStyle = '#0c1426';
      ctx.stroke();

      // Crisp slate asphalt fill
      ctx.lineWidth = 8.2;
      ctx.strokeStyle = '#64748b';
      ctx.stroke();

      // Luminous dashed highway centerline
      ctx.save();
      ctx.setLineDash([7, 7]);
      ctx.lineWidth = 1.8;
      ctx.strokeStyle = 'rgba(255, 224, 102, 0.85)';
      ctx.stroke();
      ctx.restore();
    }

    // 5. All 30 AGI Shards (golden star for remaining, dimmed emerald check for collected)
    for (const s of hud.shards) {
      const p = toMap(s.x, s.z);
      if (s.collected) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, 4.2, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(16, 185, 129, 0.45)';
        ctx.fill();
        ctx.lineWidth = 1.2;
        ctx.strokeStyle = 'rgba(167, 243, 208, 0.7)';
        ctx.stroke();
      } else {
        drawStarShape(ctx, p.x, p.y, 7.2, 3.1);
        ctx.fillStyle = '#ffd43b';
        ctx.fill();
        ctx.lineWidth = 1.4;
        ctx.strokeStyle = '#0c1426';
        ctx.stroke();
      }
    }

    // 6. All 6 P-Switch Challenge Gates (bold blue 'P' markers)
    for (const ch of hud.challenges) {
      const p = toMap(ch.x, ch.z);
      ctx.beginPath();
      ctx.arc(p.x, p.y, 11.5, 0, Math.PI * 2);
      ctx.fillStyle = ch.completed ? '#10b981' : '#2563eb';
      ctx.fill();
      ctx.lineWidth = 2.6;
      ctx.strokeStyle = '#ffffff';
      ctx.stroke();

      ctx.fillStyle = '#ffffff';
      ctx.font = '700 12px Fredoka, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(ch.completed ? '✓' : 'P', p.x, p.y + 0.5);
    }

    // 7. All 9 Roaming AI Rivals
    for (const r of hud.rivals) {
      const p = toMap(r.x, r.z);
      ctx.beginPath();
      ctx.arc(p.x, p.y, 5.5, 0, Math.PI * 2);
      ctx.fillStyle = r.color;
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = '#0c1426';
      ctx.stroke();
    }

    // 8. Biome Fast-Travel Hub Pins & Crisp Labels
    for (const b of hud.biomes) {
      const bp = toMap(b.x, b.z);
      const isHover = this.owMapHoverBiome === b.id;
      const isCurrent = b.id === hud.biomeId;

      // Fast-travel anchor dot
      ctx.beginPath();
      ctx.arc(bp.x, bp.y, isHover ? 11 : 8, 0, Math.PI * 2);
      ctx.fillStyle = b.color;
      ctx.fill();
      ctx.lineWidth = isHover ? 3.5 : 2.5;
      ctx.strokeStyle = '#ffffff';
      ctx.stroke();

      // Label pill cleanly offset so it doesn't sit over the roundabout hub or bottom edge
      const labelY = bp.y + (b.id === 'singularity' ? -28 : b.z > 320 ? -24 : 24);
      ctx.font = '700 13.5px Fredoka, Nunito, sans-serif';
      const label = b.name;
      const tw = ctx.measureText(label).width;
      const pillW = tw + 18;
      const pillH = 24;

      ctx.beginPath();
      ctx.roundRect(bp.x - pillW * 0.5, labelY - pillH * 0.5, pillW, pillH, 999);
      ctx.fillStyle = isHover ? 'rgba(6, 78, 59, 0.94)' : 'rgba(12, 20, 38, 0.86)';
      ctx.fill();
      ctx.lineWidth = isHover || isCurrent ? 2.4 : 1.6;
      ctx.strokeStyle = isHover ? '#a7f3d0' : isCurrent ? '#ffd43b' : b.color;
      ctx.stroke();

      ctx.fillStyle = '#ffffff';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(label, bp.x, labelY + 0.5);
    }

    // 9. Player Pulsing Directional Arrow
    const playerPt = toMap(hud.playerX, hud.playerZ);
    drawPlayerArrow(ctx, playerPt.x, playerPt.y, hud.playerHeading, 1.15);

    // Compass rose badge top-left inside map canvas
    ctx.save();
    ctx.beginPath();
    ctx.arc(36, 36, 18, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(12, 20, 38, 0.78)';
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = 'rgba(255, 212, 59, 0.75)';
    ctx.stroke();
    ctx.fillStyle = '#ffd43b';
    ctx.font = '700 14px Fredoka, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('N', 36, 36.5);
    ctx.restore();
  }

  /** ==================== CLEAN IN-RACE HUD ==================== */
  private mountRaceHUD(): void {
    const modeNote =
      this.playMode === 'grand_prix'
        ? `Copa AGI · Etapa ${this.cupRaceIndex + 1}/2`
        : this.playMode === 'time_trial'
        ? 'Contra o Relógio'
        : TRACKS[this.selectedTrackId].zones[0];

    this.container.innerHTML = `
      <div class="race-hud" id="race-hud">
        <div class="item-box-hud">
          <div class="item-slot" id="hud-item-slot">🎁</div>
          <div class="item-meta">
            <div class="item-meta-name" id="hud-item-name">Caixa de Item</div>
            <div class="item-meta-hint" id="hud-item-hint">Passe nos cubos brilhantes</div>
          </div>
        </div>

        <div class="top-center-hud">
          <div class="hud-row">
            <div class="hud-pill">VOLTA <span id="hud-lap">1/3</span></div>
            <div class="hud-pill"><span id="hud-time">0:00.00</span></div>
          </div>
          <div class="zone-subpill" id="hud-zone">${modeNote}</div>
        </div>

        <div class="top-right-hud">
          <button class="pause-icon-btn" id="hud-btn-pause">⏸ Pausa</button>
          <div class="minimap-box">
            <canvas id="minimap-canvas" width="142" height="142"></canvas>
          </div>
        </div>

        <div class="center-banner" id="hud-center-banner"></div>

        <div class="bottom-left-hud">
          ${
            this.playMode === 'time_trial'
              ? ''
              : `<div class="rank-display rank-other" id="hud-rank-wrap">
                  <span class="rank-num" id="hud-rank-num">7</span>
                  <span class="rank-suffix">º</span>
                  <span class="rank-total">/10</span>
                </div>`
          }
          <div class="token-pill">🪙 <span id="hud-tokens">0</span>/10</div>
        </div>

        <div class="bottom-right-hud">
          <div class="ctr-gauge-wrap" id="hud-ctr-wrap" style="opacity:0.42;">
            <div class="ctr-gauge-header">
              <span id="hud-drift-label">Drift Turbo</span>
              <span id="hud-drift-tier" style="color:#ffd43b;">Espaço + F</span>
            </div>
            <div class="ctr-bar-bg">
              <div class="ctr-sweet-zone"></div>
              <div class="ctr-bar-fill" id="hud-ctr-fill"></div>
            </div>
          </div>
          <div class="speed-badge" id="hud-speed-badge">
            <span class="speed-val" id="hud-speed-val">0</span>
            <span class="speed-unit">KM/H</span>
          </div>
        </div>
      </div>
      <div id="hud-modal-slot"></div>
    `;

    this.hudRoot = document.getElementById('race-hud');
    this.minimapCanvas = document.getElementById('minimap-canvas') as HTMLCanvasElement | null;
    document.getElementById('hud-btn-pause')?.addEventListener('click', () => this.engine.togglePause());
  }

  private updateRaceHUD(hud: RaceHUDState): void {
    if (!this.hudRoot) return;

    const lapEl = document.getElementById('hud-lap');
    const timeEl = document.getElementById('hud-time');
    const zoneEl = document.getElementById('hud-zone');
    if (lapEl) lapEl.textContent = `${hud.lap}/${hud.totalLaps}`;
    if (timeEl) timeEl.textContent = formatTime(hud.raceTime);
    if (zoneEl) {
      zoneEl.textContent =
        this.playMode === 'grand_prix'
          ? `Copa AGI (${this.cupRaceIndex + 1}/2) · ${hud.currentZone}`
          : hud.currentZone;
    }

    const rankWrap = document.getElementById('hud-rank-wrap');
    const rankNum = document.getElementById('hud-rank-num');
    if (rankWrap && rankNum) {
      rankNum.textContent = String(hud.rank);
      rankWrap.className = `rank-display ${hud.rank <= 3 ? `rank-${hud.rank}` : 'rank-other'}`;
    }

    const tokEl = document.getElementById('hud-tokens');
    if (tokEl) tokEl.textContent = String(hud.tokens);

    const spdVal = document.getElementById('hud-speed-val');
    const spdBadge = document.getElementById('hud-speed-badge');
    if (spdVal) spdVal.textContent = String(hud.speedKmh);
    if (spdBadge) spdBadge.classList.toggle('boosting', hud.isBoosting);

    const ctrWrap = document.getElementById('hud-ctr-wrap');
    const ctrFill = document.getElementById('hud-ctr-fill');
    const dLabel = document.getElementById('hud-drift-label');
    const dTier = document.getElementById('hud-drift-tier');
    if (ctrWrap && ctrFill && dLabel && dTier) {
      ctrWrap.style.opacity = hud.isDrifting || hud.isBoosting ? '1' : '0.42';
      ctrFill.style.width = `${Math.round(hud.ctrBoostGauge * 100)}%`;
      if (hud.isDrifting) {
        const tierNames = ['Carregando...', 'Mini-Turbo', 'Super-Turbo', 'Ultra Turbo!'];
        dLabel.textContent = tierNames[hud.driftTier];
        dTier.textContent = hud.ctrBoostGauge >= 0.68 ? 'Aperte F!' : `Combo ×${hud.ctrCombo}`;
      } else if (hud.isBoosting) {
        dLabel.textContent = 'Turbo Ativo!';
        dTier.textContent = 'Velocidade Máxima';
        ctrFill.style.width = '100%';
      } else {
        dLabel.textContent = 'Drift Turbo';
        dTier.textContent = 'Espaço + F';
      }
    }

    const slot = document.getElementById('hud-item-slot');
    const iName = document.getElementById('hud-item-name');
    const iHint = document.getElementById('hud-item-hint');
    if (slot && iName && iHint) {
      slot.classList.toggle('spinning', hud.rouletteActive);
      if (hud.rouletteActive) {
        const def = ITEMS[hud.rouletteDisplay];
        slot.innerHTML = `${def.emoji}`;
        iName.textContent = 'Sorteando Item...';
        iHint.textContent = 'Aguarde!';
      } else if (hud.heldItem) {
        const def = ITEMS[hud.heldItem];
        slot.innerHTML = `${def.emoji}${hud.itemCharges > 1 ? `<span class="item-charges-badge">×${hud.itemCharges}</span>` : ''}`;
        slot.style.borderColor = def.glow;
        iName.textContent = def.name;
        iHint.textContent = 'Aperte E para usar';
      } else {
        slot.innerHTML = '🎁';
        slot.style.borderColor = '#ffffff';
        iName.textContent = 'Sem Item';
        iHint.textContent = this.playMode === 'time_trial' ? 'Turbos esgotados' : 'Passe nos cubos da pista';
      }
    }

    const center = document.getElementById('hud-center-banner');
    if (center) {
      let html = '';
      if (hud.mode === 'countdown' && hud.countdownValue > 0) {
        html += `<div class="countdown-big">${hud.countdownValue}</div>`;
        if (hud.rocketStartHint) html += `<div><span class="rocket-hint-pill">${hud.rocketStartHint}</span></div>`;
      } else if (hud.bannerText) {
        html += `<div class="event-banner">${hud.bannerText}</div>`;
      }
      if (hud.wrongWay) html += `<div><span class="alert-pill">Direção errada! Vire!</span></div>`;
      if (hud.trickArmed) html += `<div><span class="trick-pill">Aperte Espaço para Salto Turbo!</span></div>`;
      if (html !== this.lastRaceBannerHtml) {
        this.lastRaceBannerHtml = html;
        center.innerHTML = html;
      }
    }

    this.drawMinimap(hud);

    if (hud.mode !== this.lastMode) {
      this.lastMode = hud.mode;
      const modalSlot = document.getElementById('hud-modal-slot');
      if (!modalSlot) return;

      if (hud.mode === 'paused') {
        modalSlot.innerHTML = `
          <div class="modal-backdrop">
            <div class="modal-card" style="width:min(440px,90vw);text-align:center;">
              <h2>Jogo Pausado</h2>
              <div style="color:#cbd5e1;font-weight:800;">${TRACKS[this.selectedTrackId].name} · ${this.selectedCC}cc</div>
              <div class="modal-actions">
                <button class="action-btn" id="pause-resume">▶ Continuar</button>
                <button class="action-btn secondary" id="pause-options">⚙️ Opções</button>
                <button class="action-btn secondary" id="pause-restart">🔄 Reiniciar</button>
                <button class="action-btn secondary" id="pause-menu">🏠 Menu Principal</button>
              </div>
            </div>
          </div>
        `;
        document.getElementById('pause-resume')?.addEventListener('click', () => this.engine.togglePause());
        document.getElementById('pause-options')?.addEventListener('click', () => {
          this.engine.audio.play2D('ui-select', 0.7);
          this.openOptionsModal('hud-modal-slot', () => {
            this.lastMode = '';
            this.updateRaceHUD(hud);
          });
        });
        document.getElementById('pause-restart')?.addEventListener('click', () => {
          this.engine.audio.play2D('ui-confirm', 0.8);
          this.launchCurrentRace();
        });
        document.getElementById('pause-menu')?.addEventListener('click', () => {
          this.engine.audio.play2D('ui-cancel', 0.7);
          this.playWipeTransition('AGI RACE', () => this.renderHubScreen());
        });
      } else if (hud.mode === 'finished') {
        this.renderFinishModal(modalSlot, hud);
      } else {
        modalSlot.innerHTML = '';
      }
    }
  }

  private renderFinishModal(modalSlot: HTMLElement, hud: RaceHUDState): void {
    const isNewRecord = saveRecordIfBest(this.selectedTrackId, hud.raceTime);
    const playerStanding = hud.standings.find((s) => s.isPlayer);

    // Award Grand Prix championship points!
    if (this.playMode === 'grand_prix') {
      hud.standings.forEach((s) => {
        const pts = CUP_POINTS[s.rank - 1] ?? 1;
        this.cupPoints.set(s.id, (this.cupPoints.get(s.id) ?? 0) + pts);
      });
    }

    const isCupNextRace = this.playMode === 'grand_prix' && this.cupRaceIndex < CUP_ORDER.length - 1;
    const isCupFinal = this.playMode === 'grand_prix' && this.cupRaceIndex === CUP_ORDER.length - 1;

    // Sort by Cup Points on the final Grand Prix race!
    const displayList = isCupFinal
      ? [...hud.standings]
          .sort((a, b) => (this.cupPoints.get(b.id) ?? 0) - (this.cupPoints.get(a.id) ?? 0))
          .map((s, idx) => ({ ...s, displayRank: idx + 1, pts: this.cupPoints.get(s.id) ?? 0 }))
      : hud.standings.map((s) => ({ ...s, displayRank: s.rank, pts: this.cupPoints.get(s.id) ?? 0 }));

    const cupChampRank = displayList.find((s) => s.isPlayer)?.displayRank ?? hud.rank;
    const headline =
      this.playMode === 'time_trial'
        ? isNewRecord
          ? '🏆 Novo Recorde Pessoal!'
          : '⏱️ Tomada Concluída!'
        : isCupFinal
        ? cupChampRank === 1
          ? '🏆 Campeão da Copa AGI!'
          : `🏁 ${cupChampRank}º Lugar na Copa AGI!`
        : hud.rank === 1
        ? '🏆 Vitória na Etapa!'
        : `🏁 ${hud.rank}º Lugar!`;

    const nextTrack: TrackId = this.selectedTrackId === 'sunway' ? 'spaceport' : 'sunway';

    modalSlot.innerHTML = `
      <div class="modal-backdrop">
        <div class="modal-card">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;">
            <div>
              <h2>${headline}</h2>
              <div style="color:#fde68a;font-weight:800;font-size:0.92rem;">
                ${TRACKS[this.selectedTrackId].name} · Tempo ${formatTime(hud.raceTime)} · Drift Turbos: ${playerStanding?.driftBoosts ?? 0}
              </div>
            </div>
            <div style="font-family:var(--font-display);font-weight:700;color:#38bdf8;">
              Melhor Volta: ${formatTime(playerStanding?.bestLap ?? 0)}
            </div>
          </div>

          <div class="standings-list">
            ${displayList
              .map(
                (s) => `
              <div class="standing-row ${s.isPlayer ? 'is-player' : ''}">
                <span style="color:${s.displayRank === 1 ? '#ffd43b' : s.displayRank === 2 ? '#38bdf8' : s.displayRank === 3 ? '#fb923c' : '#94a3b8'};font-family:var(--font-display);font-size:1.15rem;">#${s.displayRank}</span>
                <span style="display:flex;align-items:center;gap:8px;">
                  <span style="width:12px;height:12px;border-radius:50%;background:${s.color};display:inline-block;"></span>
                  <span>${s.name}${s.isPlayer ? ' ★' : ''}</span>
                  <span style="font-size:0.78rem;color:#94a3b8;">${s.org}</span>
                </span>
                <span style="font-size:0.82rem;color:#38bdf8;">${s.kartName}</span>
                <span style="font-family:var(--font-display);color:#fde047;">
                  ${this.playMode === 'grand_prix' ? `${s.pts} pts` : s.finished ? formatTime(s.finishTime) : 'Na pista'}
                </span>
              </div>
            `
              )
              .join('')}
          </div>

          <div class="modal-actions">
            ${
              isCupNextRace
                ? `<button class="action-btn" id="res-cup-next">🏁 Etapa 2: ${TRACKS[CUP_ORDER[1]].name} →</button>`
                : `<button class="action-btn" id="res-rematch">🔄 Correr de Novo</button>`
            }
            ${
              this.playMode !== 'grand_prix'
                ? `<button class="action-btn secondary" id="res-next">🗺️ ${TRACKS[nextTrack].name}</button>`
                : ''
            }
            <button class="action-btn secondary" id="res-menu">🏠 Menu Principal</button>
          </div>
        </div>
      </div>
    `;

    document.getElementById('res-cup-next')?.addEventListener('click', () => {
      this.engine.audio.play2D('ui-confirm', 0.85);
      this.cupRaceIndex++;
      this.selectedTrackId = CUP_ORDER[this.cupRaceIndex];
      this.launchCurrentRace();
    });
    document.getElementById('res-rematch')?.addEventListener('click', () => {
      this.engine.audio.play2D('ui-confirm', 0.85);
      if (this.playMode === 'grand_prix') {
        this.cupRaceIndex = 0;
        this.cupPoints.clear();
        RACERS.forEach((r) => this.cupPoints.set(r.id, 0));
        this.selectedTrackId = CUP_ORDER[0];
      }
      this.launchCurrentRace();
    });
    document.getElementById('res-next')?.addEventListener('click', () => {
      this.engine.audio.play2D('ui-confirm', 0.85);
      this.selectedTrackId = nextTrack;
      this.launchCurrentRace();
    });
    document.getElementById('res-menu')?.addEventListener('click', () => {
      this.engine.audio.play2D('ui-cancel', 0.75);
      this.playWipeTransition('AGI RACE', () => this.renderHubScreen());
    });
  }

  private drawMinimap(hud: RaceHUDState): void {
    const canvas = this.minimapCanvas;
    if (!canvas || hud.minimapPoints.length < 3) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const W = canvas.width;
    const H = canvas.height;
    ctx.clearRect(0, 0, W, H);

    ctx.beginPath();
    hud.minimapPoints.forEach((p, idx) => {
      const x = 10 + p.x * (W - 20);
      const y = 10 + p.z * (H - 20);
      if (idx === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.closePath();
    ctx.lineWidth = 8.5;
    ctx.strokeStyle = 'rgba(255,255,255,0.28)';
    ctx.stroke();
    ctx.lineWidth = 4.2;
    ctx.strokeStyle = '#38bdf8';
    ctx.stroke();

    const s0 = hud.minimapPoints[0];
    ctx.fillStyle = '#ffd43b';
    ctx.fillRect(10 + s0.x * (W - 20) - 4, 10 + s0.z * (H - 20) - 4, 8, 8);

    for (const r of hud.minimapRacers) {
      if (r.isPlayer) continue;
      const x = 10 + r.x * (W - 20);
      const y = 10 + r.z * (H - 20);
      ctx.beginPath();
      ctx.arc(x, y, 3.4, 0, Math.PI * 2);
      ctx.fillStyle = r.color;
      ctx.fill();
      ctx.lineWidth = 1.2;
      ctx.strokeStyle = '#0c1426';
      ctx.stroke();
    }

    const player = hud.minimapRacers.find((r) => r.isPlayer);
    if (player) {
      const x = 10 + player.x * (W - 20);
      const y = 10 + player.z * (H - 20);
      ctx.beginPath();
      ctx.arc(x, y, 7.2, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255, 212, 59, 0.35)';
      ctx.fill();
      ctx.beginPath();
      ctx.arc(x, y, 4.8, 0, Math.PI * 2);
      ctx.fillStyle = '#ffd43b';
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = '#ffffff';
      ctx.stroke();
    }
  }
}
