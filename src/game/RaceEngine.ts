import * as THREE from 'three';
import { RACERS } from '../data/racers';
import { ItemType } from '../data/items';
import { TRACKS, TrackId, TrackSpline } from '../tracks/trackData';
import { BuiltTrack, buildTrackWorld } from '../tracks/TrackBuilder';
import { AssetLoader } from './AssetLoader';
import { DifficultyCC, InputState, KartRacer, KartRigParts, extractKartRig } from './KartRacer';
import { ParticleSystem } from './ParticleSystem';
import { LuminaAudioEngine } from '../audio/LuminaAudioEngine';
import { BiomeId } from '../openworld/openWorldData';
import { OpenWorldHUDState, OpenWorldSession } from '../openworld/OpenWorldSession';

export type { OpenWorldHUDState } from '../openworld/OpenWorldSession';
export type GameMode =
  | 'attract'
  | 'menu'
  | 'flyover'
  | 'intro'
  | 'countdown'
  | 'racing'
  | 'openworld'
  | 'paused'
  | 'finished';
export type RacePlayMode = 'quick' | 'grand_prix' | 'time_trial';

interface Projectile {
  kind: 'rlhf_missile' | 'token_shell';
  owner: KartRacer;
  target: KartRacer | null;
  mesh: THREE.Group;
  pos: THREE.Vector3;
  heading: number;
  speed: number;
  life: number;
  bounces: number;
  trackT: number;
}

interface Hazard {
  kind: 'glitch_peel';
  owner: KartRacer;
  mesh: THREE.Group;
  pos: THREE.Vector3;
  life: number;
  armDelay: number;
}

export interface RaceHUDState {
  mode: GameMode;
  countdownValue: number;
  rocketStartHint: string;
  raceTime: number;
  lap: number;
  totalLaps: number;
  currentZone: string;
  rank: number;
  totalRacers: number;
  speedKmh: number;
  tokens: number;
  isDrifting: boolean;
  driftTier: 0 | 1 | 2 | 3;
  ctrBoostGauge: number;
  ctrCombo: number;
  isBoosting: boolean;
  trickArmed: boolean;
  wrongWay: boolean;
  heldItem: ItemType | null;
  itemCharges: number;
  rouletteActive: boolean;
  rouletteDisplay: ItemType;
  bannerText: string;
  minimapPoints: { x: number; z: number }[];
  minimapRacers: { x: number; z: number; color: string; isPlayer: boolean; name: string }[];
  standings: {
    id: string;
    name: string;
    org: string;
    kartName: string;
    color: string;
    rank: number;
    finished: boolean;
    finishTime: number;
    isPlayer: boolean;
    bestLap: number;
    driftBoosts: number;
    progress: number;
  }[];
}

export class RaceEngine {
  private canvas: HTMLCanvasElement;
  private renderer: THREE.WebGLRenderer;
  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private assets: AssetLoader;
  public readonly audio: LuminaAudioEngine;

  private dirLight: THREE.DirectionalLight;
  private hemiLight: THREE.HemisphereLight;

  private mode: GameMode = 'attract';
  private pausedFromMode: 'racing' | 'openworld' = 'racing';
  private playMode: RacePlayMode = 'quick';
  private trackId: TrackId = 'sunway';
  private cc: DifficultyCC = 100;
  private playerRacerId = 'tibo';
  private builtTrack: BuiltTrack | null = null;
  private openWorldSession: OpenWorldSession | null = null;
  private particles: ParticleSystem | null = null;
  private karts: KartRacer[] = [];
  private playerKart: KartRacer | null = null;
  private projectiles: Projectile[] = [];
  private hazards: Hazard[] = [];

  // Animated Menu Showcase Turntable & Flyover!
  private showcaseGroup = new THREE.Group();
  private showcaseKart: THREE.Group | null = null;
  private showcaseRig: KartRigParts | null = null;
  private showcaseActive = true;
  private showcaseBiasRight = false; // shifts kart nicely to right side on Main Hub!
  private showcaseSelectPop = 0;
  private showcaseCameraZoom = 0;
  private flyoverT = 0.04;
  private attractCameraAngle = 0;

  // Inspection override for end-to-end visual QA of every track biome!
  private inspectOverride: { pos: THREE.Vector3; lookAt: THREE.Vector3 } | null = null;

  // Timers & camera choreography
  private clock = new THREE.Clock();
  private raceTime = 0;
  private introTimer = 0;
  private countdownTimer = 3.2;
  private lastCountdownInt = 4;
  private accelHoldDuringCountdown = 0;
  private bannerText = '';
  private bannerTimer = 0;
  private lastZoneIdx = -1;
  private currentZoneName = '';
  private cameraPosSmooth = new THREE.Vector3(0, 6, -12);
  private cameraLookSmooth = new THREE.Vector3(0, 2, 0);
  private cameraShake = 0;
  private lookBack = false;
  private empFlashTimer = 0;

  private minimapTrackPts: { x: number; z: number }[] = [];
  private minimapBounds = { minX: -300, maxX: 300, minZ: -300, maxZ: 300 };

  private keys = new Set<string>();
  private justPressed = new Set<string>();
  private onHUDUpdate: ((hud: RaceHUDState) => void) | null = null;
  private onOpenWorldHUDUpdate: ((hud: OpenWorldHUDState) => void) | null = null;

  constructor(canvas: HTMLCanvasElement, assets: AssetLoader, audio: LuminaAudioEngine) {
    this.canvas = canvas;
    this.assets = assets;
    this.audio = audio;

    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.18;

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(62, window.innerWidth / window.innerHeight, 0.3, 1800);

    this.hemiLight = new THREE.HemisphereLight('#9ae2ff', '#529947', 1.2);
    this.scene.add(this.hemiLight);

    this.dirLight = new THREE.DirectionalLight('#fff5da', 2.25);
    this.dirLight.position.set(120, 150, -100);
    this.dirLight.castShadow = true;
    this.dirLight.shadow.mapSize.set(2048, 2048);
    this.dirLight.shadow.camera.near = 10;
    this.dirLight.shadow.camera.far = 520;
    const d = 160;
    this.dirLight.shadow.camera.left = -d;
    this.dirLight.shadow.camera.right = d;
    this.dirLight.shadow.camera.top = d;
    this.dirLight.shadow.camera.bottom = -d;
    this.dirLight.shadow.bias = -0.0005;
    this.scene.add(this.dirLight);
    this.scene.add(this.dirLight.target);
    this.scene.add(this.showcaseGroup);

    this.bindEvents();
    this.exposeInspectionAPI();
  }

  /** Expose a clean visual QA & balance telemetry helper on window for end-to-end inspection! */
  private exposeInspectionAPI(): void {
    (window as unknown as Record<string, unknown>).__agiInspect = {
      viewTrackPoint: (trackId: TrackId, t: number, viewMode: 'road' | 'aerial' = 'road') => {
        this.cleanupOpenWorld();
        if (!this.builtTrack || this.trackId !== trackId) this.loadTrack(trackId);
        const spline = this.builtTrack!.spline;
        const f = spline.getFrameAt(t);
        if (viewMode === 'aerial') {
          this.inspectOverride = {
            pos: f.point.clone().addScaledVector(f.tangent, -85).addScaledVector(f.right, 25).add(new THREE.Vector3(0, 58, 0)),
            lookAt: f.point.clone().addScaledVector(f.tangent, 45),
          };
        } else {
          this.inspectOverride = {
            pos: f.point.clone().addScaledVector(f.tangent, -18).addScaledVector(f.up, 7.5),
            lookAt: f.point.clone().addScaledVector(f.tangent, 42).addScaledVector(f.up, 3.0),
          };
        }
        // Keep sunlight near inspection spot
        this.dirLight.target.position.copy(f.point);
        this.dirLight.target.updateMatrixWorld();
        return {
          trackId,
          t,
          totalLengthMeters: Math.round(spline.totalLength),
          zone: this.getZoneName(t),
        };
      },
      clearInspect: () => {
        this.inspectOverride = null;
      },
      getRaceStats: () => {
        if (!this.playerKart) return null;
        return {
          mode: this.mode,
          raceTime: Number(this.raceTime.toFixed(2)),
          trackLengthM: Math.round(this.builtTrack?.spline.totalLength ?? 0),
          playerRank: this.playerKart.rank,
          playerSpeedKmh: Math.round(this.playerKart.speed * 3.85),
          playerProgress: Number(this.playerKart.totalProgress.toFixed(4)),
          top5: [...this.karts]
            .sort((a, b) => a.rank - b.rank)
            .slice(0, 5)
            .map((k) => ({
              rank: k.rank,
              name: k.profile.name,
              isPlayer: k.isPlayer,
              speedKmh: Math.round(k.speed * 3.85),
              progress: Number(k.totalProgress.toFixed(4)),
            })),
        };
      },
    };
  }

  public setHUDListener(cb: (hud: RaceHUDState) => void) {
    this.onHUDUpdate = cb;
  }

  public setOpenWorldHUDListener(cb: (state: OpenWorldHUDState) => void): void {
    this.onOpenWorldHUDUpdate = cb;
  }

  public isInOpenWorld(): boolean {
    return this.mode === 'openworld' || (this.mode === 'paused' && this.pausedFromMode === 'openworld');
  }

  private bindEvents(): void {
    window.addEventListener('resize', () => {
      this.camera.aspect = window.innerWidth / window.innerHeight;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(window.innerWidth, window.innerHeight);
    });

    window.addEventListener('keydown', (e) => {
      const code = e.code;
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(code)) {
        e.preventDefault();
      }
      if (!this.keys.has(code)) this.justPressed.add(code);
      this.keys.add(code);
      if (code === 'KeyC') this.lookBack = true;
      if (code === 'Escape' && (this.mode === 'racing' || this.mode === 'openworld' || this.mode === 'paused')) {
        this.togglePause();
      }
    });

    window.addEventListener('keyup', (e) => {
      this.keys.delete(e.code);
      if (e.code === 'KeyC') this.lookBack = false;
    });
  }

  public startLoop(): void {
    this.clock.start();
    const tick = () => {
      requestAnimationFrame(tick);
      const dt = Math.min(0.05, this.clock.getDelta());
      this.step(dt);
      this.renderer.render(this.scene, this.camera);
    };
    tick();
  }

  /** Title Screen Live Attract Mode: all 10 AI legends racing live on track behind the title logo! */
  public startAttractMode(trackId: TrackId = 'sunway'): void {
    this.inspectOverride = null;
    this.cleanupOpenWorld();
    this.mode = 'attract';
    this.showcaseActive = false;
    this.showcaseKart = null;
    this.showcaseRig = null;
    while (this.showcaseGroup.children.length > 0) {
      this.showcaseGroup.remove(this.showcaseGroup.children[0]);
    }
    this.audio.stopRaceLoops();
    this.audio.playMusic('menu');

    if (!this.builtTrack || this.trackId !== trackId) {
      this.loadTrack(trackId);
    }
    this.clearRaceEntities();

    // Spawn all 10 AI karts already moving smoothly down the iconic sunny coastal circuit!
    const spline = this.builtTrack!.spline;
    RACERS.forEach((prof, idx) => {
      const model = this.assets.cloneRacer(prof.id);
      const kart = new KartRacer(prof, model, false, 100, idx);
      const tStart = (0.02 + idx * 0.0085) % 1;
      const f = spline.getFrameAt(tStart);
      const lat = ((idx % 3) - 1) * 3.4;
      kart.pos.copy(f.point).addScaledVector(f.right, lat);
      kart.heading = Math.atan2(f.tangent.x, f.tangent.z);
      kart.trackT = tStart;
      kart.prevTrackT = tStart;
      kart.speed = 38 + (idx % 3) * 2.5;
      this.scene.add(kart.root);
      this.karts.push(kart);
    });
    this.attractCameraAngle = 0;
  }

  /** Cinematic Aerial Flyover around the selected Circuit for the Track Selection screen! */
  public startTrackFlyover(trackId: TrackId): void {
    this.inspectOverride = null;
    this.cleanupOpenWorld();
    this.mode = 'flyover';
    this.showcaseActive = false;
    this.showcaseKart = null;
    this.showcaseRig = null;
    while (this.showcaseGroup.children.length > 0) {
      this.showcaseGroup.remove(this.showcaseGroup.children[0]);
    }
    this.audio.stopRaceLoops();
    this.audio.playMusic('menu');

    if (!this.builtTrack || this.trackId !== trackId) {
      this.loadTrack(trackId);
    }
    this.clearRaceEntities();
    this.flyoverT = trackId === 'sunway' ? 0.36 : 0.16;
  }

  public showMenuShowcase(racerId: string, trackId: TrackId, biasRight = false): void {
    this.inspectOverride = null;
    this.cleanupOpenWorld();
    this.playerRacerId = racerId;
    this.mode = 'menu';
    this.showcaseActive = true;
    this.showcaseBiasRight = biasRight;
    this.audio.stopRaceLoops();
    this.audio.playMusic('menu');

    if (!this.builtTrack || this.trackId !== trackId) {
      this.loadTrack(trackId);
    }

    this.clearRaceEntities();
    this.updateShowcaseRacer(racerId);
  }

  public updateShowcaseRacer(racerId: string): void {
    this.playerRacerId = racerId;
    while (this.showcaseGroup.children.length > 0) {
      this.showcaseGroup.remove(this.showcaseGroup.children[0]);
    }
    const startFrame = this.builtTrack?.spline.getFrameAt(0);
    const basePos = startFrame
      ? startFrame.point.clone().add(new THREE.Vector3(0, 0.42, -10))
      : new THREE.Vector3(0, 1, 0);
    this.showcaseGroup.position.copy(basePos);

    // Stylish Mario Kart glowing turntable ring + disc!
    const prof = RACERS.find((r) => r.id === racerId) ?? RACERS[0];
    const pad = new THREE.Mesh(
      new THREE.CylinderGeometry(2.45, 2.75, 0.26, 32),
      new THREE.MeshStandardMaterial({
        color: '#1e293b',
        roughness: 0.22,
        metalness: 0.35,
      })
    );
    pad.position.y = -0.14;
    this.showcaseGroup.add(pad);

    const glowRing = new THREE.Mesh(
      new THREE.TorusGeometry(2.55, 0.10, 10, 36),
      new THREE.MeshStandardMaterial({
        color: prof.color,
        emissive: prof.color,
        emissiveIntensity: 2.0,
      })
    );
    glowRing.rotation.x = Math.PI / 2;
    glowRing.position.y = -0.02;
    this.showcaseGroup.add(glowRing);

    const kart = this.assets.cloneRacer(racerId);
    kart.scale.setScalar(1.24);
    this.showcaseKart = kart;
    this.showcaseRig = extractKartRig(kart);
    this.showcaseGroup.add(kart);

    // Trigger playful hop, arm-wave celebration, camera dolly-pop & signature confetti burst!
    this.showcaseSelectPop = 1.0;
    this.showcaseCameraZoom = 1.0;
    this.particles?.burst(basePos.clone().add(new THREE.Vector3(0, 1.2, 0)), 22, [prof.color, '#ffd43b', '#ffffff'], 8, 0.8, 0.55);
  }

  private loadTrack(trackId: TrackId): void {
    this.trackId = trackId;
    if (this.builtTrack) this.scene.remove(this.builtTrack.group);
    if (this.particles) this.particles.dispose(this.scene);

    const spec = TRACKS[trackId];
    const spline = new TrackSpline(spec);
    this.builtTrack = buildTrackWorld(spline, this.assets);
    this.scene.add(this.builtTrack.group);
    this.particles = new ParticleSystem(this.scene);

    this.scene.fog = new THREE.FogExp2(spec.sky.fog, spec.sky.fogDensity);
    this.dirLight.color.set(spec.sky.sunColor);
    this.dirLight.position.set(...spec.sky.sunPos);
    this.dirLight.intensity = trackId === 'spaceport' ? 2.45 : 2.25;
    this.hemiLight.color.set(spec.sky.hemiSky);
    this.hemiLight.groundColor.set(spec.sky.hemiGround);
    this.hemiLight.intensity = trackId === 'spaceport' ? 1.75 : 1.25;

    let minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity;
    for (const s of spline.samples) {
      if (s.point.x < minX) minX = s.point.x;
      if (s.point.x > maxX) maxX = s.point.x;
      if (s.point.z < minZ) minZ = s.point.z;
      if (s.point.z > maxZ) maxZ = s.point.z;
    }
    const pad = 34;
    this.minimapBounds = { minX: minX - pad, maxX: maxX + pad, minZ: minZ - pad, maxZ: maxZ + pad };
    this.minimapTrackPts = [];
    for (let i = 0; i < spline.samples.length; i += 6) {
      const p = spline.samples[i].point;
      this.minimapTrackPts.push(this.worldToMinimap(p.x, p.z));
    }
  }

  private worldToMinimap(x: number, z: number): { x: number; z: number } {
    const { minX, maxX, minZ, maxZ } = this.minimapBounds;
    const span = Math.max(maxX - minX, maxZ - minZ, 1);
    const ox = (span - (maxX - minX)) * 0.5;
    const oz = (span - (maxZ - minZ)) * 0.5;
    return { x: (x - minX + ox) / span, z: (z - minZ + oz) / span };
  }

  private clearRaceEntities(): void {
    for (const k of this.karts) this.scene.remove(k.root);
    this.karts = [];
    this.playerKart = null;
    for (const p of this.projectiles) this.scene.remove(p.mesh);
    this.projectiles = [];
    for (const h of this.hazards) this.scene.remove(h.mesh);
    this.hazards = [];
  }

  private cleanupOpenWorld(): void {
    if (this.openWorldSession) {
      this.openWorldSession.dispose();
      this.openWorldSession = null;
      this.camera.fov = 62;
      this.camera.updateProjectionMatrix();
    }
  }

  public startOpenWorld(racerId: string, cc: DifficultyCC): void {
    this.inspectOverride = null;
    this.playerRacerId = racerId;
    this.cc = cc;
    this.showcaseActive = false;
    this.showcaseKart = null;
    this.showcaseRig = null;
    while (this.showcaseGroup.children.length > 0) {
      this.showcaseGroup.remove(this.showcaseGroup.children[0]);
    }

    this.clearRaceEntities();
    if (this.builtTrack) {
      this.scene.remove(this.builtTrack.group);
      this.builtTrack = null;
    }
    if (this.particles) {
      this.particles.dispose(this.scene);
      this.particles = null;
    }
    this.cleanupOpenWorld();

    this.openWorldSession = new OpenWorldSession(
      this.scene,
      this.camera,
      this.dirLight,
      this.hemiLight,
      this.assets,
      this.audio,
      racerId,
      cc
    );
    this.mode = 'openworld';
    this.pausedFromMode = 'openworld';
    this.audio.startRaceLoops('openworld');
    this.emitOpenWorldHUD();
  }

  public fastTravelOpenWorld(biomeId: BiomeId): void {
    if (!this.openWorldSession) return;
    if (this.mode === 'paused' && this.pausedFromMode === 'openworld') {
      this.mode = 'openworld';
    }
    this.openWorldSession.fastTravel(biomeId);
    this.emitOpenWorldHUD();
  }

  public switchOpenWorldRacer(racerId: string): void {
    this.playerRacerId = racerId;
    if (!this.openWorldSession) return;
    this.openWorldSession.switchRacer(racerId);
    this.emitOpenWorldHUD();
  }

  private emitOpenWorldHUD(): void {
    if (!this.onOpenWorldHUDUpdate || !this.openWorldSession) return;
    const hudMode: 'openworld' | 'paused' = this.mode === 'paused' ? 'paused' : 'openworld';
    this.onOpenWorldHUDUpdate(this.openWorldSession.getHUDState(hudMode));
  }

  public startRace(racerId: string, trackId: TrackId, cc: DifficultyCC, playMode: RacePlayMode = 'quick'): void {
    this.inspectOverride = null;
    this.cleanupOpenWorld();
    this.playerRacerId = racerId;
    this.cc = cc;
    this.playMode = playMode;
    this.pausedFromMode = 'racing';
    this.showcaseActive = false;
    this.showcaseKart = null;
    this.showcaseRig = null;
    while (this.showcaseGroup.children.length > 0) {
      this.showcaseGroup.remove(this.showcaseGroup.children[0]);
    }

    if (!this.builtTrack || this.trackId !== trackId) {
      this.loadTrack(trackId);
    }

    this.clearRaceEntities();

    for (const b of this.builtTrack!.itemBoxes) {
      b.active = playMode !== 'time_trial';
      b.respawnTimer = 0;
      b.mesh.visible = playMode !== 'time_trial';
    }
    for (const c of this.builtTrack!.coins) {
      c.active = true;
      c.respawnTimer = 0;
      c.mesh.visible = true;
    }
    this.setTrafficLightState(0);

    const playerProf = RACERS.find((r) => r.id === racerId) ?? RACERS[0];
    if (playMode === 'time_trial') {
      // Solo Time Trial with 3 GPU Overclock charges (classic Mario Kart Time Trials!)
      const model = this.assets.cloneRacer(playerProf.id);
      const kart = new KartRacer(playerProf, model, true, cc, 0);
      kart.placeOnGrid(this.builtTrack!.spline, 0);
      kart.heldItem = 'triple_overclock';
      kart.itemCharges = 3;
      this.scene.add(kart.root);
      this.karts.push(kart);
      this.playerKart = kart;
    } else {
      const others = RACERS.filter((r) => r.id !== racerId);
      const gridOrder = [...others.slice(0, 6), playerProf, ...others.slice(6)];
      gridOrder.forEach((prof, idx) => {
        const isPlayer = prof.id === playerProf.id;
        const model = this.assets.cloneRacer(prof.id);
        const kart = new KartRacer(prof, model, isPlayer, cc, idx);
        kart.placeOnGrid(this.builtTrack!.spline, idx);
        this.scene.add(kart.root);
        this.karts.push(kart);
        if (isPlayer) this.playerKart = kart;
      });
    }

    // Cinematic 2.1s Mario Kart World Grid Fly-By Intro before Countdown!
    this.mode = 'intro';
    this.introTimer = 2.1;
    this.raceTime = 0;
    this.countdownTimer = 3.2;
    this.lastCountdownInt = 4;
    this.accelHoldDuringCountdown = 0;
    this.lastZoneIdx = 0;
    this.currentZoneName = TRACKS[trackId].zones[0];
    this.showBanner(`🏁 ${TRACKS[trackId].name.toUpperCase()}`, 2.0);

    this.audio.startRaceLoops(trackId);
  }

  private setTrafficLightState(stage: 0 | 1 | 2 | 3 | 4): void {
    const lamps = this.builtTrack?.trafficLights ?? [];
    lamps.forEach((mat, i) => {
      if (stage === 4) {
        mat.color.set('#22c55e');
        mat.emissive.set('#22c55e');
        mat.emissiveIntensity = 3.2;
      } else if (i < stage) {
        mat.color.set('#ef4444');
        mat.emissive.set('#ef4444');
        mat.emissiveIntensity = 3.0;
      } else {
        mat.color.set('#334155');
        mat.emissive.set('#1e293b');
        mat.emissiveIntensity = 0.4;
      }
    });
  }

  private getZoneIndex(tRaw: number): number {
    const t = ((tRaw % 1) + 1) % 1;
    if (this.trackId === 'sunway') {
      if (t >= 0.94 || t < 0.14) return 0; // Estádio AGI
      if (t < 0.35) return 1;              // Praia do Farol
      if (t < 0.54) return 2;              // Ponte Open-Gate
      if (t < 0.79) return 3;              // Cânion & Templo
      return 4;                            // Túnel Silicon
    } else {
      if (t >= 0.94 || t < 0.17) return 0; // Plataforma Foguete
      if (t < 0.35) return 1;              // Viaduto do Mech
      if (t < 0.55) return 2;              // Anéis Quânticos
      if (t < 0.79) return 3;              // Cânion Blackwell
      return 4;                            // Reta Estelar
    }
  }

  private getZoneName(t: number): string {
    const zones = TRACKS[this.trackId].zones;
    return zones[this.getZoneIndex(t)] ?? zones[0];
  }

  public togglePause(): void {
    if (this.mode === 'racing' || this.mode === 'openworld') {
      this.pausedFromMode = this.mode;
      this.mode = 'paused';
      this.audio.play2D('ui-cancel', 0.65);
      if (this.pausedFromMode === 'openworld') this.emitOpenWorldHUD();
      else this.emitHUD();
    } else if (this.mode === 'paused') {
      this.mode = this.pausedFromMode;
      this.audio.play2D('ui-confirm', 0.65);
      if (this.mode === 'openworld') this.emitOpenWorldHUD();
      else this.emitHUD();
    }
  }

  private showBanner(text: string, duration = 1.9): void {
    this.bannerText = text;
    this.bannerTimer = duration;
  }

  private step(dt: number): void {
    if (this.mode === 'openworld' && this.openWorldSession) {
      const input = this.readPlayerInput();
      this.openWorldSession.update(dt, input, this.lookBack);
      this.emitOpenWorldHUD();
      this.justPressed.clear();
      return;
    }

    if (this.mode === 'paused' && this.pausedFromMode === 'openworld') {
      this.justPressed.clear();
      return;
    }

    const tNow = performance.now() * 0.001;

    // Animate world props, clouds, windmills, boost chevrons, item boxes & coins!
    if (this.builtTrack) {
      for (const tex of this.builtTrack.animatedMats) tex.offset.y -= dt * 2.5;
      for (const ap of this.builtTrack.animatedProps) ap.update(tNow);
      for (const b of this.builtTrack.itemBoxes) {
        if (b.active) {
          b.mesh.rotation.y += dt * 1.9;
          b.mesh.rotation.x = Math.sin(tNow * 2.3 + b.id) * 0.25;
          b.mesh.position.y = b.position.y + Math.sin(tNow * 3.1 + b.id) * 0.22;
        } else {
          b.respawnTimer -= dt;
          if (b.respawnTimer <= 0) {
            b.active = true;
            b.mesh.visible = true;
          }
        }
      }
      for (const c of this.builtTrack.coins) {
        if (c.active) {
          c.mesh.rotation.y += dt * 3.2;
          c.mesh.position.y = c.position.y + Math.sin(tNow * 3.8 + c.id) * 0.14;
        } else {
          c.respawnTimer -= dt;
          if (c.respawnTimer <= 0) {
            c.active = true;
            c.mesh.visible = true;
          }
        }
      }
    }

    this.particles?.update(dt);

    // Inspection camera override (for automated 5-zone track QA!)
    if (this.inspectOverride) {
      this.camera.position.copy(this.inspectOverride.pos);
      this.camera.lookAt(this.inspectOverride.lookAt);
      this.justPressed.clear();
      return;
    }

    // Title Screen Live Attract-Mode Race Camera!
    if (this.mode === 'attract' && this.builtTrack && this.karts.length > 0) {
      const silentCb = {
        onBoost: () => {},
        onDriftTierUp: () => {},
        onHop: () => {},
        onFireItem: () => {},
        onWallBonk: () => {},
        onLapComplete: () => {},
        onFinish: () => {},
      };
      for (const k of this.karts) {
        k.update(dt, tNow, true, null, this.builtTrack.spline, this.karts, this.particles!, silentCb);
      }
      this.resolveKartCollisions();
      const lead = this.karts[3] ?? this.karts[0];
      const fwd = lead.getForwardVector();
      const right = new THREE.Vector3(Math.cos(lead.heading), 0, -Math.sin(lead.heading));
      this.attractCameraAngle += dt * 0.28;
      const sweepSide = Math.sin(this.attractCameraAngle) * 7.5;
      const desired = lead.pos
        .clone()
        .addScaledVector(fwd, 11.5)
        .addScaledVector(right, sweepSide)
        .add(new THREE.Vector3(0, 4.8 + Math.cos(this.attractCameraAngle * 0.7) * 1.4, 0));
      this.cameraPosSmooth.lerp(desired, Math.min(1, dt * 4.0));
      this.cameraLookSmooth.lerp(lead.pos.clone().addScaledVector(fwd, -3).add(new THREE.Vector3(0, 1.3, 0)), Math.min(1, dt * 5.0));
      this.camera.position.copy(this.cameraPosSmooth);
      this.camera.lookAt(this.cameraLookSmooth);
      const spec = TRACKS[this.trackId];
      this.dirLight.position.set(lead.pos.x + spec.sky.sunPos[0] * 0.45, lead.pos.y + 95, lead.pos.z + spec.sky.sunPos[2] * 0.45);
      this.dirLight.target.position.copy(lead.pos);
      this.dirLight.target.updateMatrixWorld();
      this.justPressed.clear();
      return;
    }

    // Track Select Sweeping Aerial Flyover!
    if (this.mode === 'flyover' && this.builtTrack) {
      this.flyoverT = (this.flyoverT + dt * 0.022) % 1;
      const f = this.builtTrack.spline.getFrameAt(this.flyoverT);
      const ahead = this.builtTrack.spline.getFrameAt((this.flyoverT + 0.045) % 1);
      const camPos = f.point
        .clone()
        .addScaledVector(f.right, Math.sin(tNow * 0.45) * 14)
        .add(new THREE.Vector3(0, 18.5, 0));
      this.cameraPosSmooth.lerp(camPos, Math.min(1, dt * 3.5));
      this.cameraLookSmooth.lerp(ahead.point.clone().add(new THREE.Vector3(0, 4.5, 0)), Math.min(1, dt * 4.5));
      this.camera.position.copy(this.cameraPosSmooth);
      this.camera.lookAt(this.cameraLookSmooth);
      this.dirLight.target.position.copy(f.point);
      this.dirLight.target.updateMatrixWorld();
      this.justPressed.clear();
      return;
    }

    // Lively Animated Menu Showcase!
    if (this.mode === 'menu') {
      if (this.showcaseActive && this.showcaseKart) {
        this.showcaseSelectPop = Math.max(0, this.showcaseSelectPop - dt * 1.15);
        this.showcaseCameraZoom = Math.max(0, this.showcaseCameraZoom - dt * 2.4);

        const hopY = Math.sin(this.showcaseSelectPop * Math.PI) * 0.72;
        const idleBob = Math.sin(tNow * 8.5) * 0.03;
        this.showcaseKart.position.y = hopY + idleBob;
        this.showcaseKart.rotation.y += dt * (0.58 + this.showcaseSelectPop * 2.2);
        const sq = Math.sin(this.showcaseSelectPop * Math.PI) * 0.12;
        this.showcaseKart.scale.set(1.24 * (1 - sq * 0.4), 1.24 * (1 + sq), 1.24 * (1 - sq * 0.4));

        if (this.showcaseRig) {
          const rig = this.showcaseRig;
          if (rig.driverBody) {
            rig.driverBody.rotation.x = Math.sin(tNow * 3.2) * 0.05;
            rig.driverBody.rotation.y = Math.sin(tNow * 1.8) * 0.08;
          }
          if (rig.driverHead) {
            rig.driverHead.rotation.y = Math.sin(tNow * 2.4) * 0.25;
            rig.driverHead.rotation.x = Math.sin(tNow * 4.8) * 0.08 - this.showcaseSelectPop * 0.15;
          }
          if (rig.armR && rig.armL) {
            if (this.showcaseSelectPop > 0.05) {
              rig.armR.rotation.x = -1.75 + Math.sin(tNow * 18) * 0.35;
              rig.armL.rotation.x = -0.35;
            } else {
              const waveWindow = Math.sin(tNow * 0.9) > 0.45 ? 1 : 0;
              rig.armR.rotation.x += ((waveWindow ? -1.55 + Math.sin(tNow * 11) * 0.28 : 0) - rig.armR.rotation.x) * Math.min(1, dt * 8);
              rig.armL.rotation.x += (Math.sin(tNow * 3) * 0.08 - rig.armL.rotation.x) * Math.min(1, dt * 8);
            }
          }
          if (rig.wheelFL) rig.wheelFL.rotation.x += dt * 3.2;
          if (rig.wheelFR) rig.wheelFR.rotation.x += dt * 3.2;
          if (rig.wheelRL) rig.wheelRL.rotation.x += dt * 3.2;
          if (rig.wheelRR) rig.wheelRR.rotation.x += dt * 3.2;
          for (const fan of rig.fans) fan.rotation.y += dt * 16;
          if (rig.specialProp) {
            if (this.playerRacerId === 'tibo') {
              rig.specialProp.position.y = 1.10 + Math.sin(tNow * 4.5) * 0.08;
            }
            rig.specialProp.rotation.y += dt * 2.2;
          }
        }

        const base = this.showcaseGroup.position;
        const zoomKick = this.showcaseCameraZoom * 1.15;
        // Frame full turntable + rotating 3D kart dead-center in the open RIGHT stage with generous margins!
        const xBias = this.showcaseBiasRight ? -2.25 : -1.95;
        this.camera.position.set(
          base.x + xBias + Math.sin(tNow * 0.35) * 0.75,
          base.y + 2.45 - zoomKick * 0.16,
          base.z + 8.3 - zoomKick
        );
        this.camera.lookAt(base.x + xBias, base.y + 0.12, base.z);
      }
      this.justPressed.clear();
      return;
    }

    if (this.mode === 'paused') {
      this.justPressed.clear();
      return;
    }

    if (this.bannerTimer > 0) {
      this.bannerTimer = Math.max(0, this.bannerTimer - dt);
      if (this.bannerTimer === 0) this.bannerText = '';
    }
    if (this.empFlashTimer > 0) {
      this.empFlashTimer = Math.max(0, this.empFlashTimer - dt);
      this.renderer.toneMappingExposure = 1.18 + this.empFlashTimer * 2.0;
    }

    // 1. Pre-Race Mario Kart World Grid Fly-By Intro!
    if (this.mode === 'intro') {
      this.introTimer -= dt;
      if (this.playerKart && this.builtTrack) {
        const startF = this.builtTrack.spline.getFrameAt(0);
        const u = 1 - Math.max(0, this.introTimer / 2.1); // 0 -> 1
        const smoothU = u * u * (3 - 2 * u);
        // Sweep dramatically from the front gantry past all 10 AI racers back to player kart!
        const sweepStart = startF.point.clone().addScaledVector(startF.tangent, 12).addScaledVector(startF.right, 10).add(new THREE.Vector3(0, 7.5, 0));
        const pFwd = this.playerKart.getForwardVector();
        const sweepEnd = this.playerKart.pos.clone().addScaledVector(pFwd, -9.2).add(new THREE.Vector3(0, 4.3, 0));
        this.camera.position.lerpVectors(sweepStart, sweepEnd, smoothU);
        const lookA = startF.point.clone().addScaledVector(startF.tangent, -18).add(new THREE.Vector3(0, 1.5, 0));
        const lookB = this.playerKart.pos.clone().addScaledVector(pFwd, 11).add(new THREE.Vector3(0, 1.6, 0));
        this.camera.lookAt(lookA.lerp(lookB, smoothU));
        this.cameraPosSmooth.copy(this.camera.position);
        this.cameraLookSmooth.copy(lookB);
      }
      if (this.introTimer <= 0) {
        this.mode = 'countdown';
      }
      const input = this.readPlayerInput();
      const cb = this.makeKartCallbacks();
      for (const k of this.karts) {
        k.update(dt, 0, false, k.isPlayer ? input : null, this.builtTrack!.spline, this.karts, this.particles!, cb);
      }
      this.emitHUD();
      this.justPressed.clear();
      return;
    }

    // 2. Countdown with Real Gantry Traffic Lights & Balanced Skill-Based Rocket Start!
    if (this.mode === 'countdown') {
      this.countdownTimer -= dt;
      if (this.keys.has('KeyW') || this.keys.has('ArrowUp')) {
        this.accelHoldDuringCountdown += dt;
      } else {
        this.accelHoldDuringCountdown = Math.max(0, this.accelHoldDuringCountdown - dt * 2.5);
      }

      const curInt = Math.ceil(this.countdownTimer);
      if (curInt < this.lastCountdownInt && curInt >= 1 && curInt <= 3) {
        this.lastCountdownInt = curInt;
        this.setTrafficLightState((4 - curInt) as 1 | 2 | 3);
        this.audio.play2D('countdown-beep', 0.85, 0.92 + (3 - curInt) * 0.08, 0);
      }

      if (this.countdownTimer <= 0) {
        this.mode = 'racing';
        this.setTrafficLightState(4);
        this.audio.play2D('countdown-go', 0.95, 1.0, 0);
        const cb = this.makeKartCallbacks();

        // Skill-based Mario Kart Rocket Start (hold W starting on "2" -> sweet spot 0.55s..1.85s!)
        if (this.playerKart) {
          if (this.accelHoldDuringCountdown >= 0.55 && this.accelHoldDuringCountdown <= 1.95) {
            this.playerKart.triggerBoost(0.65, 7.5, cb, 1);
            this.showBanner('🔥 LARGADA PERFEITA!', 1.4);
          } else if (this.accelHoldDuringCountdown > 2.25) {
            // Over-revved too early! Quick Mario Kart motor sputter!
            this.playerKart.spinOutTimer = 0.48;
            this.audio.play2D('kart-bump', 0.7, 0.8);
            this.showBanner('💨 QUEIMOU A LARGADA!', 1.3);
          } else {
            this.showBanner('GO!! ACELERA!', 1.2);
          }
        }

        // Top 3 Ace AI rivals also execute clean starts so the pack stays competitive right off the line!
        for (const k of this.karts) {
          if (!k.isPlayer && Math.random() < 0.45) {
            k.triggerBoost(0.55, 6.2, cb, 1);
          }
        }
      }
    } else if (this.mode === 'racing') {
      this.raceTime += dt;
    }

    const input = this.readPlayerInput();
    const canDrive = this.mode === 'racing' || this.mode === 'finished';
    const cb = this.makeKartCallbacks();

    for (const k of this.karts) {
      k.update(dt, this.raceTime, canDrive, k.isPlayer ? input : null, this.builtTrack!.spline, this.karts, this.particles!, cb);
    }

    if (canDrive) {
      this.resolveKartCollisions();
      this.resolveWorldPickupsAndPads(cb);
      this.updateProjectilesAndHazards(dt);
      this.computeRankings();

      // Update current biome zone banner smoothly using exact scenery zone boundaries!
      if (this.playerKart && this.mode === 'racing') {
        const zones = TRACKS[this.trackId].zones;
        const zIdx = this.getZoneIndex(this.playerKart.trackT);
        this.currentZoneName = zones[zIdx];
        if (zIdx !== this.lastZoneIdx && this.playerKart.lap === 1 && this.raceTime > 3) {
          this.lastZoneIdx = zIdx;
          if (!this.bannerText) this.showBanner(`📍 ${zones[zIdx].toUpperCase()}`, 1.7);
        }
      }
    }

    this.updateCameraAndAudio(dt);
    this.emitHUD();
    this.justPressed.clear();
  }

  private readPlayerInput(): InputState {
    return {
      accel: this.keys.has('KeyW') || this.keys.has('ArrowUp'),
      brake: this.keys.has('KeyS') || this.keys.has('ArrowDown'),
      left: this.keys.has('KeyA') || this.keys.has('ArrowLeft'),
      right: this.keys.has('KeyD') || this.keys.has('ArrowRight'),
      drift: this.keys.has('Space') || this.keys.has('ShiftLeft') || this.keys.has('ShiftRight'),
      driftJustPressed:
        this.justPressed.has('Space') || this.justPressed.has('ShiftLeft') || this.justPressed.has('ShiftRight'),
      ctrBoostJustPressed:
        this.justPressed.has('KeyF') || this.justPressed.has('ControlLeft') || this.justPressed.has('ControlRight'),
      useItemJustPressed:
        this.justPressed.has('KeyE') || this.justPressed.has('KeyX') || this.justPressed.has('Enter'),
      resetJustPressed: this.justPressed.has('KeyR'),
    };
  }

  private makeKartCallbacks() {
    return {
      onBoost: (kart: KartRacer, tier: 1 | 2 | 3 | 'pad' | 'item' | 'trick') => {
        if (kart.isPlayer) {
          if (tier === 'pad') {
            this.audio.play2D('boost-pad', 0.85, 1.05);
            this.cameraShake = 0.24;
          } else if (tier === 'trick') {
            this.audio.play2D('trick-boost', 0.9, 1.05);
            this.audio.play2D('boost-super', 0.72, 1.1);
            this.showBanner('✨ TRICK BOOST!!', 1.2);
          } else if (tier === 'item' || tier === 3) {
            this.audio.play2D('boost-super', 0.9, tier === 3 ? 1.15 : 1.0);
            this.cameraShake = 0.34;
            if (tier === 3) this.showBanner('🔥 AGI ULTRA TURBO!!', 1.25);
          } else if (tier === 2) {
            this.audio.play2D('boost-super', 0.78, 1.0);
            this.cameraShake = 0.2;
            this.showBanner('⚡ SUPER TURBO!', 1.0);
          } else {
            this.audio.play2D('boost-mini', 0.8, 1.0);
          }
        } else if (this.playerKart && kart.pos.distanceTo(this.playerKart.pos) < 46) {
          this.audio.play3D('boost-mini', kart.pos, 0.55);
        }
      },
      onDriftTierUp: (kart: KartRacer, tier: 1 | 2 | 3) => {
        if (kart.isPlayer) this.audio.play2D('drift-charge', 0.65, 0.9 + tier * 0.16, 0);
      },
      onHop: (kart: KartRacer) => {
        if (kart.isPlayer) this.audio.play2D('kart-hop', 0.68, 1.0);
      },
      onFireItem: (kart: KartRacer, item: ItemType) => this.fireItem(kart, item),
      onWallBonk: (kart: KartRacer) => {
        if (kart.isPlayer) {
          this.audio.play2D('kart-bump', 0.6, 0.95);
          this.cameraShake = Math.max(this.cameraShake, 0.2);
        }
      },
      onLapComplete: (kart: KartRacer, lap: number) => {
        if (kart.isPlayer) {
          const isFinal = lap === this.builtTrack!.spline.spec.laps;
          this.audio.play2D('lap-chime', 0.95, isFinal ? 1.18 : 1.0, 0);
          this.audio.setFinalLap(isFinal);
          this.showBanner(isFinal ? '⚡ VOLTA FINAL!!' : `VOLTA ${lap}/${this.builtTrack!.spline.spec.laps}!`, 2.2);
        }
      },
      onFinish: (kart: KartRacer) => {
        if (kart.isPlayer) {
          this.mode = 'finished';
          this.audio.play2D('victory-chime', 0.95, 1.0, 0);
          this.audio.setFinalLap(false);
          this.showBanner(kart.rank === 1 ? '🏆 CAMPEÃO DA AGI RACE!!' : `🏁 CHEGADA EM ${kart.rank}º LUGAR!`, 5.0);
          this.particles?.burst(kart.pos.clone().add(new THREE.Vector3(0, 2, 0)), 48, ['#fde047', '#00f5ff', '#ff2d95', '#76b900'], 14, 1.3, 1.2);
        }
      },
    };
  }

  private fireItem(kart: KartRacer, item: ItemType): void {
    const cb = this.makeKartCallbacks();

    if (item === 'overclock' || item === 'triple_overclock') {
      kart.triggerBoost(1.45, 14.5, cb, 'item');
      this.particles?.burst(kart.pos, 18, ['#76b900', '#fde047', '#00f5ff'], 10, 1.0, 0.5);
      if (kart.isPlayer) this.showBanner('⚡ GPU OVERCLOCK!!', 1.2);
      return;
    }
    if (item === 'alignment_shield') {
      kart.shieldTimer = 6.2;
      if (kart.isPlayer) {
        this.audio.play2D('shield-on', 0.88);
        this.showBanner('🛡️ ESCUDO CONSTITUCIONAL!', 1.6);
      } else {
        this.audio.play3D('shield-on', kart.pos, 0.65);
      }
      return;
    }
    if (item === 'context_emp') {
      this.audio.play2D('emp-thunder', 0.95);
      this.empFlashTimer = 0.42;
      this.cameraShake = 0.5;
      if (kart.isPlayer) this.showBanner('⛈️ EMP DE CONTEXTO GLOBAL!!', 2.0);
      for (const other of this.karts) {
        if (other !== kart && other.rank < kart.rank) {
          if (other.applyHit('emp')) {
            this.particles?.burst(other.pos, 24, ['#a855f7', '#38bdf8', '#ffffff'], 11, 1.1, 0.65);
          }
        }
      }
      return;
    }
    if (item === 'glitch_peel') {
      const mesh = this.assets.cloneProp('glitch_peel');
      const dropPos = kart.pos.clone().addScaledVector(kart.getForwardVector(), -2.5);
      mesh.position.copy(dropPos);
      this.scene.add(mesh);
      this.hazards.push({ kind: 'glitch_peel', owner: kart, mesh, pos: dropPos, life: 36, armDelay: 0.45 });
      if (kart.isPlayer) this.audio.play2D('peel-drop', 0.8);
      else this.audio.play3D('peel-drop', dropPos, 0.65);
      return;
    }
    if (item === 'rlhf_missile' || item === 'token_shell') {
      const isMissile = item === 'rlhf_missile';
      const mesh = isMissile ? this.assets.cloneProp('rlhf_rocket') : this.makeTokenShellMesh();
      const spawnPos = kart.pos.clone().addScaledVector(kart.getForwardVector(), 2.8);
      spawnPos.y += 0.4;
      mesh.position.copy(spawnPos);
      this.scene.add(mesh);

      let target: KartRacer | null = null;
      if (isMissile) {
        const aheadRank = kart.rank > 1 ? kart.rank - 1 : 2;
        target = this.karts.find((k) => k.rank === aheadRank && k !== kart) ?? null;
        if (target?.isPlayer) {
          this.audio.play2D('radar-lock', 0.85);
          this.showBanner('⚠️ MÍSSIL RLHF A CAMINHO!', 1.5);
        }
      }

      this.projectiles.push({
        kind: item,
        owner: kart,
        target,
        mesh,
        pos: spawnPos,
        heading: kart.heading,
        speed: isMissile ? 76 : 70,
        life: 6.5,
        bounces: 4,
        trackT: kart.trackT,
      });
      const cue = isMissile ? 'rocket-fire' : 'shell-fire';
      if (kart.isPlayer) this.audio.play2D(cue, 0.9);
      else this.audio.play3D(cue, spawnPos, 0.78);
    }
  }

  private makeTokenShellMesh(): THREE.Group {
    const g = new THREE.Group();
    const core = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.68, 1),
      new THREE.MeshStandardMaterial({ color: '#06b6d4', emissive: '#00f5ff', emissiveIntensity: 1.8, roughness: 0.2 })
    );
    core.position.y = 0.55;
    g.add(core);
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(0.85, 0.14, 8, 18),
      new THREE.MeshStandardMaterial({ color: '#fde047', emissive: '#f59e0b', emissiveIntensity: 1.4 })
    );
    ring.rotation.x = Math.PI / 2;
    ring.position.y = 0.55;
    g.add(ring);
    return g;
  }

  private resolveKartCollisions(): void {
    const minDist = 2.35;
    for (let i = 0; i < this.karts.length; i++) {
      for (let j = i + 1; j < this.karts.length; j++) {
        const a = this.karts[i];
        const b = this.karts[j];
        const dx = b.pos.x - a.pos.x;
        const dz = b.pos.z - a.pos.z;
        const dy = Math.abs(b.pos.y - a.pos.y);
        const distSq = dx * dx + dz * dz;
        if (distSq < minDist * minDist && distSq > 0.0001 && dy < 1.8) {
          const dist = Math.sqrt(distSq);
          const nx = dx / dist;
          const nz = dz / dist;
          const push = (minDist - dist) * 0.52;
          a.pos.x -= nx * push;
          a.pos.z -= nz * push;
          b.pos.x += nx * push;
          b.pos.z += nz * push;

          if (a.shieldTimer > 0 && b.shieldTimer <= 0) {
            if (b.applyHit('spin', 1.1) && a.isPlayer) this.audio.play2D('hit-confirm', 0.85);
          } else if (b.shieldTimer > 0 && a.shieldTimer <= 0) {
            if (a.applyHit('spin', 1.1) && b.isPlayer) this.audio.play2D('hit-confirm', 0.85);
          } else if (a.isPlayer || b.isPlayer) {
            this.audio.play2D('kart-bump', 0.55, 1.0);
            this.cameraShake = Math.max(this.cameraShake, 0.16);
          }
        }
      }
    }
  }

  private resolveWorldPickupsAndPads(cb: ReturnType<RaceEngine['makeKartCallbacks']>): void {
    const track = this.builtTrack!;
    for (const k of this.karts) {
      for (const box of track.itemBoxes) {
        if (!box.active) continue;
        if (k.pos.distanceToSquared(box.position) < 2.65 * 2.65) {
          box.active = false;
          box.respawnTimer = 4.5;
          box.mesh.visible = false;
          k.giveRandomItem(this.karts.length);
          this.particles?.burst(box.position, 16, ['#38bdf8', '#ff2d95', '#fde047'], 9, 0.9, 0.45);
          if (k.isPlayer) {
            this.audio.play2D('item-box', 0.85);
            let ticks = 0;
            const iv = window.setInterval(() => {
              ticks++;
              if (ticks < 7) this.audio.play2D('item-roulette', 0.42, 0.95 + ticks * 0.05, 0);
              else {
                window.clearInterval(iv);
                this.audio.play2D('item-ready', 0.82);
              }
            }, 175);
          }
        }
      }

      for (const coin of track.coins) {
        if (!coin.active) continue;
        if (k.pos.distanceToSquared(coin.position) < 2.2 * 2.2) {
          coin.active = false;
          coin.respawnTimer = 8.0;
          coin.mesh.visible = false;
          k.tokens = Math.min(10, k.tokens + 1);
          this.particles?.burst(coin.position, 10, ['#fde047', '#ffffff'], 7, 0.65, 0.32);
          if (k.isPlayer) this.audio.play2D('token-coin', 0.72, 0.96 + k.tokens * 0.025, 0);
        }
      }

      if (!k.isAirborne) {
        for (const bp of track.boostZones) {
          if (k.pos.distanceToSquared(bp.position) < 4.5 * 4.5 && k.boostTimer < 0.65) {
            k.triggerBoost(1.1, 13.5, cb, 'pad');
          }
        }
        for (const rm of track.rampZones) {
          if (k.pos.distanceToSquared(rm.position) < (rm.halfWidth * 0.85) ** 2 && k.speed > 18) {
            k.velY = rm.power;
            k.isAirborne = true;
            k.trickArmed = true;
            if (k.isPlayer) this.audio.play2D('boost-pad', 0.65, 1.2);
          }
        }
      }
    }
  }

  private updateProjectilesAndHazards(dt: number): void {
    const spline = this.builtTrack!.spline;
    const maxLat = spline.spec.roadWidth * 0.5 + spline.spec.shoulderWidth - 1.2;

    for (let i = this.projectiles.length - 1; i >= 0; i--) {
      const p = this.projectiles[i];
      p.life -= dt;
      if (p.life <= 0) {
        this.scene.remove(p.mesh);
        this.projectiles.splice(i, 1);
        continue;
      }

      if (p.kind === 'rlhf_missile' && p.target && !p.target.finished) {
        const toT = new THREE.Vector3().subVectors(p.target.pos, p.pos);
        if (toT.length() < 68) {
          const desired = Math.atan2(toT.x, toT.z);
          const diff = Math.atan2(Math.sin(desired - p.heading), Math.cos(desired - p.heading));
          p.heading += diff * Math.min(1, dt * 8.5);
        } else {
          const nextPt = spline.getWorldPoint((p.trackT + 0.02) % 1, 0, 0);
          const toN = new THREE.Vector3().subVectors(nextPt, p.pos);
          const desired = Math.atan2(toN.x, toN.z);
          const diff = Math.atan2(Math.sin(desired - p.heading), Math.cos(desired - p.heading));
          p.heading += diff * Math.min(1, dt * 6.5);
        }
      }

      p.pos.x += Math.sin(p.heading) * p.speed * dt;
      p.pos.z += Math.cos(p.heading) * p.speed * dt;
      const proj = spline.projectPosition(p.pos, p.trackT);
      p.trackT = proj.t;
      p.pos.y = proj.frame.point.y + 0.35;

      if (Math.abs(proj.lateral) > maxLat) {
        if (p.bounces <= 0) {
          this.particles?.burst(p.pos, 14, ['#00f5ff', '#fde047'], 10, 0.9, 0.4);
          this.scene.remove(p.mesh);
          this.projectiles.splice(i, 1);
          continue;
        }
        p.bounces--;
        const trackYaw = Math.atan2(proj.frame.tangent.x, proj.frame.tangent.z);
        p.heading = trackYaw * 2 - p.heading;
        const clamped = proj.frame.point.clone().addScaledVector(proj.frame.right, Math.sign(proj.lateral) * (maxLat - 0.5));
        p.pos.x = clamped.x;
        p.pos.z = clamped.z;
        this.audio.play3D('kart-bump', p.pos, 0.6, 1.35);
      }

      p.mesh.position.copy(p.pos);
      if (p.kind === 'rlhf_missile') {
        p.mesh.rotation.y = p.heading + Math.PI;
        this.particles?.spawn({
          pos: p.pos.clone(),
          vel: new THREE.Vector3((Math.random() - 0.5) * 2, 1.5, (Math.random() - 0.5) * 2),
          color: Math.random() > 0.4 ? '#ff6a00' : '#fde047',
          sizeStart: 0.75,
          sizeEnd: 0.1,
          life: 0.25,
          gravity: 1,
        });
      } else {
        p.mesh.rotation.y += dt * 14;
      }

      let hit = false;
      for (const k of this.karts) {
        if (k === p.owner && p.life > 6.1) continue;
        if (k.pos.distanceToSquared(p.pos) < 2.4 * 2.4) {
          hit = true;
          const applied = k.applyHit('spin', 1.3);
          this.particles?.burst(p.pos, 26, ['#ff4500', '#fde047', '#ffffff'], 13, 1.2, 0.55);
          this.audio.play3D('hit-explosion', p.pos, 0.95);
          if (applied && p.owner.isPlayer) {
            this.audio.play2D('hit-confirm', 0.9);
            this.showBanner(`🎯 ACERTOU ${k.profile.name.toUpperCase()}!!`, 1.4);
          } else if (applied && k.isPlayer) {
            this.cameraShake = 0.65;
            this.showBanner('💥 ATINGIDO!', 1.2);
          }
          break;
        }
      }
      if (hit) {
        this.scene.remove(p.mesh);
        this.projectiles.splice(i, 1);
      }
    }

    for (let i = this.hazards.length - 1; i >= 0; i--) {
      const h = this.hazards[i];
      h.life -= dt;
      h.armDelay = Math.max(0, h.armDelay - dt);
      h.mesh.rotation.y += dt * 2.5;
      if (h.life <= 0) {
        this.scene.remove(h.mesh);
        this.hazards.splice(i, 1);
        continue;
      }

      for (const k of this.karts) {
        if (k === h.owner && h.armDelay > 0) continue;
        if (k.pos.distanceToSquared(h.pos) < 2.1 * 2.1 && !k.isAirborne) {
          const applied = k.applyHit('spin', 1.1);
          this.particles?.burst(h.pos, 20, ['#facc15', '#ec4899', '#00f5ff'], 11, 1.0, 0.5);
          this.audio.play3D('hit-explosion', h.pos, 0.72, 1.25);
          if (applied && h.owner.isPlayer) {
            this.audio.play2D('hit-confirm', 0.85);
            this.showBanner(`🍌 ${k.profile.name.toUpperCase()} ALUCINOU!`, 1.5);
          } else if (applied && k.isPlayer) {
            this.cameraShake = 0.5;
            this.showBanner('🍌 ERRO 404 — ALUCINAÇÃO!', 1.3);
          }
          this.scene.remove(h.mesh);
          this.hazards.splice(i, 1);
          break;
        }
      }
    }
  }

  private computeRankings(): void {
    const sorted = [...this.karts].sort((a, b) => {
      if (a.finished && b.finished) return a.finishTime - b.finishTime;
      if (a.finished) return -1;
      if (b.finished) return 1;
      return b.totalProgress - a.totalProgress;
    });
    sorted.forEach((k, idx) => { k.rank = idx + 1; });
  }

  private updateCameraAndAudio(dt: number): void {
    const p = this.playerKart;
    if (!p) return;

    const fwd = p.getForwardVector();
    const right = new THREE.Vector3(Math.cos(p.heading), 0, -Math.sin(p.heading));

    if (this.mode === 'finished') {
      const t = performance.now() * 0.0008;
      const desiredPos = p.pos.clone().add(new THREE.Vector3(Math.sin(t) * 7.5, 3.5, Math.cos(t) * 7.5));
      this.cameraPosSmooth.lerp(desiredPos, Math.min(1, dt * 3));
      this.cameraLookSmooth.lerp(p.pos.clone().add(new THREE.Vector3(0, 1.3, 0)), Math.min(1, dt * 5));
    } else {
      const dist = this.lookBack ? -9.5 : 8.6 + (p.boostTimer > 0 ? 1.8 : 0);
      const driftSwing = p.isDrifting ? -p.driftDir * 1.45 : 0;
      const desiredPos = p.pos
        .clone()
        .addScaledVector(fwd, -dist)
        .addScaledVector(right, driftSwing)
        .add(new THREE.Vector3(0, 4.2 + (p.isAirborne ? 0.6 : 0), 0));

      const lookTarget = p.pos
        .clone()
        .addScaledVector(fwd, this.lookBack ? -12 : 11)
        .add(new THREE.Vector3(0, 1.6, 0));

      this.cameraPosSmooth.lerp(desiredPos, Math.min(1, dt * 9.5));
      this.cameraLookSmooth.lerp(lookTarget, Math.min(1, dt * 12.0));

      const targetFov = p.boostTimer > 0 ? 74 : 62 + Math.min(7, (p.speed / 55) * 6);
      this.camera.fov += (targetFov - this.camera.fov) * Math.min(1, dt * 7);
      this.camera.updateProjectionMatrix();
    }

    const shakeOff = new THREE.Vector3();
    if (this.cameraShake > 0) {
      this.cameraShake = Math.max(0, this.cameraShake - dt * 1.8);
      shakeOff.set((Math.random() - 0.5) * this.cameraShake * 0.9, (Math.random() - 0.5) * this.cameraShake * 0.9, 0);
    }

    this.camera.position.copy(this.cameraPosSmooth).add(shakeOff);
    this.camera.lookAt(this.cameraLookSmooth);

    const spec = TRACKS[this.trackId];
    this.dirLight.position.set(p.pos.x + spec.sky.sunPos[0] * 0.45, p.pos.y + 95, p.pos.z + spec.sky.sunPos[2] * 0.45);
    this.dirLight.target.position.copy(p.pos);
    this.dirLight.target.updateMatrixWorld();

    const camFwd = new THREE.Vector3(0, 0, -1).applyQuaternion(this.camera.quaternion).normalize();
    const camUp = new THREE.Vector3(0, 1, 0).applyQuaternion(this.camera.quaternion).normalize();
    const nearestRivals = this.karts
      .filter((k) => !k.isPlayer)
      .map((k) => ({ pos: k.pos, speedRatio: k.speed / 48, dist: k.pos.distanceTo(p.pos) }))
      .sort((a, b) => a.dist - b.dist)
      .slice(0, 3);

    this.audio.updateRaceAudio({
      cameraPos: this.camera.position,
      cameraForward: camFwd,
      cameraUp: camUp,
      playerSpeedRatio: p.speed / 48,
      playerThrottle: this.keys.has('KeyW') || this.keys.has('ArrowUp') ? 1 : 0,
      isBoosting: p.boostTimer > 0,
      isDrifting: p.isDrifting,
      driftCharge: p.driftTier,
      isOffroad: p.isOffroad,
      isAirborne: p.isAirborne,
      nearestRivals,
    });
  }

  private emitHUD(): void {
    if (!this.onHUDUpdate || !this.playerKart || !this.builtTrack) return;
    const p = this.playerKart;
    const standings = [...this.karts]
      .sort((a, b) => a.rank - b.rank)
      .map((k) => ({
        id: k.profile.id,
        name: k.profile.name,
        org: k.profile.org,
        kartName: k.profile.kartName,
        color: k.profile.color,
        rank: k.rank,
        finished: k.finished,
        finishTime: k.finishTime,
        isPlayer: k.isPlayer,
        bestLap: k.bestLapTime,
        driftBoosts: k.driftBoostsLanded,
        progress: k.totalProgress,
      }));

    let rocketStartHint = '';
    if (this.mode === 'countdown') {
      if (this.countdownTimer > 2.0) rocketStartHint = '⏱️ AGUARDE O "2" PARA ACELERAR...';
      else rocketStartHint = '🔥 SEGURE [W / ↑] AGORA PARA LARGADA PERFEITA!';
    }

    this.onHUDUpdate({
      mode: this.mode,
      countdownValue: Math.max(0, Math.ceil(this.countdownTimer)),
      rocketStartHint,
      raceTime: this.raceTime,
      lap: p.lap,
      totalLaps: this.builtTrack.spline.spec.laps,
      currentZone: this.currentZoneName,
      rank: p.rank,
      totalRacers: this.karts.length,
      speedKmh: Math.round(Math.abs(p.speed) * 3.85),
      tokens: p.tokens,
      isDrifting: p.isDrifting,
      driftTier: p.driftTier,
      ctrBoostGauge: p.ctrBoostGauge,
      ctrCombo: p.ctrComboCount,
      isBoosting: p.boostTimer > 0,
      trickArmed: p.trickArmed,
      wrongWay: p.wrongWay,
      heldItem: p.heldItem,
      itemCharges: p.itemCharges,
      rouletteActive: p.rouletteTimer > 0,
      rouletteDisplay: p.rouletteDisplay,
      bannerText: this.bannerText,
      minimapPoints: this.minimapTrackPts,
      minimapRacers: this.karts.map((k) => ({
        ...this.worldToMinimap(k.pos.x, k.pos.z),
        color: k.profile.color,
        isPlayer: k.isPlayer,
        name: k.profile.name,
      })),
      standings,
    });
  }
}
