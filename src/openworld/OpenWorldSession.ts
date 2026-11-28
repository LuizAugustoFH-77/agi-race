import * as THREE from 'three';
import { RACERS, RacerProfile } from '../data/racers';
import { AssetLoader } from '../game/AssetLoader';
import { DifficultyCC, InputState, KartRigParts, extractKartRig } from '../game/KartRacer';
import { ParticleSystem } from '../game/ParticleSystem';
import { LuminaAudioEngine, MusicTrackId } from '../audio/LuminaAudioEngine';
import {
  BIOMES,
  BIOME_LIST,
  BiomeId,
  BiomeSpec,
  OPEN_WORLD_SIZE,
  P_SWITCH_CHALLENGES,
  PSwitchChallengeSpec,
  WORLD_SHARDS,
} from './openWorldData';
import { BuiltOpenWorld, GroundSample, buildOpenWorld } from './OpenWorldBuilder';

export interface OpenWorldHUDState {
  mode: 'openworld' | 'paused';
  biomeId: BiomeId;
  biomeName: string;
  biomeSubtitle: string;
  biomeColor: string;
  biomeToast: string;
  speedKmh: number;
  onRoad: boolean;
  isDrifting: boolean;
  driftTier: 0 | 1 | 2 | 3;
  ctrBoostGauge: number;
  ctrCombo: number;
  isBoosting: boolean;
  trickArmed: boolean;
  playerX: number;
  playerZ: number;
  playerHeading: number;
  worldHalfSize: number;
  shardsCollected: number;
  shardsTotal: number;
  collectedShardIds: string[];
  challengesCompleted: number;
  challengesTotal: number;
  completedChallengeIds: string[];
  activeChallenge: {
    id: string;
    title: string;
    timeLeft: number;
    timeLimit: number;
    progress: number;
    total: number;
  } | null;
  bannerText: string;
  roadPolylines: { id: string; closed: boolean; points: { x: number; z: number }[] }[];
  rivals: { x: number; z: number; color: string; name: string }[];
  shards: { id: string; x: number; z: number; collected: boolean }[];
  challenges: { id: string; biomeId: BiomeId; title: string; x: number; z: number; completed: boolean }[];
  biomes: { id: BiomeId; name: string; subtitle: string; color: string; x: number; z: number }[];
}

const SHARDS_STORAGE_KEY = 'agi_world_shards_v1';
const CHALLENGES_STORAGE_KEY = 'agi_world_challenges_v1';
const OOB_LIMIT = 730;
const MONUMENT_RADIUS = 12.0;
const PLAZA_FOUNTAINS: [number, number, number][] = [
  [36, 36, 7.8],
  [-36, 36, 7.8],
  [36, -36, 7.8],
  [-36, -36, 7.8],
];

interface RoadJunction {
  atDist: number;
  targetRoadIdx: number;
  targetDist: number;
}

interface RoadPath {
  id: string;
  closed: boolean;
  pts: THREE.Vector3[];
  cumLen: number[];
  totalLen: number;
  startJunction: { targetRoadIdx: number; targetDist: number } | null;
  endJunction: { targetRoadIdx: number; targetDist: number } | null;
  midJunctions: RoadJunction[];
}

interface PlayerKartState {
  profile: RacerProfile;
  root: THREE.Group;
  visualPivot: THREE.Group;
  model: THREE.Group;
  rig: KartRigParts;
  driftGlowL: THREE.Mesh;
  driftGlowR: THREE.Mesh;
  rescueHalo: THREE.Mesh;

  pos: THREE.Vector3;
  heading: number;
  speed: number;
  velY: number;
  isAirborne: boolean;
  onRoad: boolean;
  smoothUp: THREE.Vector3;

  // Drift & CTR Boost & Stunt Tricks
  isDrifting: boolean;
  driftDir: number;
  driftTime: number;
  driftTier: 0 | 1 | 2 | 3;
  ctrBoostGauge: number;
  ctrComboCount: number;
  boostTimer: number;
  boostStrength: number;
  trickArmed: boolean;
  trickSpin: number;
  celebrateTimer: number;
  invulnTimer: number;

  // Rescue drone
  rescueTimer: number;
  rescueDuration: number;
  rescueStart: THREE.Vector3;
  rescueEnd: THREE.Vector3;
  rescueStartHeading: number;
  rescueEndHeading: number;
  lastSafePos: THREE.Vector3;
  lastSafeHeading: number;

  // Balanced stats
  maxSpeedBase: number;
  accelBase: number;
  handlingBase: number;
  driftChargeMult: number;

  // Visual animation state
  visualDriftYaw: number;
  visualRoll: number;
  visualPitch: number;
  wheelSpin: number;
  steerVisual: number;
  hopSquash: number;
  exhaustTimer: number;
  animTime: number;
}

interface RoamingRival {
  profile: RacerProfile;
  root: THREE.Group;
  visualPivot: THREE.Group;
  model: THREE.Group;
  rig: KartRigParts;

  pos: THREE.Vector3;
  heading: number;
  speed: number;
  cruiseSpeed: number;
  smoothUp: THREE.Vector3;

  roadIdx: number;
  distAlong: number;
  dir: 1 | -1;
  laneOffset: number;
  targetLaneOffset: number;
  laneTimer: number;
  junctionCooldown: number;

  wheelSpin: number;
  steerVisual: number;
  visualRoll: number;
  animTime: number;
}

interface ActiveChallengeState {
  spec: PSwitchChallengeSpec;
  timeLeft: number;
  collected: Set<number>;
  targetGroup: THREE.Group;
  targetMeshes: { index: number; pos: THREE.Vector3; obj: THREE.Object3D; baseY: number }[];
}

function normalizeAngle(a: number): number {
  return Math.atan2(Math.sin(a), Math.cos(a));
}

function loadSavedSet(key: string): Set<string> {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return new Set();
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return new Set(parsed.filter((v): v is string => typeof v === 'string'));
    }
  } catch {
    // Ignore storage errors (private browsing, quota, etc.)
  }
  return new Set();
}

function saveSet(key: string, set: Set<string>): void {
  try {
    localStorage.setItem(key, JSON.stringify([...set]));
  } catch {
    // Ignore storage errors
  }
}

export class OpenWorldSession {
  private readonly scene: THREE.Scene;
  private readonly camera: THREE.PerspectiveCamera;
  private readonly dirLight: THREE.DirectionalLight;
  private readonly hemiLight: THREE.HemisphereLight;
  private readonly assets: AssetLoader;
  private readonly audio: LuminaAudioEngine;
  private readonly cc: DifficultyCC;

  private readonly world: BuiltOpenWorld;
  private readonly particles: ParticleSystem;
  private readonly roadPaths: RoadPath[];
  private readonly dynamicPropSet: Set<THREE.Object3D>;
  private readonly shardObjSet: Set<THREE.Object3D>;
  private readonly shardBaseY = new Map<string, number>();

  private player: PlayerKartState;
  private rivals: RoamingRival[] = [];

  // Progression & challenges
  private collectedShards: Set<string>;
  private completedChallenges: Set<string>;
  private activeChallenge: ActiveChallengeState | null = null;
  private challengeCooldown = 0;
  private guideArrow: THREE.Group;

  // Dynamic biome, sky, music & banners
  private currentBiomeId: BiomeId = 'singularity';
  private biomeToast = '';
  private biomeToastTimer = 0;
  private bannerText = '';
  private bannerTimer = 0;
  private activeMusicTrack: MusicTrackId | null = null;
  private worldFog: THREE.FogExp2;

  // Cooldowns for pads/ramps/bumps
  private boostPadCooldown = 0;
  private jumpRampCooldown = 0;
  private bumpSfxCooldown = 0;

  // Camera smoothing
  private cameraPosSmooth = new THREE.Vector3();
  private cameraLookSmooth = new THREE.Vector3();
  private cameraShake = 0;

  // Reusable scratch vectors & colors (zero GC churn per frame!)
  private readonly tmpColorA = new THREE.Color();
  private readonly tmpVecA = new THREE.Vector3();
  private readonly tmpVecB = new THREE.Vector3();
  private readonly tmpVecC = new THREE.Vector3();
  private readonly tmpMat = new THREE.Matrix4();
  private readonly tmpQuat = new THREE.Quaternion();

  // Precomputed HUD static structures
  private readonly hudRoadPolylines: { id: string; closed: boolean; points: { x: number; z: number }[] }[];
  private readonly hudBiomes: { id: BiomeId; name: string; subtitle: string; color: string; x: number; z: number }[];

  constructor(
    scene: THREE.Scene,
    camera: THREE.PerspectiveCamera,
    dirLight: THREE.DirectionalLight,
    hemiLight: THREE.HemisphereLight,
    assets: AssetLoader,
    audio: LuminaAudioEngine,
    playerRacerId: string,
    cc: DifficultyCC
  ) {
    this.scene = scene;
    this.camera = camera;
    this.dirLight = dirLight;
    this.hemiLight = hemiLight;
    this.assets = assets;
    this.audio = audio;
    this.cc = cc;

    // 1. Build interconnected open world & particles
    this.world = buildOpenWorld(assets);
    this.scene.add(this.world.group);
    this.particles = new ParticleSystem(this.scene);

    this.dynamicPropSet = new Set(this.world.dynamicProps.map((d) => d.obj));
    this.shardObjSet = new Set(this.world.shardMeshes.values());
    for (const [id, obj] of this.world.shardMeshes.entries()) {
      this.shardBaseY.set(id, obj.position.y);
    }

    // 2. Load persisted progression & hide already-collected shards
    this.collectedShards = loadSavedSet(SHARDS_STORAGE_KEY);
    this.completedChallenges = loadSavedSet(CHALLENGES_STORAGE_KEY);
    for (const id of this.collectedShards) {
      const m = this.world.shardMeshes.get(id);
      if (m) m.visible = false;
    }

    // 3. Build road polyline arc-length paths + junction graph for roaming AI & rescue
    this.roadPaths = this.buildRoadPaths();
    this.hudRoadPolylines = this.world.roadPolylines.map((rp) => ({
      id: rp.id,
      closed: rp.closed,
      points: rp.points.map((p) => ({ x: p.x, z: p.z })),
    }));
    this.hudBiomes = BIOME_LIST.map((b) => ({
      id: b.id,
      name: b.name,
      subtitle: b.subtitle,
      color: b.color,
      x: b.center[0],
      z: b.center[1],
    }));

    // 4. Create overhead floating target guide arrow (shown only during P-Switch challenges)
    this.guideArrow = this.createGuideArrow();
    this.guideArrow.visible = false;
    this.scene.add(this.guideArrow);

    // 5. Spawn player cleanly on Praça da Singularidade roundabout facing NW boulevard
    const playerProfile = RACERS.find((r) => r.id === playerRacerId) ?? RACERS[0];
    this.player = this.createPlayerKart(playerProfile);
    this.scene.add(this.player.root);
    this.placePlayerAtBiomeHub('singularity', false);

    // 6. Initialize dynamic sky, fog & lighting immediately to starting biome
    const startBiome = this.world.getBiomeAt(this.player.pos.x, this.player.pos.z);
    this.currentBiomeId = startBiome.id;
    this.activeMusicTrack = startBiome.music;
    this.worldFog = new THREE.FogExp2(startBiome.sky.fog, startBiome.sky.fogDensity);
    this.scene.fog = this.worldFog;
    this.applyBiomeAtmosphereImmediate(startBiome);
    this.biomeToast = startBiome.name;
    this.biomeToastTimer = 3.2;
    this.showBanner('🌍 MUNDO ABERTO AGI — EXPLORE LIVREMENTE!', 2.6);

    // 7. Spawn all 9 roaming AI rival karts across the interconnected road network
    this.spawnRoamingRivals(playerProfile.id);

    // 8. Snap chase camera right behind player
    this.snapCameraBehindPlayer();

    // 9. Register clean QA inspection hook on window
    this.registerInspectHook();
  }

  private createGuideArrow(): THREE.Group {
    const group = new THREE.Group();
    const mat = new THREE.MeshStandardMaterial({
      color: '#ffd43b',
      emissive: '#00e5ff',
      emissiveIntensity: 1.4,
      roughness: 0.25,
      metalness: 0.3,
    });
    const cone = new THREE.Mesh(new THREE.ConeGeometry(0.42, 1.05, 8), mat);
    cone.rotation.x = Math.PI / 2;
    cone.position.z = 0.55;
    group.add(cone);

    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.65, 8), mat);
    shaft.rotation.x = Math.PI / 2;
    shaft.position.z = -0.15;
    group.add(shaft);
    return group;
  }

  private buildRoadPaths(): RoadPath[] {
    const paths: RoadPath[] = this.world.roadPolylines
      .filter((rp) => rp.points.length >= 2)
      .map((rp) => {
        const pts = rp.points.map((p) => new THREE.Vector3(p.x, p.y, p.z));
        const cumLen: number[] = [0];
        let total = 0;
        const count = rp.closed ? pts.length : pts.length - 1;
        for (let i = 0; i < count; i++) {
          const a = pts[i];
          const b = pts[(i + 1) % pts.length];
          total += Math.hypot(b.x - a.x, b.z - a.z);
          cumLen.push(total);
        }
        return {
          id: rp.id,
          closed: rp.closed,
          pts,
          cumLen,
          totalLen: Math.max(1, total),
          startJunction: null,
          endJunction: null,
          midJunctions: [],
        };
      });

    // Helper: find closest vertex on any OTHER road path within maxDist
    const findClosestOnOtherRoad = (
      selfIdx: number,
      target: THREE.Vector3,
      maxDist: number
    ): { targetRoadIdx: number; targetDist: number; distSq: number } | null => {
      let best: { targetRoadIdx: number; targetDist: number; distSq: number } | null = null;
      const maxSq = maxDist * maxDist;
      for (let rIdx = 0; rIdx < paths.length; rIdx++) {
        if (rIdx === selfIdx) continue;
        const other = paths[rIdx];
        for (let i = 0; i < other.pts.length; i++) {
          const p = other.pts[i];
          const dx = p.x - target.x;
          const dz = p.z - target.z;
          const dSq = dx * dx + dz * dz;
          if (dSq < maxSq && (!best || dSq < best.distSq)) {
            best = { targetRoadIdx: rIdx, targetDist: other.cumLen[i], distSq: dSq };
          }
        }
      }
      return best;
    };

    // Connect open radial expressway endpoints to closed loops (roundabout & outer ring)
    for (let i = 0; i < paths.length; i++) {
      const p = paths[i];
      if (!p.closed) {
        const startJ = findClosestOnOtherRoad(i, p.pts[0], 55);
        if (startJ) {
          p.startJunction = { targetRoadIdx: startJ.targetRoadIdx, targetDist: startJ.targetDist };
          paths[startJ.targetRoadIdx].midJunctions.push({
            atDist: startJ.targetDist,
            targetRoadIdx: i,
            targetDist: 4,
          });
        }
        const endJ = findClosestOnOtherRoad(i, p.pts[p.pts.length - 1], 55);
        if (endJ) {
          p.endJunction = { targetRoadIdx: endJ.targetRoadIdx, targetDist: endJ.targetDist };
          paths[endJ.targetRoadIdx].midJunctions.push({
            atDist: endJ.targetDist,
            targetRoadIdx: i,
            targetDist: Math.max(0, p.totalLen - 4),
          });
        }
      }
    }

    return paths;
  }

  private sampleRoadPath(
    path: RoadPath,
    rawDist: number
  ): { pos: THREE.Vector3; tangent: THREE.Vector3; right: THREE.Vector3 } {
    const n = path.pts.length;
    const segCount = path.closed ? n : n - 1;
    const dist = path.closed
      ? ((rawDist % path.totalLen) + path.totalLen) % path.totalLen
      : Math.max(0, Math.min(path.totalLen, rawDist));

    // Binary search cumulative lengths
    let lo = 0;
    let hi = segCount - 1;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (path.cumLen[mid + 1] < dist) lo = mid + 1;
      else hi = mid;
    }

    const segStart = path.cumLen[lo];
    const segEnd = path.cumLen[lo + 1];
    const segLen = Math.max(0.0001, segEnd - segStart);
    const t = Math.max(0, Math.min(1, (dist - segStart) / segLen));

    const a = path.pts[lo];
    const b = path.pts[(lo + 1) % n];
    const pos = new THREE.Vector3().lerpVectors(a, b, t);
    const tangent = new THREE.Vector3(b.x - a.x, 0, b.z - a.z);
    if (tangent.lengthSq() < 0.0001) tangent.set(0, 0, 1);
    else tangent.normalize();
    const right = new THREE.Vector3(tangent.z, 0, -tangent.x).normalize();

    return { pos, tangent, right };
  }

  private computeStats(profile: RacerProfile) {
    const ccScale = this.cc === 50 ? 0.86 : this.cc === 100 ? 1.0 : 1.14;
    return {
      maxSpeedBase: (45.0 + profile.stats.speed * 0.45) * ccScale,
      accelBase: (26.5 + profile.stats.accel * 0.75) * ccScale,
      handlingBase: 2.15 + profile.stats.handling * 0.08,
      driftChargeMult: 0.92 + profile.stats.drift * 0.028,
    };
  }

  private createPlayerKart(profile: RacerProfile): PlayerKartState {
    const root = new THREE.Group();
    const visualPivot = new THREE.Group();
    root.add(visualPivot);

    const model = this.assets.cloneRacer(profile.id);
    visualPivot.add(model);
    const rig = extractKartRig(model);

    const sparkGeo = new THREE.OctahedronGeometry(0.28, 0);
    const sparkMatL = new THREE.MeshBasicMaterial({ color: '#38bdf8', transparent: true, opacity: 0.92 });
    const driftGlowL = new THREE.Mesh(sparkGeo, sparkMatL);
    const driftGlowR = new THREE.Mesh(sparkGeo, sparkMatL.clone());
    driftGlowL.position.set(-0.78, 0.25, -1.0);
    driftGlowR.position.set(0.78, 0.25, -1.0);
    driftGlowL.visible = false;
    driftGlowR.visible = false;
    visualPivot.add(driftGlowL, driftGlowR);

    const rescueHalo = new THREE.Mesh(
      new THREE.TorusGeometry(1.35, 0.12, 10, 28),
      new THREE.MeshBasicMaterial({ color: '#00f5ff', transparent: true, opacity: 0.9 })
    );
    rescueHalo.rotation.x = Math.PI / 2;
    rescueHalo.position.y = 2.4;
    rescueHalo.visible = false;
    root.add(rescueHalo);

    const stats = this.computeStats(profile);

    return {
      profile,
      root,
      visualPivot,
      model,
      rig,
      driftGlowL,
      driftGlowR,
      rescueHalo,
      pos: new THREE.Vector3(),
      heading: -Math.PI * 0.75,
      speed: 0,
      velY: 0,
      isAirborne: false,
      onRoad: true,
      smoothUp: new THREE.Vector3(0, 1, 0),
      isDrifting: false,
      driftDir: 0,
      driftTime: 0,
      driftTier: 0,
      ctrBoostGauge: 0,
      ctrComboCount: 0,
      boostTimer: 0,
      boostStrength: 0,
      trickArmed: false,
      trickSpin: 0,
      celebrateTimer: 0,
      invulnTimer: 0,
      rescueTimer: 0,
      rescueDuration: 0.95,
      rescueStart: new THREE.Vector3(),
      rescueEnd: new THREE.Vector3(),
      rescueStartHeading: 0,
      rescueEndHeading: 0,
      lastSafePos: new THREE.Vector3(-67, 2.2, -67),
      lastSafeHeading: -Math.PI * 0.75,
      ...stats,
      visualDriftYaw: 0,
      visualRoll: 0,
      visualPitch: 0,
      wheelSpin: 0,
      steerVisual: 0,
      hopSquash: 0,
      exhaustTimer: 0,
      animTime: 0,
    };
  }

  private placePlayerAtBiomeHub(biomeId: BiomeId, celebrate: boolean): void {
    const spec = BIOMES[biomeId];
    let x = spec.fastTravelPos[0];
    let yHint = spec.fastTravelPos[1];
    let z = spec.fastTravelPos[2];
    let heading = spec.fastTravelHeading;

    // Safeguard: never spawn inside the central Praça da Singularidade monument or in water!
    if (biomeId === 'singularity' && Math.hypot(x, z) < 26) {
      // Place cleanly on the NW section of the central roundabout facing north-west boulevard
      const roundabout = this.roadPaths.find((r) => r.id === 'roundabout_hub');
      if (roundabout && roundabout.pts.length > 0) {
        let bestPt = roundabout.pts[0];
        let bestScore = -Infinity;
        for (const pt of roundabout.pts) {
          // Prefer NW quadrant (negative x, negative z)
          const score = -pt.x - pt.z;
          if (score > bestScore) {
            bestScore = score;
            bestPt = pt;
          }
        }
        x = bestPt.x;
        yHint = bestPt.y;
        z = bestPt.z;
        heading = Math.atan2(-1, -1); // Facing north-west down radial boulevard
      } else {
        x = -67;
        yHint = 2.3;
        z = -67;
        heading = -Math.PI * 0.75;
      }
    }

    const ground = this.world.sampleGround(x, z, yHint + 2.5);
    const p = this.player;
    p.pos.set(x, ground.height, z);
    p.heading = heading;
    p.speed = 0;
    p.velY = 0;
    p.isAirborne = false;
    p.onRoad = ground.onRoad;
    p.smoothUp.copy(ground.normal);
    p.isDrifting = false;
    p.driftDir = 0;
    p.driftTime = 0;
    p.driftTier = 0;
    p.ctrBoostGauge = 0;
    p.ctrComboCount = 0;
    p.boostTimer = 0;
    p.boostStrength = 0;
    p.trickArmed = false;
    p.trickSpin = 0;
    p.rescueTimer = 0;
    p.rescueHalo.visible = false;
    p.visualPivot.visible = true;
    p.lastSafePos.copy(p.pos);
    p.lastSafeHeading = heading;

    this.syncKartTransform(p.root, p.pos, p.heading, p.smoothUp, 1.0);

    if (celebrate) {
      p.celebrateTimer = 1.25;
      p.hopSquash = 0.85;
      this.particles.burst(
        p.pos.clone().add(new THREE.Vector3(0, 1.4, 0)),
        32,
        [spec.color, '#ffd43b', '#00f5ff', '#ffffff'],
        11,
        1.1,
        0.75
      );
    }
  }

  private spawnRoamingRivals(playerRacerId: string): void {
    const others = RACERS.filter((r) => r.id !== playerRacerId);
    const spawnPoints = this.world.getRoadSpawnPoints();
    const ccScale = this.cc === 50 ? 0.88 : this.cc === 100 ? 1.0 : 1.12;

    others.forEach((profile, idx) => {
      const root = new THREE.Group();
      const visualPivot = new THREE.Group();
      root.add(visualPivot);

      const model = this.assets.cloneRacer(profile.id);
      visualPivot.add(model);
      const rig = extractKartRig(model);

      let roadIdx = 0;
      let distAlong = 0;
      let dir: 1 | -1 = idx % 2 === 0 ? 1 : -1;
      let spawnPos = new THREE.Vector3();
      let spawnHeading = 0;

      if (spawnPoints.length > 0 && idx < spawnPoints.length && this.roadPaths.length > 0) {
        const sp = spawnPoints[idx];
        roadIdx = Math.max(0, Math.min(this.roadPaths.length - 1, sp.roadIdx));
        const path = this.roadPaths[roadIdx];
        distAlong = Math.max(0, Math.min(path.totalLen, sp.t * path.totalLen));
        spawnPos.copy(sp.pos);
        spawnHeading = sp.heading;
        // Align direction with spawn heading
        const sampled = this.sampleRoadPath(path, distAlong);
        const headingVec = new THREE.Vector3(Math.sin(spawnHeading), 0, Math.cos(spawnHeading));
        dir = headingVec.dot(sampled.tangent) >= 0 ? 1 : -1;
      } else if (this.roadPaths.length > 0) {
        roadIdx = idx % this.roadPaths.length;
        const path = this.roadPaths[roadIdx];
        const frac = ((idx * 0.23 + 0.12) % 0.86) + 0.07;
        distAlong = frac * path.totalLen;
        const sampled = this.sampleRoadPath(path, distAlong);
        spawnPos.copy(sampled.pos);
        spawnHeading = Math.atan2(sampled.tangent.x * dir, sampled.tangent.z * dir);
      }

      // Ensure rivals don't spawn directly on top of player
      if (spawnPos.distanceTo(this.player.pos) < 26 && this.roadPaths.length > 0) {
        const path = this.roadPaths[roadIdx];
        distAlong = (distAlong + 65) % path.totalLen;
        const sampled = this.sampleRoadPath(path, distAlong);
        spawnPos.copy(sampled.pos);
        spawnHeading = Math.atan2(sampled.tangent.x * dir, sampled.tangent.z * dir);
      }

      const laneOffset = idx % 2 === 0 ? 3.2 : -3.2;
      const ground = this.world.sampleGround(spawnPos.x, spawnPos.z, spawnPos.y + 2);
      spawnPos.y = ground.height;

      const cruiseSpeed = (29 + (profile.stats.speed * 0.85) + (idx % 3) * 2.2) * ccScale;

      const rival: RoamingRival = {
        profile,
        root,
        visualPivot,
        model,
        rig,
        pos: spawnPos,
        heading: spawnHeading,
        speed: cruiseSpeed * 0.85,
        cruiseSpeed,
        smoothUp: ground.normal.clone(),
        roadIdx,
        distAlong,
        dir,
        laneOffset,
        targetLaneOffset: laneOffset,
        laneTimer: 2.5 + Math.random() * 4.0,
        junctionCooldown: 3.0 + Math.random() * 4.0,
        wheelSpin: Math.random() * 10,
        steerVisual: 0,
        visualRoll: 0,
        animTime: Math.random() * 20,
      };

      this.syncKartTransform(rival.root, rival.pos, rival.heading, rival.smoothUp, 1.0);
      this.scene.add(rival.root);
      this.rivals.push(rival);
    });
  }

  private registerInspectHook(): void {
    (window as unknown as Record<string, unknown>).__agiOpenWorldInspect = {
      getState: () => this.getHUDState('openworld'),
      fastTravel: (id: BiomeId) => {
        this.fastTravel(id);
        return this.getHUDState('openworld');
      },
      teleport: (x: number, z: number, heading?: number) => {
        this.teleportPlayer(x, z, heading);
        return this.getHUDState('openworld');
      },
      triggerChallenge: (id: string) => {
        const ok = this.triggerChallengeById(id, true);
        return { started: ok, state: this.getHUDState('openworld') };
      },
    };
  }

  public teleportPlayer(x: number, z: number, heading?: number): void {
    this.cancelActiveChallenge(false);
    const ground = this.world.sampleGround(x, z, 25);
    const p = this.player;
    p.pos.set(x, ground.height, z);
    if (typeof heading === 'number' && isFinite(heading)) {
      p.heading = heading;
    }
    p.speed = 0;
    p.velY = 0;
    p.isAirborne = false;
    p.onRoad = ground.onRoad;
    p.isDrifting = false;
    p.driftTier = 0;
    p.driftTime = 0;
    p.ctrBoostGauge = 0;
    p.boostTimer = 0;
    p.rescueTimer = 0;
    p.rescueHalo.visible = false;
    p.smoothUp.copy(ground.normal);
    if (ground.onRoad && !ground.inWater) {
      p.lastSafePos.copy(p.pos);
      p.lastSafeHeading = p.heading;
    }
    this.syncKartTransform(p.root, p.pos, p.heading, p.smoothUp, 1.0);

    const biome = this.world.getBiomeAt(x, z);
    this.currentBiomeId = biome.id;
    this.applyBiomeAtmosphereImmediate(biome);
    this.switchMusicIfNeeded(biome.music);
    this.snapCameraBehindPlayer();
  }

  public fastTravel(biomeId: BiomeId): void {
    if (!BIOMES[biomeId]) return;
    this.cancelActiveChallenge(false);
    this.placePlayerAtBiomeHub(biomeId, true);

    const spec = BIOMES[biomeId];
    this.currentBiomeId = spec.id;
    this.applyBiomeAtmosphereImmediate(spec);
    this.biomeToast = spec.name;
    this.biomeToastTimer = 3.2;
    this.showBanner(`⚡ ${spec.name.toUpperCase()}`, 2.0);

    this.audio.play2D('item-ready', 0.85, 1.05, 0);
    this.audio.play2D('boost-mini', 0.6, 1.15, 0);
    this.switchMusicIfNeeded(spec.music);
    this.snapCameraBehindPlayer();
  }

  public switchRacer(racerId: string): void {
    const newProf = RACERS.find((r) => r.id === racerId);
    if (!newProf || newProf.id === this.player.profile.id) return;

    const oldProf = this.player.profile;

    // Hot-swap player's Blender kart model right in place!
    this.player.visualPivot.remove(this.player.model);
    const newModel = this.assets.cloneRacer(newProf.id);
    this.player.visualPivot.add(newModel);
    this.player.model = newModel;
    this.player.rig = extractKartRig(newModel);
    this.player.profile = newProf;

    const stats = this.computeStats(newProf);
    this.player.maxSpeedBase = stats.maxSpeedBase;
    this.player.accelBase = stats.accelBase;
    this.player.handlingBase = stats.handlingBase;
    this.player.driftChargeMult = stats.driftChargeMult;
    this.player.hopSquash = 0.9;
    this.player.celebrateTimer = 1.2;

    // Swap any roaming rival that had newProf so there are no duplicate drivers in the world!
    const dupRival = this.rivals.find((r) => r.profile.id === newProf.id);
    if (dupRival) {
      dupRival.visualPivot.remove(dupRival.model);
      const swappedModel = this.assets.cloneRacer(oldProf.id);
      dupRival.visualPivot.add(swappedModel);
      dupRival.model = swappedModel;
      dupRival.rig = extractKartRig(swappedModel);
      dupRival.profile = oldProf;
    }

    this.audio.play2D('ui-confirm', 0.85, 1.05, 0);
    this.particles.burst(
      this.player.pos.clone().add(new THREE.Vector3(0, 1.3, 0)),
      26,
      [newProf.color, '#ffd43b', '#ffffff'],
      10,
      0.95,
      0.65
    );
    this.showBanner(`🏎️ PILOTO: ${newProf.name.toUpperCase()}!`, 1.8);
  }

  public triggerChallengeById(challengeId: string, snapIfFar = false): boolean {
    const spec = P_SWITCH_CHALLENGES.find((c) => c.id === challengeId);
    if (!spec) return false;
    if (this.activeChallenge) {
      this.cancelActiveChallenge(false);
    }
    if (snapIfFar) {
      const dist = Math.hypot(this.player.pos.x - spec.gatePos[0], this.player.pos.z - spec.gatePos[2]);
      if (dist > 45) {
        this.teleportPlayer(spec.gatePos[0], spec.gatePos[2], spec.gateHeading);
      }
    }
    this.startChallenge(spec);
    return true;
  }

  public update(dt: number, input: InputState, lookBack: boolean): void {
    const tNow = performance.now() * 0.001;

    // 1. Update timers
    if (this.bannerTimer > 0) {
      this.bannerTimer = Math.max(0, this.bannerTimer - dt);
      if (this.bannerTimer === 0) this.bannerText = '';
    }
    if (this.biomeToastTimer > 0) {
      this.biomeToastTimer = Math.max(0, this.biomeToastTimer - dt);
      if (this.biomeToastTimer === 0) this.biomeToast = '';
    }
    if (this.boostPadCooldown > 0) this.boostPadCooldown = Math.max(0, this.boostPadCooldown - dt);
    if (this.jumpRampCooldown > 0) this.jumpRampCooldown = Math.max(0, this.jumpRampCooldown - dt);
    if (this.bumpSfxCooldown > 0) this.bumpSfxCooldown = Math.max(0, this.bumpSfxCooldown - dt);
    if (this.challengeCooldown > 0) this.challengeCooldown = Math.max(0, this.challengeCooldown - dt);

    // 2. Animate dynamic world props & collectibles
    this.animateWorldProps(dt, tNow);

    // 3. Update player kart physics & animation
    this.updatePlayer(dt, input);

    // 4. Update all 9 roaming AI rivals & kart-bump interactions
    this.updateRoamingRivals(dt);
    this.resolveKartCollisions();

    // 5. Check AGI Shards & P-Switch Challenges
    this.checkShardPickups();
    this.updateChallenges(dt, tNow);

    // 6. Dynamic biome sky/fog/lighting blending & music
    this.updateBiomeAtmosphere(dt);

    // 7. Particles, smooth chase camera & 3D spatial audio
    this.particles.update(dt);
    this.updateCameraAndAudio(dt, input, lookBack);
  }

  private animateWorldProps(dt: number, tNow: number): void {
    for (const dp of this.world.dynamicProps) {
      if (!dp.obj.visible) continue;
      if (dp.kind === 'spin') {
        dp.obj.rotation.y += dt * dp.speed;
        if (this.shardObjSet.has(dp.obj)) {
          dp.obj.position.y = dp.baseY + Math.sin(tNow * 2.8 + dp.obj.position.x * 0.05) * 0.28;
        }
      } else if (dp.kind === 'turbine') {
        // Wind turbine Rotor_Hub spins around local Y (matching TrackBuilder.ts!)
        dp.obj.rotation.y += dt * dp.speed;
      } else if (dp.kind === 'bob') {
        const phase = dp.obj.position.x * 0.03 + dp.obj.position.z * 0.03;
        const amp = dp.baseY > 25 ? 1.1 : 0.22;
        dp.obj.position.y = dp.baseY + Math.sin(tNow * dp.speed + phase) * amp;
      } else if (dp.kind === 'core') {
        dp.obj.rotation.y += dt * dp.speed;
        if (dp.obj.name.startsWith('Core_Ring_')) {
          dp.obj.rotation.x = Math.sin(tNow * 0.85 + dp.speed * 2) * 0.28;
        }
      }
    }

    // Also spin/bob any visible shard mesh not already tracked in dynamicProps
    for (const [id, mesh] of this.world.shardMeshes.entries()) {
      if (!mesh.visible || this.dynamicPropSet.has(mesh)) continue;
      const baseY = this.shardBaseY.get(id) ?? mesh.position.y;
      mesh.rotation.y += dt * 2.2;
      mesh.position.y = baseY + Math.sin(tNow * 2.9 + mesh.position.x * 0.07) * 0.3;
    }
  }

  private updatePlayer(dt: number, input: InputState): void {
    const p = this.player;
    p.animTime += dt;

    if (p.boostTimer > 0) {
      p.boostTimer = Math.max(0, p.boostTimer - dt);
      if (p.boostTimer === 0) p.boostStrength = 0;
    }
    if (p.hopSquash > 0) p.hopSquash = Math.max(0, p.hopSquash - dt * 5.5);
    if (p.celebrateTimer > 0) p.celebrateTimer = Math.max(0, p.celebrateTimer - dt);
    if (p.invulnTimer > 0) {
      p.invulnTimer = Math.max(0, p.invulnTimer - dt);
      p.visualPivot.visible = p.invulnTimer <= 0 || Math.floor(p.invulnTimer * 16) % 2 === 0;
    } else {
      p.visualPivot.visible = true;
    }

    // Active Drone Rescue sequence
    if (p.rescueTimer > 0) {
      p.rescueTimer = Math.max(0, p.rescueTimer - dt);
      const u = 1 - p.rescueTimer / p.rescueDuration;
      const smoothU = u * u * (3 - 2 * u);
      p.pos.lerpVectors(p.rescueStart, p.rescueEnd, smoothU);
      p.pos.y += Math.sin(u * Math.PI) * 9.5;
      const hDiff = normalizeAngle(p.rescueEndHeading - p.rescueStartHeading);
      p.heading = p.rescueStartHeading + hDiff * smoothU;
      p.rescueHalo.visible = true;
      p.rescueHalo.rotation.z += dt * 6;
      p.smoothUp.lerp(this.tmpVecA.set(0, 1, 0), Math.min(1, dt * 8)).normalize();
      this.syncKartTransform(p.root, p.pos, p.heading, p.smoothUp, 0.35);
      this.updatePlayerVisuals(dt, 0);

      if (p.rescueTimer === 0) {
        p.rescueHalo.visible = false;
        const landed = this.world.sampleGround(p.pos.x, p.pos.z, p.pos.y + 1.5);
        p.pos.y = landed.height;
        p.onRoad = landed.onRoad;
        p.isAirborne = false;
        p.velY = 0;
        p.invulnTimer = 1.8;
        p.hopSquash = 0.72;
        this.audio.play2D('item-ready', 0.65, 1.15, 0);
        this.particles.burst(p.pos.clone().add(new THREE.Vector3(0, 0.8, 0)), 18, ['#00f5ff', '#ffffff', '#ffd43b'], 8, 0.85, 0.45);
      }
      return;
    }

    // Manual rescue trigger (R key)
    if (input.resetJustPressed) {
      this.startDroneRescue();
      return;
    }

    const steerAxis = (input.left ? 1 : 0) - (input.right ? 1 : 0);

    // Hop / Drift / Airborne Stunt Trick Boost
    if (input.driftJustPressed) {
      if (p.isAirborne && p.trickArmed) {
        p.trickArmed = false;
        p.trickSpin = Math.PI * 2;
        p.celebrateTimer = 1.05;
        this.triggerPlayerBoost(1.25, 14.5, 'trick');
      } else if (!p.isAirborne) {
        p.velY = 6.4;
        p.isAirborne = true;
        p.hopSquash = 1.0;
        this.audio.play2D('kart-hop', 0.68, 1.0);

        if (p.speed > 17 && Math.abs(steerAxis) > 0.1) {
          p.isDrifting = true;
          p.driftDir = steerAxis > 0 ? 1 : -1;
          p.driftTime = 0;
          p.driftTier = 0;
          p.ctrBoostGauge = 0;
          p.ctrComboCount = 0;
        }
      }
    }

    // Mario Kart + CTR 3-tier Drift & Chain Boost
    if (p.isDrifting) {
      if (!input.drift || p.speed < 12) {
        if (p.driftTier === 3) this.triggerPlayerBoost(1.6, 15.0, 3);
        else if (p.driftTier === 2) this.triggerPlayerBoost(1.1, 11.5, 2);
        else if (p.driftTier === 1) this.triggerPlayerBoost(0.7, 8.5, 1);
        p.isDrifting = false;
        p.driftTier = 0;
        p.driftTime = 0;
        p.ctrBoostGauge = 0;
        p.ctrComboCount = 0;
      } else if (!p.isAirborne) {
        const intoBonus = steerAxis * p.driftDir > 0 ? 1.32 : 0.74;
        p.driftTime += dt * p.driftChargeMult * intoBonus;
        p.ctrBoostGauge = Math.min(1.0, p.ctrBoostGauge + dt * 0.78 * intoBonus);

        const prevTier = p.driftTier;
        let nextTier: 0 | 1 | 2 | 3 = 0;
        if (p.driftTime >= 2.2) nextTier = 3;
        else if (p.driftTime >= 1.25) nextTier = 2;
        else if (p.driftTime >= 0.5) nextTier = 1;
        p.driftTier = nextTier;
        if (nextTier > prevTier && nextTier !== 0) {
          this.audio.play2D('drift-charge', 0.65, 0.9 + nextTier * 0.16, 0);
        }

        if (input.ctrBoostJustPressed && p.ctrBoostGauge >= 0.68 && p.ctrComboCount < 3) {
          p.ctrComboCount++;
          const tier = Math.min(3, p.ctrComboCount) as 1 | 2 | 3;
          this.triggerPlayerBoost(0.9 + tier * 0.28, 10.0 + tier * 2.2, tier);
          p.ctrBoostGauge = 0.08;
        }
      }
    } else if (input.drift && !p.isAirborne && p.speed > 17 && Math.abs(steerAxis) > 0.1) {
      p.isDrifting = true;
      p.driftDir = steerAxis > 0 ? 1 : -1;
      p.driftTime = 0;
      p.driftTier = 0;
      p.ctrBoostGauge = 0;
      p.ctrComboCount = 0;
    }

    // Acceleration, braking, reverse & surface top speed
    const offroadMult = !p.onRoad && p.boostTimer <= 0 ? 0.78 : 1.0;
    const maxSpd = p.maxSpeedBase * offroadMult + (p.boostTimer > 0 ? p.boostStrength : 0);

    if (input.accel) {
      const accelBoost = p.boostTimer > 0 ? 2.1 : 1.0;
      if (p.speed < 0) {
        p.speed = Math.min(maxSpd, p.speed + 42 * dt);
      } else if (p.speed < maxSpd) {
        p.speed = Math.min(maxSpd, p.speed + p.accelBase * accelBoost * dt);
      } else {
        p.speed = Math.max(maxSpd, p.speed - 14.0 * dt);
      }
    } else if (input.brake) {
      p.speed = Math.max(-15, p.speed - 38 * dt);
    } else {
      if (p.speed > 0) p.speed = Math.max(0, p.speed - 13.0 * dt);
      else p.speed = Math.min(0, p.speed + 18.0 * dt);
    }

    // Crisp 360° Free-Roam Steering
    if (Math.abs(p.speed) > 0.4) {
      const speedFactor = Math.min(1.0, Math.abs(p.speed) / 13.5);
      const revSign = p.speed >= 0 ? 1 : -1;
      const surfaceGrip = p.onRoad || p.boostTimer > 0 ? 1.0 : 0.92;
      if (p.isDrifting) {
        const driftTurn = p.driftDir * 1.24 + steerAxis * 1.18;
        p.heading += driftTurn * p.handlingBase * 0.58 * surfaceGrip * dt;
      } else {
        p.heading += steerAxis * p.handlingBase * speedFactor * revSign * surfaceGrip * dt;
      }
      p.heading = normalizeAngle(p.heading);
    }

    // Horizontal motion
    const moveDir = this.tmpVecA.set(Math.sin(p.heading), 0, Math.cos(p.heading));
    if (p.isDrifting) {
      const sideX = Math.cos(p.heading);
      const sideZ = -Math.sin(p.heading);
      moveDir.x -= sideX * p.driftDir * 0.16;
      moveDir.z -= sideZ * p.driftDir * 0.16;
      moveDir.normalize();
    }
    p.pos.x += moveDir.x * p.speed * dt;
    p.pos.z += moveDir.z * p.speed * dt;

    // Keep player smoothly outside the central Praça da Singularidade monument & 4 plaza fountains
    const distCenterSq = p.pos.x * p.pos.x + p.pos.z * p.pos.z;
    if (distCenterSq < MONUMENT_RADIUS * MONUMENT_RADIUS) {
      const d = Math.max(0.001, Math.sqrt(distCenterSq));
      const nx = p.pos.x / d;
      const nz = p.pos.z / d;
      p.pos.x = nx * MONUMENT_RADIUS;
      p.pos.z = nz * MONUMENT_RADIUS;
      p.speed *= 0.72;
      if (this.bumpSfxCooldown <= 0) {
        this.bumpSfxCooldown = 0.35;
        this.audio.play2D('kart-bump', 0.58, 0.96);
        this.cameraShake = Math.max(this.cameraShake, 0.18);
      }
    } else if (distCenterSq < 60 * 60) {
      for (const [fx, fz, fr] of PLAZA_FOUNTAINS) {
        const dx = p.pos.x - fx;
        const dz = p.pos.z - fz;
        const dSq = dx * dx + dz * dz;
        if (dSq < fr * fr && dSq > 0.0001) {
          const d = Math.sqrt(dSq);
          p.pos.x = fx + (dx / d) * fr;
          p.pos.z = fz + (dz / d) * fr;
          p.speed *= 0.78;
          if (this.bumpSfxCooldown <= 0) {
            this.bumpSfxCooldown = 0.35;
            this.audio.play2D('kart-bump', 0.52, 1.05);
            this.cameraShake = Math.max(this.cameraShake, 0.14);
          }
          break;
        }
      }
    }

    // Sample open-world ground height & road normal
    const ground: GroundSample = this.world.sampleGround(p.pos.x, p.pos.z, p.pos.y);
    p.onRoad = ground.onRoad;

    // Out of bounds or deep water -> gentle Rescue Drone!
    const radialDist = Math.hypot(p.pos.x, p.pos.z);
    if (
      ground.inWater ||
      Math.abs(p.pos.x) > OOB_LIMIT ||
      Math.abs(p.pos.z) > OOB_LIMIT ||
      radialDist > OOB_LIMIT + 15
    ) {
      this.startDroneRescue();
      return;
    }

    // Gravity & smooth terrain / jump-ramp parabolic vertical physics
    if (p.isAirborne) {
      p.velY -= 26.5 * dt;
      p.pos.y += p.velY * dt;
      if (p.pos.y <= ground.height) {
        p.pos.y = ground.height;
        p.velY = 0;
        p.isAirborne = false;
        p.trickArmed = false;
        p.hopSquash = 0.78;
        this.particles.burst(p.pos.clone(), 8, ['#ffffff', '#e2e8f0'], 5.5, 0.55, 0.28);
      }
    } else {
      const drop = p.pos.y - ground.height;
      if (drop > 1.35) {
        // Drove off a high ledge / viaduct edge -> smooth airborne arc!
        p.isAirborne = true;
        p.velY = Math.min(0, -1.5);
        p.trickArmed = drop > 2.2;
      } else {
        // Smooth follow over road hills & bridges
        p.pos.y += (ground.height - p.pos.y) * Math.min(1, dt * 26);
        if (Math.abs(p.pos.y - ground.height) < 0.04) p.pos.y = ground.height;
      }
    }

    // Record last safe paved road location
    if (p.onRoad && !ground.inWater && !p.isAirborne) {
      p.lastSafePos.copy(p.pos);
      p.lastSafeHeading = p.heading;
    }

    // Check Boost Pads & Jump Ramps
    this.checkBoostPadsAndRamps();

    // Align chassis smoothly to ground normal (or world up when airborne)
    const targetUp = p.isAirborne ? this.tmpVecB.set(0, 1, 0) : ground.normal;
    p.smoothUp.lerp(targetUp, Math.min(1, dt * 10)).normalize();
    this.syncKartTransform(p.root, p.pos, p.heading, p.smoothUp, Math.min(1, dt * 14));
    this.updatePlayerVisuals(dt, steerAxis);
  }

  private checkBoostPadsAndRamps(): void {
    const p = this.player;
    if (p.isAirborne) return;

    // 1. Boost pads
    if (this.boostPadCooldown <= 0) {
      for (const pad of this.world.boostPads) {
        const dx = p.pos.x - pad.x;
        const dz = p.pos.z - pad.z;
        const dy = Math.abs(p.pos.y - pad.y);
        if (dy > 3.2) continue;
        const halfSpan = Math.max(pad.length, pad.width) * 0.65;
        if (dx * dx + dz * dz < halfSpan * halfSpan) {
          this.boostPadCooldown = 0.55;
          this.triggerPlayerBoost(1.2, 14.5, 'pad');
          break;
        }
      }
    }

    // 2. Stunt Jump Ramps
    if (this.jumpRampCooldown <= 0 && p.speed > 14) {
      for (const ramp of this.world.jumpRamps) {
        const dx = p.pos.x - ramp.x;
        const dz = p.pos.z - ramp.z;
        const dy = Math.abs(p.pos.y - ramp.y);
        if (dy > 3.6) continue;
        // Transform into ramp local space
        const c = Math.cos(-ramp.heading);
        const s = Math.sin(-ramp.heading);
        const localX = dx * c - dz * s;
        const localZ = dx * s + dz * c;
        if (Math.abs(localX) < ramp.width * 0.58 && Math.abs(localZ) < ramp.length * 0.58) {
          this.jumpRampCooldown = 0.85;
          p.velY = Math.max(12.5, ramp.power);
          p.isAirborne = true;
          p.trickArmed = true;
          p.hopSquash = 0.9;
          p.speed = Math.max(p.speed, p.maxSpeedBase * 0.92);
          this.audio.play2D('boost-pad', 0.72, 1.24);
          this.particles.burst(p.pos.clone(), 16, ['#00f5ff', '#ffd43b', '#ffffff'], 10, 0.9, 0.42);
          break;
        }
      }
    }
  }

  private triggerPlayerBoost(duration: number, strength: number, kind: 1 | 2 | 3 | 'pad' | 'trick'): void {
    const p = this.player;
    p.boostTimer = Math.max(p.boostTimer, duration);
    p.boostStrength = Math.max(p.boostStrength, strength);
    const targetMinSpd = p.maxSpeedBase + strength * 0.72;
    p.speed = Math.max(p.speed, targetMinSpd);

    if (kind === 'pad') {
      this.audio.play2D('boost-pad', 0.86, 1.05);
      this.cameraShake = Math.max(this.cameraShake, 0.24);
    } else if (kind === 'trick') {
      this.audio.play2D('trick-boost', 0.92, 1.05);
      this.audio.play2D('boost-super', 0.74, 1.1);
      this.cameraShake = Math.max(this.cameraShake, 0.26);
      this.showBanner('✨ TRICK BOOST!!', 1.3);
    } else if (kind === 3) {
      p.celebrateTimer = 0.95;
      this.audio.play2D('boost-super', 0.92, 1.15);
      this.cameraShake = Math.max(this.cameraShake, 0.34);
      this.showBanner('🔥 AGI ULTRA TURBO!!', 1.3);
    } else if (kind === 2) {
      this.audio.play2D('boost-super', 0.8, 1.0);
      this.cameraShake = Math.max(this.cameraShake, 0.2);
      this.showBanner('⚡ SUPER TURBO!', 1.05);
    } else {
      this.audio.play2D('boost-mini', 0.82, 1.0);
    }
  }

  private startDroneRescue(): void {
    const p = this.player;
    const nearest = this.findNearestPavedRoadPoint(p.pos.x, p.pos.z);

    p.rescueStart.copy(p.pos);
    p.rescueEnd.copy(nearest.pos);
    p.rescueStartHeading = p.heading;
    p.rescueEndHeading = nearest.heading;
    p.rescueDuration = 0.92;
    p.rescueTimer = p.rescueDuration;
    p.speed = 0;
    p.velY = 0;
    p.isAirborne = false;
    p.isDrifting = false;
    p.driftTier = 0;
    p.driftTime = 0;
    p.ctrBoostGauge = 0;
    p.ctrComboCount = 0;
    p.trickArmed = false;

    this.audio.play2D('ui-cancel', 0.72, 1.15, 0);
    this.audio.play2D('boost-mini', 0.55, 1.25, 0);
    this.particles.burst(p.pos.clone().add(new THREE.Vector3(0, 1.0, 0)), 18, ['#00f5ff', '#38bdf8', '#ffffff'], 9, 0.9, 0.5);
    this.showBanner('🛸 RESGATE DE DRONE!', 1.5);
  }

  private findNearestPavedRoadPoint(x: number, z: number): { pos: THREE.Vector3; heading: number } {
    let bestPos: THREE.Vector3 | null = null;
    let bestHeading = this.player.lastSafeHeading;
    let bestDistSq = Infinity;

    for (const path of this.roadPaths) {
      const n = path.pts.length;
      for (let i = 0; i < n; i++) {
        const pt = path.pts[i];
        const dx = pt.x - x;
        const dz = pt.z - z;
        const dSq = dx * dx + dz * dz;
        if (dSq < bestDistSq) {
          // Verify point isn't inside central monument or underwater
          if (pt.x * pt.x + pt.z * pt.z < 20 * 20) continue;
          bestDistSq = dSq;
          bestPos = pt;
          const next = path.pts[(i + 1) % n];
          const tx = next.x - pt.x;
          const tz = next.z - pt.z;
          if (tx * tx + tz * tz > 0.001) {
            bestHeading = Math.atan2(tx, tz);
          }
        }
      }
    }

    if (bestPos) {
      const g = this.world.sampleGround(bestPos.x, bestPos.z, bestPos.y + 2);
      return { pos: new THREE.Vector3(bestPos.x, g.height, bestPos.z), heading: bestHeading };
    }
    return { pos: this.player.lastSafePos.clone(), heading: this.player.lastSafeHeading };
  }

  private updatePlayerVisuals(dt: number, steerAxis: number): void {
    const p = this.player;
    const t = p.animTime;

    const targetDriftYaw = p.isDrifting ? p.driftDir * 0.4 : 0;
    p.visualDriftYaw += (targetDriftYaw - p.visualDriftYaw) * Math.min(1, dt * 11);

    const targetRoll = (p.isDrifting ? -p.driftDir * 0.16 : -steerAxis * 0.09) * Math.min(1, Math.abs(p.speed) / 28);
    p.visualRoll += (targetRoll - p.visualRoll) * Math.min(1, dt * 10);

    const targetPitch = p.boostTimer > 0 ? -0.1 : p.isAirborne ? -p.velY * 0.018 : 0;
    p.visualPitch += (targetPitch - p.visualPitch) * Math.min(1, dt * 9);

    if (p.trickSpin > 0) p.trickSpin = Math.max(0, p.trickSpin - dt * 10.5);

    p.visualPivot.rotation.set(p.visualPitch, p.visualDriftYaw + p.trickSpin, p.visualRoll);

    const idleBounce = Math.sin(t * 16) * 0.008;
    const sq = Math.sin(p.hopSquash * Math.PI) * 0.16;
    p.visualPivot.scale.set(1 + sq * 0.6, 1 - sq + idleBounce, 1 + sq * 0.4);

    p.wheelSpin += p.speed * dt * 2.4;
    p.steerVisual += (steerAxis * 0.44 - p.steerVisual) * Math.min(1, dt * 14);
    this.animateKartRig(p.rig, p.profile.id, p.wheelSpin, p.steerVisual, p.isDrifting ? p.driftDir : 0, p.speed, p.boostTimer > 0, p.celebrateTimer > 0, t, dt);

    // Drift spark meshes
    const sparkColor =
      p.driftTier === 3 ? '#ff2df7' : p.driftTier === 2 ? '#ff8800' : p.driftTier === 1 ? '#00e5ff' : '#ffffff';
    const showSparks = p.isDrifting && !p.isAirborne && p.speed > 15;
    p.driftGlowL.visible = showSparks;
    p.driftGlowR.visible = showSparks;
    if (showSparks) {
      const s = 0.72 + p.driftTier * 0.45 + Math.random() * 0.35;
      p.driftGlowL.scale.setScalar(s);
      p.driftGlowR.scale.setScalar(s);
      (p.driftGlowL.material as THREE.MeshBasicMaterial).color.set(sparkColor);
      (p.driftGlowR.material as THREE.MeshBasicMaterial).color.set(sparkColor);
    }

    // Particles: drift sparks, exhaust boost flames & playful biome off-road dust/sand!
    p.exhaustTimer += dt;
    if (p.exhaustTimer > 0.028) {
      p.exhaustTimer = 0;

      if (showSparks && p.driftTier > 0) {
        for (const side of [-0.75, 0.75]) {
          const wp = new THREE.Vector3(side, 0.25, -0.95).applyMatrix4(p.visualPivot.matrixWorld);
          this.particles.spawn({
            pos: wp,
            vel: new THREE.Vector3(
              (Math.random() - 0.5) * 4 - p.driftDir * 2.5,
              2.5 + Math.random() * 3.5,
              (Math.random() - 0.5) * 4
            ),
            color: p.driftTier === 3 && Math.random() > 0.5 ? '#fde047' : sparkColor,
            sizeStart: 0.48 + p.driftTier * 0.22,
            sizeEnd: 0.04,
            life: 0.28,
            gravity: -9,
          });
        }
      }

      if (p.boostTimer > 0) {
        const flameCol = p.boostStrength > 13 ? '#00f5ff' : '#ff7b00';
        const fwd = this.getPlayerForward();
        for (const sx of [-0.36, 0.36]) {
          const ep = new THREE.Vector3(sx, 0.62, -1.35).applyMatrix4(p.visualPivot.matrixWorld);
          this.particles.spawn({
            pos: ep,
            vel: fwd
              .clone()
              .multiplyScalar(-9)
              .add(new THREE.Vector3((Math.random() - 0.5) * 2.0, 1.4 + Math.random() * 2, (Math.random() - 0.5) * 2.0)),
            color: Math.random() > 0.4 ? flameCol : '#fff066',
            sizeStart: 1.05,
            sizeEnd: 0.08,
            life: 0.22,
            gravity: 0,
          });
        }
      }

      if (!p.onRoad && !p.isAirborne && p.rescueTimer <= 0 && Math.abs(p.speed) > 9) {
        const dustColor = this.getOffroadDustColor(this.currentBiomeId);
        for (const side of [-0.78, 0.78]) {
          const wp = new THREE.Vector3(side, 0.18, -1.05).applyMatrix4(p.visualPivot.matrixWorld);
          this.particles.spawn({
            pos: wp,
            vel: new THREE.Vector3((Math.random() - 0.5) * 3.2, 1.8 + Math.random() * 2.2, (Math.random() - 0.5) * 3.2),
            color: dustColor,
            sizeStart: 0.62,
            sizeEnd: 1.15,
            life: 0.38,
            gravity: -3.5,
          });
        }
      }
    }
  }

  private getOffroadDustColor(biomeId: BiomeId): string {
    switch (biomeId) {
      case 'sunway':
        return Math.random() > 0.5 ? '#fde68a' : '#f5d08a';
      case 'tokens':
        return Math.random() > 0.5 ? '#f59e0b' : '#fcd34d';
      case 'alignment':
        return Math.random() > 0.5 ? '#d97745' : '#ea580c';
      case 'blackwell':
      case 'spaceport':
        return Math.random() > 0.5 ? '#94a3b8' : '#38bdf8';
      default:
        return Math.random() > 0.5 ? '#86efac' : '#bef264';
    }
  }

  private animateKartRig(
    rig: KartRigParts,
    racerId: string,
    wheelSpin: number,
    steerVisual: number,
    driftDir: number,
    speed: number,
    boosting: boolean,
    celebrating: boolean,
    t: number,
    dt: number
  ): void {
    if (rig.wheelFL) {
      rig.wheelFL.rotation.x = wheelSpin;
      rig.wheelFL.rotation.y = steerVisual;
    }
    if (rig.wheelFR) {
      rig.wheelFR.rotation.x = wheelSpin;
      rig.wheelFR.rotation.y = steerVisual;
    }
    if (rig.wheelRL) rig.wheelRL.rotation.x = wheelSpin;
    if (rig.wheelRR) rig.wheelRR.rotation.x = wheelSpin;
    if (rig.steerWheel) rig.steerWheel.rotation.z = steerVisual * 1.4;

    if (rig.driverBody) {
      const leanTarget = (driftDir !== 0 ? -driftDir * 0.24 : -steerVisual * 0.32) * Math.min(1, Math.abs(speed) / 25);
      rig.driverBody.rotation.y = leanTarget;
      rig.driverBody.rotation.x = boosting ? 0.16 : Math.sin(t * 7) * 0.03;
    }
    if (rig.driverHead) {
      if (celebrating) {
        rig.driverHead.rotation.x = Math.sin(t * 14) * 0.22;
        rig.driverHead.rotation.y = Math.sin(t * 7) * 0.28;
      } else {
        rig.driverHead.rotation.y = steerVisual * 0.72;
        rig.driverHead.rotation.x = boosting ? -0.15 : Math.sin(t * 9) * 0.04;
      }
    }
    if (rig.armL && rig.armR) {
      if (celebrating) {
        const pump = Math.sin(t * 16) * 0.35;
        rig.armL.rotation.x = -1.65 + pump;
        rig.armR.rotation.x = -1.65 - pump;
      } else {
        rig.armL.rotation.x = -steerVisual * 0.22;
        rig.armR.rotation.x = steerVisual * 0.22;
      }
    }

    for (const fan of rig.fans) {
      fan.rotation.y += dt * (8 + Math.abs(speed) * 0.55 + (boosting ? 22 : 0));
    }
    if (rig.specialProp) {
      if (racerId === 'tibo') {
        rig.specialProp.position.y = 1.1 + Math.sin(t * 4.5) * 0.07;
        rig.specialProp.rotation.y = t * 1.6;
      } else {
        rig.specialProp.rotation.y += dt * (boosting ? 6.5 : 1.9);
      }
    }
  }

  private updateRoamingRivals(dt: number): void {
    if (this.roadPaths.length === 0) return;

    for (const r of this.rivals) {
      r.animTime += dt;
      if (r.junctionCooldown > 0) r.junctionCooldown = Math.max(0, r.junctionCooldown - dt);

      r.laneTimer -= dt;
      if (r.laneTimer <= 0) {
        r.laneTimer = 2.8 + Math.random() * 4.0;
        r.targetLaneOffset = (Math.random() * 2 - 1) * 4.4;
      }

      // Gently weave around the player kart when nearby!
      const dxP = this.player.pos.x - r.pos.x;
      const dzP = this.player.pos.z - r.pos.z;
      const distPSq = dxP * dxP + dzP * dzP;
      let desiredLane = r.targetLaneOffset;
      if (distPSq < 18 * 18) {
        const fwdX = Math.sin(r.heading);
        const fwdZ = Math.cos(r.heading);
        const rightX = Math.cos(r.heading);
        const rightZ = -Math.sin(r.heading);
        const along = dxP * fwdX + dzP * fwdZ;
        if (along > -2 && along < 16) {
          const lat = dxP * rightX + dzP * rightZ;
          desiredLane = lat >= 0 ? -4.8 : 4.8;
        }
      }
      r.laneOffset += (desiredLane - r.laneOffset) * Math.min(1, dt * 3.2);

      // Advance smoothly along road polyline
      let path = this.roadPaths[r.roadIdx];
      r.speed += (r.cruiseSpeed - r.speed) * Math.min(1, dt * 2.5);
      r.distAlong += r.dir * r.speed * dt;

      // Handle junctions cleanly
      if (path.closed) {
        r.distAlong = ((r.distAlong % path.totalLen) + path.totalLen) % path.totalLen;
        if (r.junctionCooldown <= 0 && path.midJunctions.length > 0) {
          for (const j of path.midJunctions) {
            const diff = Math.abs(r.distAlong - j.atDist);
            if (diff < 10) {
              r.junctionCooldown = 7.0;
              if (Math.random() < 0.28) {
                r.roadIdx = j.targetRoadIdx;
                r.distAlong = j.targetDist;
                const nextPath = this.roadPaths[r.roadIdx];
                r.dir = j.targetDist < nextPath.totalLen * 0.5 ? 1 : -1;
                path = nextPath;
              }
              break;
            }
          }
        }
      } else {
        // Open radial road -> seamlessly merge onto roundabout or outer ring at either end!
        if (r.dir === 1 && r.distAlong >= path.totalLen - 8) {
          if (path.endJunction) {
            r.roadIdx = path.endJunction.targetRoadIdx;
            r.distAlong = path.endJunction.targetDist;
            path = this.roadPaths[r.roadIdx];
            const s = this.sampleRoadPath(path, r.distAlong);
            const hVecX = Math.sin(r.heading);
            const hVecZ = Math.cos(r.heading);
            r.dir = hVecX * s.tangent.x + hVecZ * s.tangent.z >= 0 ? 1 : -1;
            r.junctionCooldown = 6.0;
          } else {
            r.dir = -1;
            r.distAlong = path.totalLen - 8;
          }
        } else if (r.dir === -1 && r.distAlong <= 8) {
          if (path.startJunction) {
            r.roadIdx = path.startJunction.targetRoadIdx;
            r.distAlong = path.startJunction.targetDist;
            path = this.roadPaths[r.roadIdx];
            const s = this.sampleRoadPath(path, r.distAlong);
            const hVecX = Math.sin(r.heading);
            const hVecZ = Math.cos(r.heading);
            r.dir = hVecX * s.tangent.x + hVecZ * s.tangent.z >= 0 ? 1 : -1;
            r.junctionCooldown = 6.0;
          } else {
            r.dir = 1;
            r.distAlong = 8;
          }
        }
      }

      // Compute smooth lookahead point on current polyline
      const lookDist = r.distAlong + r.dir * 16;
      const sample = this.sampleRoadPath(path, lookDist);
      const targetX = sample.pos.x + sample.right.x * r.laneOffset * r.dir;
      const targetZ = sample.pos.z + sample.right.z * r.laneOffset * r.dir;

      const toX = targetX - r.pos.x;
      const toZ = targetZ - r.pos.z;
      const targetYaw = Math.atan2(toX, toZ);
      const err = normalizeAngle(targetYaw - r.heading);
      r.heading = normalizeAngle(r.heading + err * Math.min(1, dt * 5.6));

      r.pos.x += Math.sin(r.heading) * r.speed * dt;
      r.pos.z += Math.cos(r.heading) * r.speed * dt;

      // Pull gently if kart drifted far from road anchor (after bump/junction)
      const anchor = this.sampleRoadPath(path, r.distAlong);
      const driftDist = Math.hypot(r.pos.x - anchor.pos.x, r.pos.z - anchor.pos.z);
      if (driftDist > 26) {
        r.pos.x += (anchor.pos.x - r.pos.x) * Math.min(1, dt * 3.5);
        r.pos.z += (anchor.pos.z - r.pos.z) * Math.min(1, dt * 3.5);
      }

      const g = this.world.sampleGround(r.pos.x, r.pos.z, r.pos.y + 1.5);
      r.pos.y += (g.height - r.pos.y) * Math.min(1, dt * 20);
      r.smoothUp.lerp(g.normal, Math.min(1, dt * 8)).normalize();

      this.syncKartTransform(r.root, r.pos, r.heading, r.smoothUp, Math.min(1, dt * 10));

      const steerInput = Math.max(-1, Math.min(1, err * 2.2));
      r.wheelSpin += r.speed * dt * 2.4;
      r.steerVisual += (steerInput * 0.44 - r.steerVisual) * Math.min(1, dt * 10);
      r.visualRoll += (-steerInput * 0.09 - r.visualRoll) * Math.min(1, dt * 8);
      r.visualPivot.rotation.set(0, 0, r.visualRoll);

      this.animateKartRig(r.rig, r.profile.id, r.wheelSpin, r.steerVisual, 0, r.speed, false, false, r.animTime, dt);
    }
  }

  private resolveKartCollisions(): void {
    const minDist = 2.4;
    const minDistSq = minDist * minDist;
    const p = this.player;

    // Player vs Roaming Rivals
    if (p.rescueTimer <= 0) {
      for (const r of this.rivals) {
        const dx = r.pos.x - p.pos.x;
        const dz = r.pos.z - p.pos.z;
        const dy = Math.abs(r.pos.y - p.pos.y);
        const distSq = dx * dx + dz * dz;
        if (distSq < minDistSq && distSq > 0.0001 && dy < 2.0) {
          const dist = Math.sqrt(distSq);
          const nx = dx / dist;
          const nz = dz / dist;
          const push = (minDist - dist) * 0.55;
          p.pos.x -= nx * push;
          p.pos.z -= nz * push;
          r.pos.x += nx * push;
          r.pos.z += nz * push;

          if (this.bumpSfxCooldown <= 0) {
            this.bumpSfxCooldown = 0.28;
            this.audio.play2D('kart-bump', 0.58, 1.0);
            this.cameraShake = Math.max(this.cameraShake, 0.16);
          }
        }
      }
    }

    // Rival vs Rival gentle separation
    for (let i = 0; i < this.rivals.length; i++) {
      for (let j = i + 1; j < this.rivals.length; j++) {
        const a = this.rivals[i];
        const b = this.rivals[j];
        const dx = b.pos.x - a.pos.x;
        const dz = b.pos.z - a.pos.z;
        const distSq = dx * dx + dz * dz;
        if (distSq < minDistSq && distSq > 0.0001 && Math.abs(b.pos.y - a.pos.y) < 2.0) {
          const dist = Math.sqrt(distSq);
          const nx = dx / dist;
          const nz = dz / dist;
          const push = (minDist - dist) * 0.5;
          a.pos.x -= nx * push;
          a.pos.z -= nz * push;
          b.pos.x += nx * push;
          b.pos.z += nz * push;
        }
      }
    }
  }

  private checkShardPickups(): void {
    const p = this.player;
    if (p.rescueTimer > 0) return;

    for (const shard of WORLD_SHARDS) {
      if (this.collectedShards.has(shard.id)) continue;
      const dx = p.pos.x - shard.pos[0];
      const dz = p.pos.z - shard.pos[2];
      const dy = p.pos.y - shard.pos[1];
      if (dx * dx + dz * dz < 4.0 * 4.0 && Math.abs(dy) < 4.2) {
        this.collectedShards.add(shard.id);
        saveSet(SHARDS_STORAGE_KEY, this.collectedShards);

        const mesh = this.world.shardMeshes.get(shard.id);
        if (mesh) mesh.visible = false;

        p.celebrateTimer = 1.2;
        this.particles.burst(
          new THREE.Vector3(shard.pos[0], shard.pos[1] + 1.2, shard.pos[2]),
          30,
          ['#ffd43b', '#00f5ff', '#ffffff', '#ff9f1c'],
          12,
          1.15,
          0.78
        );

        const total = WORLD_SHARDS.length;
        const count = this.collectedShards.size;
        if (count === total) {
          this.audio.play2D('victory-chime', 0.95, 1.0, 0);
          this.showBanner(`🌟 TODOS OS ${total} FRAGMENTOS AGI COLETADOS!!`, 4.0);
        } else if (count % 5 === 0) {
          this.audio.play2D('victory-chime', 0.78, 1.08, 0);
          this.showBanner(`★ FRAGMENTO AGI ${count}/${total}!`, 2.2);
        } else {
          this.audio.play2D('token-coin', 0.88, 1.0 + (count % 6) * 0.04, 0);
          this.showBanner(`★ FRAGMENTO AGI (${count}/${total})`, 1.8);
        }
      }
    }
  }

  private updateChallenges(dt: number, tNow: number): void {
    const p = this.player;

    // 1. Trigger a P-Switch Gate when no challenge is active
    if (!this.activeChallenge) {
      this.guideArrow.visible = false;
      if (this.challengeCooldown <= 0 && p.rescueTimer <= 0) {
        for (const ch of P_SWITCH_CHALLENGES) {
          const dx = p.pos.x - ch.gatePos[0];
          const dz = p.pos.z - ch.gatePos[2];
          const dy = Math.abs(p.pos.y - ch.gatePos[1]);
          if (dx * dx + dz * dz < 7.0 * 7.0 && dy < 5.5) {
            this.startChallenge(ch);
            break;
          }
        }
      }
      return;
    }

    // 2. Update active challenge timer, target animations & collection checks
    const ac = this.activeChallenge;
    ac.timeLeft = Math.max(0, ac.timeLeft - dt);

    let nearestDistSq = Infinity;
    let nearestPos: THREE.Vector3 | null = null;

    for (const item of ac.targetMeshes) {
      if (ac.collected.has(item.index)) continue;

      // Animate target beacon
      if (ac.spec.kind === 'coins') {
        item.obj.rotation.y += dt * 3.4;
        item.obj.position.y = item.baseY + Math.sin(tNow * 3.8 + item.index) * 0.35;
      } else if (ac.spec.kind === 'rings') {
        item.obj.position.y = item.baseY + Math.sin(tNow * 2.5 + item.index) * 0.25;
        const pulse = 1 + Math.sin(tNow * 6 + item.index) * 0.06;
        item.obj.scale.setScalar(pulse);
      } else {
        item.obj.rotation.y += dt * 2.1;
      }

      // Check pickup radius
      const dx = p.pos.x - item.pos.x;
      const dy = p.pos.y + 0.8 - item.pos.y;
      const dz = p.pos.z - item.pos.z;
      const horizSq = dx * dx + dz * dz;
      const dist3DSq = horizSq + dy * dy;

      let hit = false;
      if (ac.spec.kind === 'coins') {
        hit = horizSq < 4.5 * 4.5 && Math.abs(dy) < 4.5;
      } else if (ac.spec.kind === 'rings') {
        hit = dist3DSq < 5.6 * 5.6;
      } else {
        hit = horizSq < 6.5 * 6.5 && Math.abs(dy) < 9.0;
      }

      if (hit) {
        ac.collected.add(item.index);
        item.obj.visible = false;
        this.particles.burst(
          item.pos.clone().add(new THREE.Vector3(0, 1.0, 0)),
          22,
          ['#38bdf8', '#ffd43b', '#ff2d95', '#ffffff'],
          11,
          1.0,
          0.55
        );
        this.audio.play2D('token-coin', 0.86, 0.98 + ac.collected.size * 0.055, 0);
      } else if (horizSq < nearestDistSq) {
        nearestDistSq = horizSq;
        nearestPos = item.pos;
      }
    }

    // Update floating guide arrow above player pointing smoothly toward next target
    if (nearestPos) {
      this.guideArrow.visible = true;
      this.guideArrow.position.set(p.pos.x, p.pos.y + 2.85 + Math.sin(tNow * 5) * 0.16, p.pos.z);
      const yaw = Math.atan2(nearestPos.x - p.pos.x, nearestPos.z - p.pos.z);
      this.guideArrow.rotation.set(0, yaw, 0);
    } else {
      this.guideArrow.visible = false;
    }

    // 3. Check victory or timeout
    if (ac.collected.size >= ac.spec.targets.length) {
      this.completedChallenges.add(ac.spec.id);
      saveSet(CHALLENGES_STORAGE_KEY, this.completedChallenges);
      p.celebrateTimer = 2.0;
      this.particles.burst(
        p.pos.clone().add(new THREE.Vector3(0, 2.0, 0)),
        48,
        ['#ffd43b', '#00f5ff', '#ff2d95', '#76b900', '#ffffff'],
        14,
        1.25,
        1.1
      );
      this.audio.play2D('victory-chime', 0.96, 1.0, 0);
      this.showBanner('🏆 Desafio Concluído!', 3.5);
      this.cancelActiveChallenge(true);
      this.challengeCooldown = 4.0;
      return;
    }

    if (ac.timeLeft <= 0) {
      this.audio.play2D('ui-cancel', 0.85, 0.92, 0);
      this.showBanner('⏱️ Tempo esgotado! Tente de novo', 3.0);
      this.cancelActiveChallenge(true);
      this.challengeCooldown = 3.0;
    }
  }

  private startChallenge(spec: PSwitchChallengeSpec): void {
    const targetGroup = new THREE.Group();
    const targetMeshes: { index: number; pos: THREE.Vector3; obj: THREE.Object3D; baseY: number }[] = [];

    spec.targets.forEach((coords, i) => {
      const ground = this.world.sampleGround(coords[0], coords[2], coords[1] + 2);
      const baseY =
        spec.kind === 'rings'
          ? Math.max(coords[1], ground.height + 2.35)
          : spec.kind === 'coins'
          ? Math.max(coords[1], ground.height + 1.35)
          : ground.height;

      const nextCoords = spec.targets[Math.min(i + 1, spec.targets.length - 1)];
      const prevCoords = spec.targets[Math.max(0, i - 1)];
      const dirX = nextCoords[0] - prevCoords[0];
      const dirZ = nextCoords[2] - prevCoords[2];
      const yaw = dirX * dirX + dirZ * dirZ > 0.01 ? Math.atan2(dirX, dirZ) : 0;

      const obj = this.buildChallengeTargetMesh(spec.kind, yaw);
      obj.position.set(coords[0], baseY, coords[2]);
      targetGroup.add(obj);
      targetMeshes.push({ index: i, pos: new THREE.Vector3(coords[0], baseY, coords[2]), obj, baseY });
    });

    this.scene.add(targetGroup);
    this.activeChallenge = {
      spec,
      timeLeft: spec.timeLimit,
      collected: new Set<number>(),
      targetGroup,
      targetMeshes,
    };

    this.audio.play2D('lap-chime', 0.9, 1.08, 0);
    this.particles.burst(
      new THREE.Vector3(spec.gatePos[0], spec.gatePos[1] + 2.4, spec.gatePos[2]),
      26,
      ['#38bdf8', '#2563eb', '#ffd43b', '#ffffff'],
      11,
      1.05,
      0.65
    );
    this.showBanner(`⚡ ${spec.title.toUpperCase()}!`, 2.5);
    this.switchMusicIfNeeded('neon');
  }

  private buildChallengeTargetMesh(kind: PSwitchChallengeSpec['kind'], yaw: number): THREE.Object3D {
    const g = new THREE.Group();

    if (kind === 'coins') {
      // Glowing Mario Kart World Blue Challenge Coin + halo ring
      const disc = new THREE.Mesh(
        new THREE.CylinderGeometry(1.15, 1.15, 0.28, 22),
        new THREE.MeshStandardMaterial({
          color: '#38bdf8',
          emissive: '#0284c7',
          emissiveIntensity: 1.5,
          roughness: 0.2,
          metalness: 0.45,
        })
      );
      disc.rotation.x = Math.PI / 2;
      g.add(disc);

      const rim = new THREE.Mesh(
        new THREE.TorusGeometry(1.38, 0.14, 10, 26),
        new THREE.MeshStandardMaterial({
          color: '#ffd43b',
          emissive: '#f59e0b',
          emissiveIntensity: 1.6,
        })
      );
      g.add(rim);
      return g;
    }

    if (kind === 'rings') {
      // Glowing Neon Aerial Ring
      const torus = new THREE.Mesh(
        new THREE.TorusGeometry(3.4, 0.3, 12, 32),
        new THREE.MeshStandardMaterial({
          color: '#00f5ff',
          emissive: '#00d4ff',
          emissiveIntensity: 2.0,
          roughness: 0.18,
        })
      );
      g.add(torus);

      const inner = new THREE.Mesh(
        new THREE.RingGeometry(2.3, 3.1, 28),
        new THREE.MeshBasicMaterial({
          color: '#ff2d95',
          transparent: true,
          opacity: 0.36,
          side: THREE.DoubleSide,
        })
      );
      g.add(inner);
      g.rotation.y = yaw;
      return g;
    }

    // 'checkpoints' -> Tall Holographic Checkpoint Beacon
    const beam = new THREE.Mesh(
      new THREE.CylinderGeometry(1.1, 2.3, 17, 16, 1, true),
      new THREE.MeshBasicMaterial({
        color: '#00f5ff',
        transparent: true,
        opacity: 0.34,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    beam.position.y = 8.5;
    g.add(beam);

    const baseRing = new THREE.Mesh(
      new THREE.TorusGeometry(3.6, 0.24, 10, 32),
      new THREE.MeshStandardMaterial({
        color: '#ffd43b',
        emissive: '#f59e0b',
        emissiveIntensity: 2.0,
      })
    );
    baseRing.rotation.x = Math.PI / 2;
    baseRing.position.y = 0.45;
    g.add(baseRing);

    const crystal = new THREE.Mesh(
      new THREE.OctahedronGeometry(1.15, 0),
      new THREE.MeshStandardMaterial({
        color: '#ffd43b',
        emissive: '#00f5ff',
        emissiveIntensity: 1.8,
      })
    );
    crystal.position.y = 4.2;
    g.add(crystal);

    return g;
  }

  private cancelActiveChallenge(restoreBiomeMusic: boolean): void {
    if (this.activeChallenge) {
      this.scene.remove(this.activeChallenge.targetGroup);
      this.disposeObject3D(this.activeChallenge.targetGroup);
      this.activeChallenge = null;
    }
    this.guideArrow.visible = false;
    if (restoreBiomeMusic) {
      const biome = BIOMES[this.currentBiomeId];
      if (biome) this.switchMusicIfNeeded(biome.music);
    }
  }

  private updateBiomeAtmosphere(dt: number): void {
    const biome = this.world.getBiomeAt(this.player.pos.x, this.player.pos.z);
    const lerpT = Math.min(1, dt * 1.85);

    this.world.skyUniforms.topColor.value.lerp(this.tmpColorA.set(biome.sky.top), lerpT);
    this.world.skyUniforms.midColor.value.lerp(this.tmpColorA.set(biome.sky.mid), lerpT);
    this.world.skyUniforms.bottomColor.value.lerp(this.tmpColorA.set(biome.sky.horizon), lerpT);

    this.worldFog.color.lerp(this.tmpColorA.set(biome.sky.fog), lerpT);
    this.worldFog.density += (biome.sky.fogDensity - this.worldFog.density) * lerpT;

    this.dirLight.color.lerp(this.tmpColorA.set(biome.sky.sunColor), lerpT);
    this.hemiLight.color.lerp(this.tmpColorA.set(biome.sky.hemiSky), lerpT);
    this.hemiLight.groundColor.lerp(this.tmpColorA.set(biome.sky.hemiGround), lerpT);

    // Keep sky dome centered on the player so the horizon never clips anywhere in the 1,560m world
    this.world.skyDome.position.set(this.player.pos.x, 0, this.player.pos.z);

    if (biome.id !== this.currentBiomeId) {
      this.currentBiomeId = biome.id;
      this.biomeToast = biome.name;
      this.biomeToastTimer = 3.2;
      if (!this.activeChallenge) {
        this.switchMusicIfNeeded(biome.music);
      }
    }
  }

  private applyBiomeAtmosphereImmediate(biome: BiomeSpec): void {
    this.world.skyUniforms.topColor.value.set(biome.sky.top);
    this.world.skyUniforms.midColor.value.set(biome.sky.mid);
    this.world.skyUniforms.bottomColor.value.set(biome.sky.horizon);

    this.worldFog.color.set(biome.sky.fog);
    this.worldFog.density = biome.sky.fogDensity;

    this.dirLight.color.set(biome.sky.sunColor);
    this.dirLight.intensity = biome.music === 'neon' ? 2.35 : 2.25;
    this.hemiLight.color.set(biome.sky.hemiSky);
    this.hemiLight.groundColor.set(biome.sky.hemiGround);
    this.hemiLight.intensity = biome.music === 'neon' ? 1.55 : 1.25;

    this.world.skyDome.position.set(this.player.pos.x, 0, this.player.pos.z);
  }

  private switchMusicIfNeeded(track: MusicTrackId): void {
    if (this.activeMusicTrack === track) return;
    this.activeMusicTrack = track;
    this.audio.playMusic(track);
  }

  private getPlayerForward(): THREE.Vector3 {
    return new THREE.Vector3(Math.sin(this.player.heading), 0, Math.cos(this.player.heading));
  }

  private snapCameraBehindPlayer(): void {
    const p = this.player;
    const fwd = this.getPlayerForward();
    this.cameraPosSmooth.copy(p.pos).addScaledVector(fwd, -8.8).add(new THREE.Vector3(0, 4.3, 0));
    this.cameraLookSmooth.copy(p.pos).addScaledVector(fwd, 11).add(new THREE.Vector3(0, 1.6, 0));
    this.camera.position.copy(this.cameraPosSmooth);
    this.camera.lookAt(this.cameraLookSmooth);
    this.camera.fov = 62;
    this.camera.updateProjectionMatrix();

    this.dirLight.position.set(p.pos.x + 85, p.pos.y + 115, p.pos.z - 75);
    this.dirLight.target.position.copy(p.pos);
    this.dirLight.target.updateMatrixWorld();
  }

  private updateCameraAndAudio(dt: number, input: InputState, lookBack: boolean): void {
    const p = this.player;
    const fwd = this.getPlayerForward();
    const right = new THREE.Vector3(Math.cos(p.heading), 0, -Math.sin(p.heading));

    const dist = lookBack ? -9.5 : 8.8 + (p.boostTimer > 0 ? 1.8 : 0);
    const driftSwing = p.isDrifting ? -p.driftDir * 1.45 : 0;
    const desiredPos = p.pos
      .clone()
      .addScaledVector(fwd, -dist)
      .addScaledVector(right, driftSwing)
      .add(new THREE.Vector3(0, 4.3 + (p.isAirborne || p.rescueTimer > 0 ? 0.8 : 0), 0));

    // Prevent camera from dipping below terrain height
    const camGround = this.world.sampleGround(desiredPos.x, desiredPos.z, desiredPos.y);
    if (desiredPos.y < camGround.height + 1.5) {
      desiredPos.y = camGround.height + 1.5;
    }

    const lookTarget = p.pos
      .clone()
      .addScaledVector(fwd, lookBack ? -12 : 11.5)
      .add(new THREE.Vector3(0, 1.65, 0));

    this.cameraPosSmooth.lerp(desiredPos, Math.min(1, dt * 9.5));
    this.cameraLookSmooth.lerp(lookTarget, Math.min(1, dt * 12.0));

    const targetFov = p.boostTimer > 0 ? 74 : 62 + Math.min(7, (Math.abs(p.speed) / 55) * 6);
    this.camera.fov += (targetFov - this.camera.fov) * Math.min(1, dt * 7);
    this.camera.updateProjectionMatrix();

    const shakeOff = this.tmpVecC.set(0, 0, 0);
    if (this.cameraShake > 0) {
      this.cameraShake = Math.max(0, this.cameraShake - dt * 1.8);
      shakeOff.set(
        (Math.random() - 0.5) * this.cameraShake * 0.9,
        (Math.random() - 0.5) * this.cameraShake * 0.9,
        0
      );
    }

    this.camera.position.copy(this.cameraPosSmooth).add(shakeOff);
    this.camera.lookAt(this.cameraLookSmooth);

    // Follow shadows tightly around the player kart
    this.dirLight.position.set(p.pos.x + 85, p.pos.y + 115, p.pos.z - 75);
    this.dirLight.target.position.copy(p.pos);
    this.dirLight.target.updateMatrixWorld();

    // Update 3D spatial audio + 3 nearest roaming rivals!
    const camFwd = new THREE.Vector3(0, 0, -1).applyQuaternion(this.camera.quaternion).normalize();
    const camUp = new THREE.Vector3(0, 1, 0).applyQuaternion(this.camera.quaternion).normalize();
    const nearestRivals = this.rivals
      .map((r) => ({ pos: r.pos, speedRatio: r.speed / 48, dist: r.pos.distanceTo(p.pos) }))
      .sort((a, b) => a.dist - b.dist)
      .slice(0, 3);

    this.audio.updateRaceAudio({
      cameraPos: this.camera.position,
      cameraForward: camFwd,
      cameraUp: camUp,
      playerSpeedRatio: Math.abs(p.speed) / 48,
      playerThrottle: input.accel ? 1 : 0,
      isBoosting: p.boostTimer > 0,
      isDrifting: p.isDrifting,
      driftCharge: p.driftTier,
      isOffroad: !p.onRoad,
      isAirborne: p.isAirborne || p.rescueTimer > 0,
      nearestRivals,
    });
  }

  private syncKartTransform(
    root: THREE.Group,
    pos: THREE.Vector3,
    heading: number,
    up: THREE.Vector3,
    slerpAlpha: number
  ): void {
    root.position.copy(pos);
    const fwd = this.tmpVecA.set(Math.sin(heading), 0, Math.cos(heading));
    const right = this.tmpVecB.crossVectors(up, fwd);
    if (right.lengthSq() < 0.0001) right.set(1, 0, 0);
    else right.normalize();
    const orthoFwd = this.tmpVecC.crossVectors(right, up).normalize();
    this.tmpMat.makeBasis(right, up, orthoFwd);
    this.tmpQuat.setFromRotationMatrix(this.tmpMat);
    if (slerpAlpha >= 0.999) root.quaternion.copy(this.tmpQuat);
    else root.quaternion.slerp(this.tmpQuat, slerpAlpha);
  }

  private showBanner(text: string, duration = 2.0): void {
    this.bannerText = text;
    this.bannerTimer = duration;
  }

  public getHUDState(mode: 'openworld' | 'paused'): OpenWorldHUDState {
    const p = this.player;
    const biome = BIOMES[this.currentBiomeId] ?? BIOME_LIST[0];

    return {
      mode,
      biomeId: biome.id,
      biomeName: biome.name,
      biomeSubtitle: biome.subtitle,
      biomeColor: biome.color,
      biomeToast: this.biomeToast,
      speedKmh: Math.round(Math.abs(p.speed) * 3.85),
      onRoad: p.onRoad,
      isDrifting: p.isDrifting,
      driftTier: p.driftTier,
      ctrBoostGauge: p.ctrBoostGauge,
      ctrCombo: p.ctrComboCount,
      isBoosting: p.boostTimer > 0,
      trickArmed: p.trickArmed,
      playerX: p.pos.x,
      playerZ: p.pos.z,
      playerHeading: p.heading,
      worldHalfSize: OPEN_WORLD_SIZE * 0.5,
      shardsCollected: this.collectedShards.size,
      shardsTotal: WORLD_SHARDS.length,
      collectedShardIds: [...this.collectedShards],
      challengesCompleted: this.completedChallenges.size,
      challengesTotal: P_SWITCH_CHALLENGES.length,
      completedChallengeIds: [...this.completedChallenges],
      activeChallenge: this.activeChallenge
        ? {
            id: this.activeChallenge.spec.id,
            title: this.activeChallenge.spec.title,
            timeLeft: this.activeChallenge.timeLeft,
            timeLimit: this.activeChallenge.spec.timeLimit,
            progress: this.activeChallenge.collected.size,
            total: this.activeChallenge.spec.targets.length,
          }
        : null,
      bannerText: this.bannerText,
      roadPolylines: this.hudRoadPolylines,
      rivals: this.rivals.map((r) => ({
        x: r.pos.x,
        z: r.pos.z,
        color: r.profile.color,
        name: r.profile.name,
      })),
      shards: WORLD_SHARDS.map((s) => ({
        id: s.id,
        x: s.pos[0],
        z: s.pos[2],
        collected: this.collectedShards.has(s.id),
      })),
      challenges: P_SWITCH_CHALLENGES.map((c) => ({
        id: c.id,
        biomeId: c.biomeId,
        title: c.title,
        x: c.gatePos[0],
        z: c.gatePos[2],
        completed: this.completedChallenges.has(c.id),
      })),
      biomes: this.hudBiomes,
    };
  }

  private disposeObject3D(obj: THREE.Object3D): void {
    obj.traverse((child) => {
      const mesh = child as THREE.Mesh;
      if (mesh.isMesh) {
        mesh.geometry?.dispose();
        if (Array.isArray(mesh.material)) {
          mesh.material.forEach((m) => m.dispose());
        } else {
          mesh.material?.dispose();
        }
      }
    });
  }

  public dispose(): void {
    this.cancelActiveChallenge(false);
    this.scene.remove(this.guideArrow);
    this.disposeObject3D(this.guideArrow);

    this.scene.remove(this.player.root);
    for (const r of this.rivals) {
      this.scene.remove(r.root);
    }
    this.rivals = [];

    this.scene.remove(this.world.group);
    this.particles.dispose(this.scene);

    delete (window as unknown as Record<string, unknown>).__agiOpenWorldInspect;
  }
}
