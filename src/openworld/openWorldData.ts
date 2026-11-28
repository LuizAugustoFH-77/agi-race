import * as THREE from 'three';

export type BiomeId = 'singularity' | 'sunway' | 'alignment' | 'spaceport' | 'tokens' | 'blackwell';

export interface BiomeSpec {
  id: BiomeId;
  name: string;
  subtitle: string;
  color: string;
  center: [number, number];
  radius: number;
  fastTravelPos: [number, number, number];
  fastTravelHeading: number;
  music: 'world' | 'neon';
  sky: {
    top: string;
    mid: string;
    horizon: string;
    fog: string;
    fogDensity: number;
    sunColor: string;
    hemiSky: string;
    hemiGround: string;
  };
}

export interface RoadSegmentSpec {
  id: string;
  name: string;
  closed: boolean;
  width: number;
  points: [number, number, number][];
  isBridge?: boolean;
  isTunnel?: boolean;
}

export interface WorldBoostPad {
  x: number;
  y: number;
  z: number;
  heading: number;
  length: number;
  width: number;
}

export interface WorldJumpRamp {
  x: number;
  y: number;
  z: number;
  heading: number;
  width: number;
  length: number;
  power: number;
}

export interface PSwitchChallengeSpec {
  id: string;
  biomeId: BiomeId;
  title: string;
  description: string;
  gatePos: [number, number, number];
  gateHeading: number;
  timeLimit: number;
  kind: 'coins' | 'rings' | 'checkpoints';
  targets: [number, number, number][];
}

export interface WorldShardSpec {
  id: string;
  biomeId: BiomeId;
  pos: [number, number, number];
  hint: string;
}

export interface RoadJunctionSpec {
  id: string;
  pos: [number, number, number];
  ringHeading: number;
  radialHeading: number;
  ringWidth: number;
  radialWidth: number;
}

export const OPEN_WORLD_SIZE = 1560;

/**
 * Exact shared T-junction anchors so every radial expressway meets both
 * `roundabout_hub` (R=95m, y=2.2m) and `outer_ring` with 0.000m elevation step!
 */
const HUB_R = 95;
const HUB_Y = 2.2;

const RADIAL_ANGLES: Record<Exclude<BiomeId, 'singularity'>, number> = {
  sunway: -Math.PI * 0.75,            // -135.0 deg (NW)
  alignment: -Math.PI * 0.25,         //  -45.0 deg (NE)
  spaceport: Math.atan2(120, 460),    //  +14.6 deg (E)
  tokens: Math.atan2(440, 170),       //  +68.9 deg (SE)
  blackwell: Math.atan2(260, -360),   // +144.2 deg (SW)
};

function hubAnchor(angle: number): [number, number, number] {
  return [
    Number((Math.cos(angle) * HUB_R).toFixed(2)),
    HUB_Y,
    Number((Math.sin(angle) * HUB_R).toFixed(2)),
  ];
}

const OUTER_ANCHORS: Record<Exclude<BiomeId, 'singularity'>, [number, number, number]> = {
  sunway: [-365, 2.4, -365],
  alignment: [355, 11.4, -355],
  spaceport: [485, 12.6, 126],
  tokens: [182, 4.8, 465],
  blackwell: [-380, 3.2, 274],
};

// Build 16-point circular roundabout control points so the Catmull-Rom loop stays within <0.15m of R=95m
// and includes exact anchors where the 5 radials join!
function buildRoundaboutPoints(): [number, number, number][] {
  const baseAngles: number[] = [
    RADIAL_ANGLES.sunway,       // -2.356 rad
    -1.96,
    -1.5708,                    // North
    -1.18,
    RADIAL_ANGLES.alignment,    // -0.785 rad
    -0.30,
    RADIAL_ANGLES.spaceport,    // +0.255 rad
    0.72,
    RADIAL_ANGLES.tokens,       // +1.202 rad
    1.62,
    2.06,
    RADIAL_ANGLES.blackwell,    // +2.516 rad
    2.94,
    -2.94,
    -2.65,
  ];
  return baseAngles.map((a) => hubAnchor(a));
}

/**
 * 7 Interconnected Drivable Roads:
 * - `roundabout_hub`: 22m monumental central plaza boulevard (R=95m)
 * - `outer_ring`: ~3,620m sweeping 20m Grand Ring Expressway threading all 5 outer biomes
 * - 5 smooth 18m radial expressways connecting `roundabout_hub` directly into every outer biome!
 */
export const WORLD_ROADS: RoadSegmentSpec[] = [
  {
    id: 'roundabout_hub',
    name: 'Anel da Singularidade',
    closed: true,
    width: 22,
    points: buildRoundaboutPoints(),
  },
  {
    id: 'outer_ring',
    name: 'Rodovia Orbital AGI',
    closed: true,
    width: 20,
    isBridge: true,
    isTunnel: true,
    points: [
      // --- SUNWAY BAY (NW) -> NORTH COASTAL SUSPENSION BRIDGE ---
      OUTER_ANCHORS.sunway,        // 0: Sunway Hub [-365, 2.4, -365]
      [-245, 2.8, -485],           // 1: Golden palm beachfront straight
      [-118, 9.8, -552],           // 2: Climbing onto Sunway Coastal Suspension Bridge
      [0, 13.8, -565],             // 3: High Bridge Sky-Crest over turquoise North Bay Cove!
      [122, 10.6, -545],           // 4: Bridge eastern tower descent into red-rock coast
      [245, 9.6, -468],            // 5: Climbing into Alignment foothills
      // --- TEMPLO DO ALINHAMENTO (NE) ---
      OUTER_ANCHORS.alignment,     // 6: Alignment Hub [355, 11.4, -355]
      [475, 14.2, -252],           // 7: Autumn Shrine panoramic canyon ridge
      [555, 13.2, -118],           // 8: Mountain-to-Spaceport vista bend
      [555, 13.4, 18],             // 9: Quantum Accelerator Ring elevated viaduct entry
      // --- PORTO ORBITAL DE COMPUTAÇÃO (E) ---
      OUTER_ANCHORS.spaceport,     // 10: Spaceport Hub [485, 12.6, 126]
      [492, 11.4, 255],            // 11: Elevated viaduct sweep past Giant Mech & Rocket
      [412, 7.0, 382],             // 12: Viaduct descent into golden desert canyon
      [302, 5.2, 462],             // 13: Desert Wind-Turbine Ridge sweep
      // --- DESERTO DOS TOKENS (SE) ---
      OUTER_ANCHORS.tokens,        // 14: Tokens Hub [182, 4.8, 465]
      [36, 6.2, 522],              // 15: Southern Dune Stunt Ridge
      [-125, 5.4, 510],            // 16: Golden-to-Cyber desert boulevard
      [-272, 4.0, 422],            // 17: Entering Metrópole Blackwell skyline
      // --- METRÓPOLE BLACKWELL (SW) -> GLASS DATA TUNNEL ---
      OUTER_ANCHORS.blackwell,     // 18: Blackwell Hub [-380, 3.2, 274]
      [-488, 3.2, 152],            // 19: Glass Data-Center Cyber-Tunnel straight entrance
      [-512, 3.2, 12],             // 20: Inside the glowing Glass Data-Center Tunnel!
      [-500, 3.0, -128],           // 21: Tunnel exit neon boost corridor
      [-455, 2.6, -258],           // 22: Coastal palm avenue approaching Sunway Bay
    ],
  },
  {
    id: 'radial_sunway',
    name: 'Via do Silício Solar',
    closed: false,
    width: 18,
    points: [
      hubAnchor(RADIAL_ANGLES.sunway),
      [-145, 2.3, -148],
      [-225, 2.5, -218],
      [-298, 2.5, -298],
      OUTER_ANCHORS.sunway,
    ],
  },
  {
    id: 'radial_alignment',
    name: 'Estrada do Alinhamento',
    closed: false,
    width: 18,
    points: [
      hubAnchor(RADIAL_ANGLES.alignment),
      [142, 3.5, -138],
      [215, 6.4, -220],
      [288, 9.4, -288],
      OUTER_ANCHORS.alignment,
    ],
  },
  {
    id: 'radial_spaceport',
    name: 'Viaduto Orbital Express',
    closed: false,
    width: 18,
    isBridge: true,
    points: [
      hubAnchor(RADIAL_ANGLES.spaceport),
      [182, 4.0, 46],
      [282, 7.8, 76],
      [388, 11.2, 102],
      OUTER_ANCHORS.spaceport,
    ],
  },
  {
    id: 'radial_tokens',
    name: 'Avenida dos Tokens',
    closed: false,
    width: 18,
    points: [
      hubAnchor(RADIAL_ANGLES.tokens),
      [68, 2.9, 178],
      [106, 4.3, 275],
      [144, 5.0, 372],
      OUTER_ANCHORS.tokens,
    ],
  },
  {
    id: 'radial_blackwell',
    name: 'Corredor Blackwell',
    closed: false,
    width: 18,
    points: [
      hubAnchor(RADIAL_ANGLES.blackwell),
      [-154, 2.6, 112],
      [-232, 3.0, 165],
      [-310, 3.2, 222],
      OUTER_ANCHORS.blackwell,
    ],
  },
];

/** Deterministic smoothstep utility */
export function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / Math.max(1e-5, edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

/** Deterministic road spline cache for exact coordinates shared between data & builder */
interface CachedRoadCurve {
  spec: RoadSegmentSpec;
  curve: THREE.CatmullRomCurve3;
  length: number;
}

const ROAD_CURVE_MAP = new Map<string, CachedRoadCurve>();
for (const r of WORLD_ROADS) {
  const pts = r.points.map(([x, y, z]) => new THREE.Vector3(x, y, z));
  const curve = new THREE.CatmullRomCurve3(pts, r.closed, 'catmullrom', 0.45);
  ROAD_CURVE_MAP.set(r.id, { spec: r, curve, length: curve.getLength() });
}

export function sampleRoadFrame(
  roadId: string,
  tRaw: number
): { point: THREE.Vector3; tangent: THREE.Vector3; right: THREE.Vector3; up: THREE.Vector3; heading: number } {
  const entry = ROAD_CURVE_MAP.get(roadId)!;
  const t = entry.spec.closed ? ((tRaw % 1) + 1) % 1 : Math.max(0, Math.min(1, tRaw));
  const point = entry.curve.getPointAt(t);
  const tangent = entry.curve.getTangentAt(t).normalize();
  const worldUp = new THREE.Vector3(0, 1, 0);
  const right = new THREE.Vector3().crossVectors(tangent, worldUp).normalize();
  const up = new THREE.Vector3().crossVectors(right, tangent).normalize();
  const heading = Math.atan2(tangent.x, tangent.z);
  return { point, tangent, right, up, heading };
}

export function getRoadLength(roadId: string): number {
  return ROAD_CURVE_MAP.get(roadId)?.length ?? 100;
}

/**
 * Pure deterministic natural terrain heightfield (before smooth road corridor sculpting).
 * Shared so off-road Shards and OpenWorldBuilder's terrain grid stay 100% synchronized!
 */
export function computeNaturalTerrainHeight(x: number, z: number): number {
  const r = Math.hypot(x, z);
  const ang = Math.atan2(z, x);

  // Organic continent coastline around R ~ 685m
  const coastRadius =
    690 +
    Math.sin(ang * 3 + 0.5) * 18 +
    Math.cos(ang * 5 - 0.8) * 12 +
    Math.sin(ang * 7 + 1.4) * 7;

  // Carve a sparkling turquoise North Bay Lagoon strictly under the Sunway Coastal Suspension Bridge!
  // Cove centered at (0, -565), elliptical bay reaching south to z ~ -445 so the bridge crosses real water!
  const coveDx = (x - 4) / 145;
  const coveDz = (z + 565) / 128;
  const coveDist = Math.hypot(coveDx, coveDz);
  const northBayCove = 1 - smoothstep(0.68, 1.18, coveDist);

  // Island outer falloff smoothly dipping below ocean y = -1.2 past R > 680
  const coastBlend = 1 - smoothstep(coastRadius - 95, coastRadius + 38, r);
  const deepOceanY = -4.2;

  // Smooth biome elevation weights
  const dSing = Math.hypot(x, z);
  const dSun = Math.hypot(x + 340, z + 340);
  const dAli = Math.hypot(x - 340, z + 340);
  const dSpa = Math.hypot(x - 460, z - 120);
  const dTok = Math.hypot(x - 170, z - 440);
  const dBlk = Math.hypot(x + 360, z - 260);

  const wSing = Math.exp(-(dSing * dSing) / (2 * 155 * 155));
  const wSun = Math.exp(-(dSun * dSun) / (2 * 215 * 215));
  const wAli = Math.exp(-(dAli * dAli) / (2 * 225 * 225));
  const wSpa = Math.exp(-(dSpa * dSpa) / (2 * 215 * 215));
  const wTok = Math.exp(-(dTok * dTok) / (2 * 225 * 225));
  const wBlk = Math.exp(-(dBlk * dBlk) / (2 * 215 * 215));
  const wSum = wSing + wSun + wAli + wSpa + wTok + wBlk + 1e-4;

  // Base gentle rolling waves (low frequency so kart driving feels silky smooth!)
  const gentleWave =
    Math.sin(x * 0.009 + z * 0.007) * 1.15 +
    Math.cos(x * 0.014 - z * 0.011) * 0.75 +
    Math.sin((x - z) * 0.021) * 0.35;

  // Per-biome characteristic elevations:
  // 1. Singularity: calm flat monumental plaza at y ~ 2.0
  const hSing = 2.02;

  // 2. Sunway Bay: sunny gentle coastal hills & golden beaches
  const hSun = 2.25 + gentleWave * 0.85 + Math.max(0, Math.sin(x * 0.012) * Math.cos(z * 0.012)) * 2.4;

  // 3. Templo do Alinhamento: dramatic autumn mountain shrine plateau (y ~ 11..19m)
  const ridgeWave = Math.sin(x * 0.015 + 0.4) * Math.cos(z * 0.015 - 0.6) * 4.2;
  const hAli = 11.4 + ridgeWave + gentleWave * 1.1;

  // 4. Spaceport: clean slate orbital tarmac apron (y ~ 3.8m) BELOW the elevated 12.6m viaduct!
  const hSpa = 3.8 + gentleWave * 0.35;

  // 5. Deserto dos Tokens: warm undulating golden sand dunes & mesas
  const duneWave = Math.sin(x * 0.017 + z * 0.009) * 2.6 + Math.cos(z * 0.019 - x * 0.008) * 1.9;
  const hTok = 5.0 + duneWave;

  // 6. Metrópole Blackwell: sleek urban terrace (y ~ 3.0m)
  const hBlk = 3.0 + gentleWave * 0.28;

  let landH =
    (wSing * hSing + wSun * hSun + wAli * hAli + wSpa * hSpa + wTok * hTok + wBlk * hBlk) / wSum;

  // Keep central Singularity monument garden crisp & level inside R < 135
  const plazaFlat = 1 - smoothstep(108, 165, dSing);
  landH = landH * (1 - plazaFlat) + 2.02 * plazaFlat;

  // Add a few iconic off-road scenic mesas/hills far from road corridors
  const scenicKnolls: [number, number, number, number][] = [
    [295, -495, 78, 12.5],  // Alignment North Shrine Peak
    [545, -365, 82, 14.0],  // Alignment East Cliff Mesa
    [295, 315, 76, 11.5],   // Tokens Golden Mesa 1
    [25, 335, 72, 9.8],     // Tokens Oasis Mesa 2
    [-265, 495, 74, 8.2],   // Blackwell South Overlook
    [-555, -275, 72, 7.6],  // Sunway Lighthouse Bluff
  ];
  for (const [kx, kz, kr, kh] of scenicKnolls) {
    const kd = Math.hypot(x - kx, z - kz);
    if (kd < kr) {
      const bump = 1 - smoothstep(kr * 0.25, kr, kd);
      landH += bump * kh;
    }
  }

  // Blend into ocean smoothly at coastline and at North Bay Cove
  let h = deepOceanY + (landH - deepOceanY) * coastBlend;
  if (northBayCove > 0.001) {
    h = h * (1 - northBayCove) + -3.8 * northBayCove;
  }

  return h;
}

// Compute exact fast-travel spawns directly on the paved road network!
const FT_SINGULARITY = sampleRoadFrame('roundabout_hub', 0.68); // SSW plaza roundabout facing North-West!
const FT_SUNWAY = sampleRoadFrame('outer_ring', 0.002);         // Sunway Bay Hub heading toward Golden Beach & Bridge!
const FT_ALIGNMENT = sampleRoadFrame('outer_ring', 0.268);      // Alignment Mountain Hub heading through Canyon Shrine!
const FT_SPACEPORT = sampleRoadFrame('outer_ring', 0.434);      // Spaceport Launchpad Viaduct facing South past Mech & Rocket!
const FT_TOKENS = sampleRoadFrame('outer_ring', 0.614);         // Tokens Desert Hub heading along Southern Dune Expressway!
const FT_BLACKWELL = sampleRoadFrame('outer_ring', 0.785);      // Blackwell Metropolis Hub facing North toward Glass Tunnel!

export const BIOMES: Record<BiomeId, BiomeSpec> = {
  singularity: {
    id: 'singularity',
    name: 'Praça da Singularidade',
    subtitle: 'Rotatória Monumental · Núcleo Central AGI',
    color: '#38bdf8',
    center: [0, 0],
    radius: 185,
    fastTravelPos: [
      Number(FT_SINGULARITY.point.x.toFixed(2)),
      Number(FT_SINGULARITY.point.y.toFixed(2)),
      Number(FT_SINGULARITY.point.z.toFixed(2)),
    ],
    fastTravelHeading: Number(FT_SINGULARITY.heading.toFixed(4)),
    music: 'world',
    sky: {
      top: '#127ce8',
      mid: '#5ec8ff',
      horizon: '#fff0c4',
      fog: '#bfe8ff',
      fogDensity: 0.00055,
      sunColor: '#fff5d6',
      hemiSky: '#9de2ff',
      hemiGround: '#5cb255',
    },
  },
  sunway: {
    id: 'sunway',
    name: 'Baía do Silício Solar',
    subtitle: 'Praias Douradas · Ponte Costeira · Farol',
    color: '#06b6d4',
    center: [-340, -340],
    radius: 260,
    fastTravelPos: [
      Number(FT_SUNWAY.point.x.toFixed(2)),
      Number(FT_SUNWAY.point.y.toFixed(2)),
      Number(FT_SUNWAY.point.z.toFixed(2)),
    ],
    fastTravelHeading: Number(FT_SUNWAY.heading.toFixed(4)),
    music: 'world',
    sky: {
      top: '#0c88f2',
      mid: '#62d7ff',
      horizon: '#ffe9b8',
      fog: '#c4efff',
      fogDensity: 0.00052,
      sunColor: '#fff6d1',
      hemiSky: '#a8ecff',
      hemiGround: '#e2c474',
    },
  },
  alignment: {
    id: 'alignment',
    name: 'Templo do Alinhamento',
    subtitle: 'Santuário de Outono · Cânion Vermelho · Pagodes',
    color: '#f97316',
    center: [340, -340],
    radius: 260,
    fastTravelPos: [
      Number(FT_ALIGNMENT.point.x.toFixed(2)),
      Number(FT_ALIGNMENT.point.y.toFixed(2)),
      Number(FT_ALIGNMENT.point.z.toFixed(2)),
    ],
    fastTravelHeading: Number(FT_ALIGNMENT.heading.toFixed(4)),
    music: 'world',
    sky: {
      top: '#1f6ed4',
      mid: '#f5a55b',
      horizon: '#ffd89e',
      fog: '#ffd9b3',
      fogDensity: 0.00058,
      sunColor: '#ffdfb0',
      hemiSky: '#ffcf9e',
      hemiGround: '#b85b30',
    },
  },
  spaceport: {
    id: 'spaceport',
    name: 'Porto Orbital de Computação',
    subtitle: 'Foguete Colossal · Mech Guardião · Anéis Quânticos',
    color: '#a855f7',
    center: [460, 120],
    radius: 260,
    fastTravelPos: [
      Number(FT_SPACEPORT.point.x.toFixed(2)),
      Number(FT_SPACEPORT.point.y.toFixed(2)),
      Number(FT_SPACEPORT.point.z.toFixed(2)),
    ],
    fastTravelHeading: Number(FT_SPACEPORT.heading.toFixed(4)),
    music: 'neon',
    sky: {
      top: '#111642',
      mid: '#44247a',
      horizon: '#ff7d5c',
      fog: '#35225c',
      fogDensity: 0.00056,
      sunColor: '#ffad73',
      hemiSky: '#9b82ff',
      hemiGround: '#243a5e',
    },
  },
  tokens: {
    id: 'tokens',
    name: 'Deserto dos Tokens',
    subtitle: 'Dunas Douradas · Ilhas Flutuantes · Turbinas Gigantes',
    color: '#eab308',
    center: [170, 440],
    radius: 260,
    fastTravelPos: [
      Number(FT_TOKENS.point.x.toFixed(2)),
      Number(FT_TOKENS.point.y.toFixed(2)),
      Number(FT_TOKENS.point.z.toFixed(2)),
    ],
    fastTravelHeading: Number(FT_TOKENS.heading.toFixed(4)),
    music: 'world',
    sky: {
      top: '#167be0',
      mid: '#76c5ff',
      horizon: '#ffe19c',
      fog: '#fae1ad',
      fogDensity: 0.00054,
      sunColor: '#ffefba',
      hemiSky: '#ffe3a8',
      hemiGround: '#c9883a',
    },
  },
  blackwell: {
    id: 'blackwell',
    name: 'Metrópole Blackwell',
    subtitle: 'Arranha-Céus GPU · Túnel de Vidro · Viadutos Neon',
    color: '#10b981',
    center: [-360, 260],
    radius: 260,
    fastTravelPos: [
      Number(FT_BLACKWELL.point.x.toFixed(2)),
      Number(FT_BLACKWELL.point.y.toFixed(2)),
      Number(FT_BLACKWELL.point.z.toFixed(2)),
    ],
    fastTravelHeading: Number(FT_BLACKWELL.heading.toFixed(4)),
    music: 'neon',
    sky: {
      top: '#0c1b3b',
      mid: '#15466b',
      horizon: '#28c7b8',
      fog: '#173854',
      fogDensity: 0.00058,
      sunColor: '#8ef5ff',
      hemiSky: '#5ce1e6',
      hemiGround: '#1a2e40',
    },
  },
};

export const BIOME_LIST: BiomeSpec[] = [
  BIOMES.singularity,
  BIOMES.sunway,
  BIOMES.alignment,
  BIOMES.spaceport,
  BIOMES.tokens,
  BIOMES.blackwell,
];

const OUTER_BIOMES: BiomeSpec[] = [
  BIOMES.sunway,
  BIOMES.alignment,
  BIOMES.spaceport,
  BIOMES.tokens,
  BIOMES.blackwell,
];

export function getBiomeSpecAt(x: number, z: number): BiomeSpec {
  if (x * x + z * z <= BIOMES.singularity.radius * BIOMES.singularity.radius) {
    return BIOMES.singularity;
  }
  let best = OUTER_BIOMES[0];
  let bestD = Infinity;
  for (const b of OUTER_BIOMES) {
    const dx = x - b.center[0];
    const dz = z - b.center[1];
    const d = dx * dx + dz * dz;
    if (d < bestD) {
      bestD = d;
      best = b;
    }
  }
  return best;
}

/** Exact junction list (5 inner + 5 outer) for smooth asphalt T-junction aprons */
export const ROAD_JUNCTIONS: RoadJunctionSpec[] = (() => {
  const list: RoadJunctionSpec[] = [];
  const outerIds: Exclude<BiomeId, 'singularity'>[] = [
    'sunway',
    'alignment',
    'spaceport',
    'tokens',
    'blackwell',
  ];
  // Outer ring approximate t for each outer anchor
  const outerAnchorT: Record<Exclude<BiomeId, 'singularity'>, number> = {
    sunway: 0.0,
    alignment: 0.265,
    spaceport: 0.432,
    tokens: 0.612,
    blackwell: 0.782,
  };
  for (const id of outerIds) {
    const radialId = `radial_${id}`;
    const rStart = sampleRoadFrame(radialId, 0.0);
    const rEnd = sampleRoadFrame(radialId, 1.0);
    // Find exact closest t on roundabout_hub and outer_ring
    const hubAngle = RADIAL_ANGLES[id];
    const hubTangentX = -Math.sin(hubAngle);
    const hubTangentZ = Math.cos(hubAngle);
    list.push({
      id: `j_inner_${id}`,
      pos: [rStart.point.x, rStart.point.y, rStart.point.z],
      ringHeading: Math.atan2(hubTangentX, hubTangentZ),
      radialHeading: rStart.heading,
      ringWidth: 22,
      radialWidth: 18,
    });
    const outFrame = sampleRoadFrame('outer_ring', outerAnchorT[id]);
    list.push({
      id: `j_outer_${id}`,
      pos: [rEnd.point.x, rEnd.point.y, rEnd.point.z],
      ringHeading: outFrame.heading,
      radialHeading: rEnd.heading,
      ringWidth: 20,
      radialWidth: 18,
    });
  }
  return list;
})();

/** Helper to generate road-anchored challenge targets cleanly aligned above the asphalt */
function roadTargets(
  roadId: string,
  tStart: number,
  tStep: number,
  count: number,
  yAbove: number,
  latPattern?: (i: number) => number
): [number, number, number][] {
  const out: [number, number, number][] = [];
  for (let i = 0; i < count; i++) {
    const f = sampleRoadFrame(roadId, tStart + i * tStep);
    const lat = latPattern ? latPattern(i) : 0;
    const p = f.point.clone().addScaledVector(f.right, lat).add(new THREE.Vector3(0, yAbove, 0));
    out.push([Number(p.x.toFixed(2)), Number(p.y.toFixed(2)), Number(p.z.toFixed(2))]);
  }
  return out;
}

function makeGate(roadId: string, t: number): { pos: [number, number, number]; heading: number } {
  const f = sampleRoadFrame(roadId, t);
  return {
    pos: [Number(f.point.x.toFixed(2)), Number(f.point.y.toFixed(2)), Number(f.point.z.toFixed(2))],
    heading: Number(f.heading.toFixed(4)),
  };
}

// 6 P-Switch Challenges — 1 per Biome, gate cleanly centered & perpendicular on paved highway!
const G_SING = makeGate('roundabout_hub', 0.755);
const G_SUN = makeGate('outer_ring', 0.042);
const G_ALI = makeGate('outer_ring', 0.252);
const G_SPA = makeGate('outer_ring', 0.415);
const G_TOK = makeGate('outer_ring', 0.595);
const G_BLK = makeGate('outer_ring', 0.818);

export const P_SWITCH_CHALLENGES: PSwitchChallengeSpec[] = [
  {
    id: 'pswitch_singularity',
    biomeId: 'singularity',
    title: 'Volta da Singularidade',
    description: 'Colete todas as moedas azuis ao redor da Praça da Singularidade!',
    gatePos: G_SING.pos,
    gateHeading: G_SING.heading,
    timeLimit: 28,
    kind: 'coins',
    targets: roadTargets('roundabout_hub', 0.80, 0.088, 10, 1.35, (i) => Math.sin(i * 1.1) * 4.5),
  },
  {
    id: 'pswitch_sunway',
    biomeId: 'sunway',
    title: 'Voando sobre a Baía Solar',
    description: 'Atravesse os anéis luminosos pela Praia Dourada e Ponte Costeira!',
    gatePos: G_SUN.pos,
    gateHeading: G_SUN.heading,
    timeLimit: 32,
    kind: 'rings',
    targets: roadTargets('outer_ring', 0.056, 0.0175, 8, 2.35, (i) => (i % 2 === 0 ? -2.2 : 2.2)),
  },
  {
    id: 'pswitch_alignment',
    biomeId: 'alignment',
    title: 'Trilha do Templo Dourado',
    description: 'Passe pelos portais do Cânion Vermelho e Santuário de Outono!',
    gatePos: G_ALI.pos,
    gateHeading: G_ALI.heading,
    timeLimit: 34,
    kind: 'checkpoints',
    targets: roadTargets('outer_ring', 0.270, 0.0195, 7, 1.75),
  },
  {
    id: 'pswitch_spaceport',
    biomeId: 'spaceport',
    title: 'Aceleração Orbital Quântica',
    description: 'Dispare pelos anéis quânticos no viaduto do Porto Orbital!',
    gatePos: G_SPA.pos,
    gateHeading: G_SPA.heading,
    timeLimit: 30,
    kind: 'rings',
    targets: roadTargets('outer_ring', 0.432, 0.017, 8, 2.45, (i) => Math.cos(i * 0.9) * 2.5),
  },
  {
    id: 'pswitch_tokens',
    biomeId: 'tokens',
    title: 'Corrida das Dunas Douradas',
    description: 'Capture todos os tokens azuis pelas curvas do Deserto dos Tokens!',
    gatePos: G_TOK.pos,
    gateHeading: G_TOK.heading,
    timeLimit: 34,
    kind: 'coins',
    targets: roadTargets('outer_ring', 0.612, 0.0145, 10, 1.35, (i) => Math.sin(i * 0.85) * 4.2),
  },
  {
    id: 'pswitch_blackwell',
    biomeId: 'blackwell',
    title: 'Expresso do Túnel Blackwell',
    description: 'Acelere em velocidade máxima pelo Túnel de Vidro Data-Center!',
    gatePos: G_BLK.pos,
    gateHeading: G_BLK.heading,
    timeLimit: 30,
    kind: 'checkpoints',
    targets: roadTargets('outer_ring', 0.836, 0.0205, 7, 1.75),
  },
];

/** Helpers to place Shards cleanly either on roads or strictly grounded on open off-road terrain */
function roadShard(
  id: string,
  biomeId: BiomeId,
  roadId: string,
  t: number,
  lat: number,
  yAbove: number,
  hint: string
): WorldShardSpec {
  const f = sampleRoadFrame(roadId, t);
  const p = f.point.clone().addScaledVector(f.right, lat).add(new THREE.Vector3(0, yAbove, 0));
  return {
    id,
    biomeId,
    pos: [Number(p.x.toFixed(2)), Number(p.y.toFixed(2)), Number(p.z.toFixed(2))],
    hint,
  };
}

function landShard(
  id: string,
  biomeId: BiomeId,
  x: number,
  z: number,
  yAbove: number,
  hint: string
): WorldShardSpec {
  const y = computeNaturalTerrainHeight(x, z) + yAbove;
  return {
    id,
    biomeId,
    pos: [x, Number(y.toFixed(2)), z],
    hint,
  };
}

/** 30 Collectible AGI Shards — 5 per biome, blending scenic road discovery & off-road exploration! */
export const WORLD_SHARDS: WorldShardSpec[] = [
  // 1. Praça da Singularidade (5)
  roadShard('shard_sing_1', 'singularity', 'roundabout_hub', 0.08, 0, 1.6, 'No topo norte da Rotatória da Singularidade'),
  roadShard('shard_sing_2', 'singularity', 'roundabout_hub', 0.45, -3.5, 1.6, 'Na curva sudeste do Anel da Singularidade'),
  landShard('shard_sing_3', 'singularity', 46, -46, 1.6, 'Ao lado das fontes luminosas do Monumento Central'),
  landShard('shard_sing_4', 'singularity', -46, 46, 1.6, 'Nos jardins da Praça da Singularidade'),
  landShard('shard_sing_5', 'singularity', 0, -142, 1.6, 'Em frente às arquibancadas do Estádio Central'),

  // 2. Baía do Silício Solar (5)
  roadShard('shard_sun_1', 'sunway', 'radial_sunway', 0.52, 0, 1.6, 'Na Via do Silício Solar rumo à baía'),
  roadShard('shard_sun_2', 'sunway', 'outer_ring', 0.06, 3.2, 1.6, 'Na avenida das palmeiras à beira-mar'),
  roadShard('shard_sun_3', 'sunway', 'outer_ring', 0.132, 0, 2.2, 'No ponto mais alto da Ponte Costeira sobre a baía'),
  landShard('shard_sun_4', 'sunway', -425, -455, 1.6, 'Nas areias douradas perto do Farol da Baía'),
  landShard('shard_sun_5', 'sunway', -255, -375, 1.6, 'No mirante verdejante da Baía Solar'),

  // 3. Templo do Alinhamento (5)
  roadShard('shard_ali_1', 'alignment', 'radial_alignment', 0.56, 0, 1.6, 'Subindo a Estrada do Alinhamento'),
  roadShard('shard_ali_2', 'alignment', 'outer_ring', 0.295, -3.0, 1.6, 'Sob o Arco do Cânion Vermelho'),
  roadShard('shard_ali_3', 'alignment', 'outer_ring', 0.342, 0, 1.8, 'Sob as lanternas brilhantes da serra de outono'),
  landShard('shard_ali_4', 'alignment', 295, -435, 1.6, 'No pátio panorâmico do Pagode Dourado'),
  landShard('shard_ali_5', 'alignment', 385, -242, 1.6, 'Entre as árvores douradas do Santuário'),

  // 4. Porto Orbital de Computação (5)
  roadShard('shard_spa_1', 'spaceport', 'radial_spaceport', 0.58, 0, 1.6, 'No Viaduto Orbital Express rumo ao foguete'),
  roadShard('shard_spa_2', 'spaceport', 'outer_ring', 0.398, 0, 2.0, 'Dentro dos Anéis Quânticos Aceleradores'),
  roadShard('shard_spa_3', 'spaceport', 'outer_ring', 0.478, 3.2, 1.8, 'Na curva elevada ao lado do Mech Guardião'),
  landShard('shard_spa_4', 'spaceport', 392, 182, 1.6, 'Na plataforma inferior perto da base do Foguete AGI'),
  landShard('shard_spa_5', 'spaceport', 535, 185, 1.6, 'No mirante leste do Porto Orbital'),

  // 5. Deserto dos Tokens (5)
  roadShard('shard_tok_1', 'tokens', 'radial_tokens', 0.55, 0, 1.6, 'Na Avenida dos Tokens rumo às dunas'),
  roadShard('shard_tok_2', 'tokens', 'outer_ring', 0.565, 0, 1.8, 'Na descida do cânion das turbinas eólicas'),
  roadShard('shard_tok_3', 'tokens', 'outer_ring', 0.665, -2.5, 2.2, 'Sobre o salto das Dunas do Sul'),
  landShard('shard_tok_4', 'tokens', 258, 365, 1.6, 'No planalto dourado sob as ilhas flutuantes'),
  landShard('shard_tok_5', 'tokens', 62, 395, 1.6, 'Perto do oásis no coração do Deserto dos Tokens'),

  // 6. Metrópole Blackwell (5)
  roadShard('shard_blk_1', 'blackwell', 'radial_blackwell', 0.54, 0, 1.6, 'No Corredor Blackwell cercado por servidores'),
  roadShard('shard_blk_2', 'blackwell', 'outer_ring', 0.855, 0, 1.8, 'No interior iluminado do Túnel de Vidro Data-Center'),
  roadShard('shard_blk_3', 'blackwell', 'outer_ring', 0.922, 3.0, 1.6, 'Na saída turbo neon rumo à costa oeste'),
  landShard('shard_blk_4', 'blackwell', -265, 315, 1.6, 'Na praça neon entre as torres GPU Blackwell'),
  landShard('shard_blk_5', 'blackwell', -418, 132, 1.6, 'No pátio cibernético ao lado do Túnel de Vidro'),
];
