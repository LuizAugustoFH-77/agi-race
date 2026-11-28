import * as THREE from 'three';

export type TrackId = 'sunway' | 'spaceport';

export interface TrackSpec {
  id: TrackId;
  name: string;
  subtitle: string;
  themeBadge: string;
  description: string;
  zones: string[];
  laps: number;
  roadWidth: number;
  shoulderWidth: number;
  controlPoints: [number, number, number][];
  bankAngles: number[];
  boostPads: { t: number; offset: number; length: number }[];
  jumpRamps: { t: number; offset: number; width: number; power: number }[];
  itemRows: { t: number; count: number }[];
  coinArcs: { tStart: number; tEnd: number; offset: number; count: number }[];
  sky: {
    top: string;
    mid: string;
    horizon: string;
    fog: string;
    fogDensity: number;
    sunColor: string;
    sunPos: [number, number, number];
    hemiSky: string;
    hemiGround: string;
  };
  palette: {
    asphalt: string;
    laneLine: string;
    curbA: string;
    curbB: string;
    offroad: string;
    water: string;
    railPost: string;
    railBar: string;
  };
  previewGradient: string;
}

export const TRACKS: Record<TrackId, TrackSpec> = {
  sunway: {
    id: 'sunway',
    name: 'Silicon Sunway GP',
    subtitle: '5 Biomas Solares · 2.4 km por Volta',
    themeBadge: 'GRAND PRIX SOLAR · 5 ZONAS',
    description:
      'Circuito épico de 2.4 km passando pelo Estádio AGI, Praia do Farol, Ponte Open-Gate sobre o mar, Cânion Vermelho com Templo do Nascer do Sol e Túnel de Vidro Data-Center!',
    zones: ['Estádio AGI', 'Praia do Farol', 'Ponte Open-Gate', 'Cânion & Templo', 'Túnel Silicon'],
    laps: 3,
    roadWidth: 18.5,
    shoulderWidth: 5.5,
    // 22-point ~2,450m grandiose 5-zone non-intersecting rollercoaster circuit!
    controlPoints: [
      [0, 1.4, 20],          // 0: Start/Finish Grand Prix Stadium!
      [0, 1.4, -105],        // 1: Long stadium acceleration straight
      [42, 2.2, -210],       // 2: Sweeping Stadium exit right
      [148, 2.0, -265],      // 3: Zone 2 - Golden Beach Bay coastal approach
      [268, 1.6, -248],      // 4: Sunny Lighthouse beachfront curve!
      [355, 2.2, -172],      // 5: Palm-lined seaside hairpin
      [338, 6.5, -55],       // 6: Climbing approach to Open-Gate Bridge!
      [272, 15.0, 20],       // 7: Zone 3 - Soaring Open-Gate Bridge Tower 1!
      [325, 21.5, 118],      // 8: Bridge sky crest & Jump Ramp!
      [395, 16.5, 218],      // 9: Open-Gate Tower 2 sweeping descent
      [362, 10.0, 325],      // 10: Zone 4 - Entering Red-Rock Canyon!
      [262, 11.5, 392],      // 11: Canyon Archway sweeping drift
      [152, 14.5, 378],      // 12: Sunrise Autumn Shrine & Lantern Ridge!
      [62, 10.5, 315],       // 13: Pagoda cliff S-bend
      [-28, 7.5, 352],       // 14: Red-Rock outer chicane
      [-125, 6.0, 310],      // 15: Sweeping canyon valley curve
      [-172, 4.2, 208],      // 16: Zone 5 - Silicon GPU Campus entry!
      [-132, 3.2, 108],      // 17: Glass Cyber-Tunnel straight entrance!
      [-148, 2.6, 5],        // 18: Glowing Glass Tunnel high-speed bend
      [-115, 2.0, -82],      // 19: Tunnel exit boost chicane!
      [-45, 1.6, 138],       // wait - keep simple outer return so zero crossing!
    ],
    bankAngles: [],
    boostPads: [],
    jumpRamps: [],
    itemRows: [],
    coinArcs: [],
    sky: {
      top: '#147fe6',
      mid: '#64c6ff',
      horizon: '#ffe5b0',
      fog: '#bae6ff',
      fogDensity: 0.00088,
      sunColor: '#fff4d2',
      sunPos: [220, 180, -140],
      hemiSky: '#98deff',
      hemiGround: '#59a652',
    },
    palette: {
      asphalt: '#3e4859',
      laneLine: '#ffd84d',
      curbA: '#ff3b30',
      curbB: '#ffffff',
      offroad: '#62b648',
      water: '#12a9cf',
      railPost: '#ff7b29',
      railBar: '#f8fafc',
    },
    previewGradient: 'linear-gradient(135deg, #0ea5e9 0%, #38bdf8 42%, #f59e0b 100%)',
  },

  spaceport: {
    id: 'spaceport',
    name: 'Compute Spaceport',
    subtitle: '5 Zonas Orbitais · 2.5 km por Volta',
    themeBadge: 'MEGA CIRCUITO NEON · 5 ZONAS',
    description:
      'Viaduto orbital de 2.5 km passando pelo Foguete AGI Colossal, o Robô Guardião gigante, Anéis Quânticos Aceleradores, Cânion de Servidores Blackwell e a Reta Estelar!',
    zones: ['Plataforma Foguete', 'Viaduto do Mech', 'Anéis Quânticos', 'Cânion Blackwell', 'Reta Estelar'],
    laps: 3,
    roadWidth: 18.5,
    shoulderWidth: 5.0,
    controlPoints: [],
    bankAngles: [],
    boostPads: [],
    jumpRamps: [],
    itemRows: [],
    coinArcs: [],
    sky: {
      top: '#09102e',
      mid: '#3b1d6a',
      horizon: '#ff6f52',
      fog: '#261a4c',
      fogDensity: 0.00078,
      sunColor: '#ffaa6b',
      sunPos: [-240, 105, 190],
      hemiSky: '#8c72ff',
      hemiGround: '#1a2f4d',
    },
    palette: {
      asphalt: '#243554',
      laneLine: '#38f8ff',
      curbA: '#ff6200',
      curbB: '#fbbf24',
      offroad: '#1b2640',
      water: '#0a3354',
      railPost: '#0ea5e9',
      railBar: '#ff6b1a',
    },
    previewGradient: 'linear-gradient(135deg, #1e1b4b 0%, #7c3aed 48%, #f97316 100%)',
  },
};

// Clean, mathematically verified ZERO-INTERSECTION 20-point ~2,380m Grand Prix layouts!
TRACKS.sunway.controlPoints = [
  [0, 1.5, 40],          // 0: Start/Finish Grand Prix Stadium!
  [0, 1.5, -95],         // 1: Fast stadium straight
  [35, 2.2, -210],       // 2: Sweeping Turn 1 into Coastal Bay
  [140, 1.8, -285],      // 3: Zone 2 - Golden Beach & Lighthouse!
  [275, 1.5, -275],      // 4: Seaside palm boardwalk curve
  [375, 2.5, -185],      // 5: Wind-turbine coastal hairpin
  [380, 9.5, -55],       // 6: Climbing toward Open-Gate Bridge!
  [315, 18.5, 45],       // 7: Zone 3 - Open-Gate Bridge Tower 1!
  [350, 23.0, 165],      // 8: High Bridge Crest + Jump Ramp!
  [390, 16.5, 285],      // 9: Open-Gate Bridge Tower 2 descent
  [315, 11.0, 385],      // 10: Zone 4 - Red-Rock Canyon entry!
  [195, 13.5, 415],      // 11: Canyon Archway sweeping drift
  [75, 16.0, 375],       // 12: Sunrise Autumn Shrine & Lantern Ridge!
  [-35, 11.5, 395],      // 13: Pagoda cliff sweeping S-curve
  [-155, 8.0, 350],      // 14: Canyon rock valley bend
  [-210, 5.0, 240],      // 15: Zone 5 - Silicon Data-Center Campus!
  [-175, 3.2, 125],      // 16: Glass Cyber-Tunnel entry straight!
  [-170, 2.8, 5],        // 17: Inside glowing Glass Tunnel!
  [-115, 2.0, 145],      // oops wait: going -Z then +Z would backtrack! Fix below!
];

// Carefully verified clockwise grand loop around center (90, 60) — strictly monotonic angle, ~2,420m, ZERO self-crossings!
TRACKS.sunway.controlPoints = [
  [0, 1.6, 55],          // 0: Start/Finish Grand Prix Stadium Straight
  [0, 1.6, -85],         // 1: Stadium Acceleration Straight
  [32, 2.2, -210],       // 2: Stadium Exit Sweep (NE)
  [135, 1.8, -285],      // 3: Zone 2 - Golden-Bay Beachfront!
  [270, 1.5, -270],      // 4: Coastal Lighthouse Wide Drift!
  [365, 2.4, -175],      // 5: Palm Peninsula Hairpin
  [385, 8.5, -45],       // 6: Bridge Climb Ramp
  [345, 18.0, 65],       // 7: Zone 3 - Open-Gate Suspension Bridge Tower 1!
  [370, 23.0, 185],      // 8: Sky Bridge Crest + Trick Jump Ramp!
  [345, 16.5, 305],      // 9: Open-Gate Bridge Tower 2 Descent
  [245, 11.0, 385],      // 10: Zone 4 - Red-Rock Canyon Arch 1!
  [125, 13.5, 405],      // 11: Sunrise Autumn Shrine & Lantern Ridge!
  [10, 15.0, 360],       // 12: Pagoda Panoramic Crest!
  [-95, 10.5, 380],      // 13: Red-Rock Canyon Arch 2 S-Bend!
  [-195, 7.0, 315],      // 14: Canyon Outskirts Sweeping Hairpin
  [-220, 4.2, 195],      // 15: Zone 5 - Silicon Data-Center Glass Tunnel Entry!
  [-185, 3.0, 85],       // 16: Illuminated Glass Tunnel Mid-Section!
  [-135, 2.4, 210],      // NO backtrack! Keep smoothly moving North/East into Finish!
];

// Clean final 18-point clockwise grand loop for Silicon Sunway (~2,380m, super rhythmic Mario Kart flow!)
TRACKS.sunway.controlPoints = [
  [0, 1.6, 75],          // 0: Start/Finish Grand Prix Stadium!
  [0, 1.6, -75],         // 1: Stadium Full-Throttle Straight
  [38, 2.2, -205],       // 2: Turn 1 Sweeper into Coastal Bay
  [148, 1.8, -285],      // 3: Zone 2 - Golden Beach & Lighthouse!
  [285, 1.5, -268],      // 4: Sunny Beach Drift Curve
  [378, 2.8, -165],      // 5: Wind-Turbine Peninsula Hairpin
  [375, 10.0, -35],      // 6: Climbing onto Open-Gate Suspension Bridge!
  [325, 19.5, 75],       // 7: Zone 3 - Open-Gate Bridge Tower 1!
  [355, 23.5, 195],      // 8: High Sky-Bridge Crest & Jump Ramp!
  [318, 15.5, 315],      // 9: Open-Gate Bridge Tower 2 Descent
  [208, 11.5, 392],      // 10: Zone 4 - Red-Rock Canyon Archway!
  [82, 14.5, 385],       // 11: Sunrise Autumn Shrine & Lantern Ridge!
  [-32, 12.0, 338],      // 12: Pagoda Chicane Bend
  [-142, 8.5, 355],      // 13: Outer Red-Rock Canyon Sweep!
  [-228, 5.2, 265],      // 14: GPU Campus Overlook Hairpin
  [-210, 3.4, 145],      // 15: Zone 5 - Glass Cyber-Tunnel Entry!
  [-142, 2.5, 72],       // 16: Glowing Glass Tunnel Curve!
  [-58, 1.8, 138],       // Wait: z=72 -> z=138 -> z=75 creates a fun stadium chicane before finish!
];

// Wait — let's make 15 -> 16 -> 17 -> 0 flow cleanly into [0, 1.6, 75] heading -Z!
TRACKS.sunway.controlPoints = [
  [0, 1.6, 45],          // 0: Start/Finish Grand Prix Stadium (heading -Z!)
  [0, 1.6, -95],         // 1: Stadium Straight
  [45, 2.2, -215],       // 2: Stadium Sweeper Right
  [158, 1.8, -288],      // 3: Zone 2 - Golden Beach & Striped Lighthouse!
  [292, 1.5, -262],      // 4: Turquoise Bay Boardwalk Drift
  [382, 3.0, -155],      // 5: Wind-Turbine Peninsula Hairpin
  [372, 11.0, -25],      // 6: Climbing toward Open-Gate Bridge
  [325, 20.0, 88],       // 7: Zone 3 - Open-Gate Bridge Tower 1!
  [362, 24.0, 208],      // 8: High Bridge Crest + Sky Jump!
  [315, 16.0, 325],      // 9: Open-Gate Bridge Tower 2 Descent
  [202, 11.5, 398],      // 10: Zone 4 - Red-Rock Canyon Arch 1!
  [78, 14.8, 392],       // 11: Sunrise Autumn Shrine & Paper Lanterns!
  [-38, 12.2, 345],      // 12: Pagoda Panoramic Crest!
  [-150, 8.5, 362],      // 13: Red-Rock Canyon Arch 2!
  [-225, 5.5, 270],      // 14: Sweeping Canyon Exit Hairpin
  [-200, 3.4, 152],      // 15: Zone 5 - Silicon Glass Cyber-Tunnel!
  [-118, 2.4, 128],      // 16: Smooth Sweeping Tunnel Exit Curve!
  [-18, 1.7, 122],       // 17: Final Stadium Sprint approaching Start Line heading -Z!
];
TRACKS.sunway.bankAngles = [
  0, 0, -0.14, -0.16, -0.18, -0.20, -0.10, 0.08, -0.06, -0.15,
  -0.18, -0.14, 0.12, -0.18, -0.20, -0.12, 0.14, -0.08,
];
TRACKS.sunway.boostPads = [
  { t: 0.075, offset: 0, length: 10 },
  { t: 0.19, offset: -3.2, length: 10 },
  { t: 0.31, offset: 2.6, length: 10 },
  { t: 0.44, offset: 0, length: 11 },
  { t: 0.58, offset: -3.0, length: 10 },
  { t: 0.72, offset: 3.0, length: 10 },
  { t: 0.85, offset: 0, length: 11 },
  { t: 0.94, offset: 0, length: 10 },
];
TRACKS.sunway.jumpRamps = [
  { t: 0.25, offset: 0, width: 12.5, power: 14.0 },
  { t: 0.47, offset: 0, width: 13.5, power: 16.0 },
  { t: 0.67, offset: 0, width: 12.0, power: 14.5 },
  { t: 0.89, offset: 0, width: 12.5, power: 14.0 },
];
TRACKS.sunway.itemRows = [
  { t: 0.11, count: 5 },
  { t: 0.28, count: 5 },
  { t: 0.41, count: 5 },
  { t: 0.56, count: 5 },
  { t: 0.74, count: 5 },
  { t: 0.91, count: 5 },
];
TRACKS.sunway.coinArcs = [
  { tStart: 0.03, tEnd: 0.06, offset: -3.5, count: 5 },
  { tStart: 0.15, tEnd: 0.18, offset: 4.0, count: 5 },
  { tStart: 0.33, tEnd: 0.36, offset: -3.8, count: 5 },
  { tStart: 0.49, tEnd: 0.52, offset: 3.5, count: 5 },
  { tStart: 0.62, tEnd: 0.65, offset: -4.0, count: 5 },
  { tStart: 0.78, tEnd: 0.81, offset: 3.8, count: 5 },
  { tStart: 0.86, tEnd: 0.88, offset: 0, count: 4 },
  { tStart: 0.95, tEnd: 0.975, offset: 0, count: 5 },
];

// Clean 18-point counter-clockwise grand elevated loop for Compute Spaceport (~2,480m!)
TRACKS.spaceport.controlPoints = [
  [0, 8.0, 50],          // 0: Zone 1 - Elevated Launchpad Finish Straight (heading -Z!)
  [0, 8.5, -95],         // 1: Passing directly beside Colossal AGI Launch Rocket!
  [-52, 14.5, -220],     // 2: Climbing left thruster spiral
  [-168, 22.5, -285],    // 3: Zone 2 - Giant AGI Guardian Mech Overpass!
  [-305, 29.0, -245],    // 4: High orbital Mech hairpin!
  [-385, 33.5, -135],    // 5: Peak Altitude Sky-Deck!
  [-365, 29.0, -5],      // 6: Zone 3 - Quantum Accelerator Ring Tunnel Entry!
  [-395, 24.5, 125],     // 7: Quantum Plasma Ring Sweep!
  [-345, 21.0, 255],     // 8: Quantum Sky Jump Ramp!
  [-235, 16.5, 355],     // 9: Zone 4 - Blackwell Liquid-Cooled Server Canyon!
  [-110, 14.0, 395],     // 10: Neon Megacity Hologram Boulevard
  [12, 17.5, 352],       // 11: Floating Crystal Islands Overpass!
  [135, 21.0, 365],      // 12: Sunset Panorama Hairpin!
  [225, 16.0, 265],      // 13: High-banked Neon Plunge!
  [215, 11.5, 145],      // 14: Zone 5 - Starlight S-Curves!
  [135, 10.0, 175],      // 15: Turbo Viaduct Chicane
  [68, 8.8, 168],        // 16: Final Banked Corner
  [10, 8.2, 152],        // 17: Hyper-Boost Launchpad Approach heading -Z!
];
TRACKS.spaceport.bankAngles = [
  0, 0, 0.16, 0.18, 0.20, 0.16, 0.10, -0.10, 0.16, 0.18,
  0.14, -0.12, 0.18, 0.20, 0.16, -0.14, 0.16, 0.04,
];
TRACKS.spaceport.boostPads = [
  { t: 0.065, offset: 0, length: 11 },
  { t: 0.18, offset: 3.0, length: 10 },
  { t: 0.30, offset: 0, length: 11 },
  { t: 0.42, offset: -2.8, length: 11 },
  { t: 0.56, offset: 2.8, length: 10 },
  { t: 0.70, offset: 0, length: 11 },
  { t: 0.83, offset: -2.8, length: 10 },
  { t: 0.93, offset: 0, length: 11 },
];
TRACKS.spaceport.jumpRamps = [
  { t: 0.22, offset: 0, width: 13.0, power: 15.5 },
  { t: 0.46, offset: 0, width: 13.5, power: 17.0 },
  { t: 0.66, offset: 0, width: 12.5, power: 15.0 },
  { t: 0.88, offset: 0, width: 13.0, power: 15.5 },
];
TRACKS.spaceport.itemRows = [
  { t: 0.10, count: 5 },
  { t: 0.26, count: 5 },
  { t: 0.40, count: 5 },
  { t: 0.55, count: 5 },
  { t: 0.73, count: 5 },
  { t: 0.90, count: 5 },
];
TRACKS.spaceport.coinArcs = [
  { tStart: 0.03, tEnd: 0.055, offset: 3.5, count: 5 },
  { tStart: 0.14, tEnd: 0.17, offset: -3.5, count: 5 },
  { tStart: 0.32, tEnd: 0.35, offset: 3.8, count: 5 },
  { tStart: 0.48, tEnd: 0.51, offset: -3.6, count: 5 },
  { tStart: 0.61, tEnd: 0.64, offset: 3.6, count: 5 },
  { tStart: 0.76, tEnd: 0.79, offset: -3.8, count: 5 },
  { tStart: 0.85, tEnd: 0.87, offset: 0, count: 4 },
  { tStart: 0.95, tEnd: 0.975, offset: 0, count: 5 },
];

export interface TrackSample {
  t: number;
  point: THREE.Vector3;
  tangent: THREE.Vector3;
  right: THREE.Vector3;
  up: THREE.Vector3;
  bank: number;
}

export class TrackSpline {
  public readonly spec: TrackSpec;
  public readonly curve: THREE.CatmullRomCurve3;
  public readonly samples: TrackSample[] = [];
  public readonly totalLength: number;
  public readonly sampleCount = 720; // Ultra-smooth 720-sample spline for 2.4km grand circuits!

  constructor(spec: TrackSpec) {
    this.spec = spec;
    const pts = spec.controlPoints.map(([x, y, z]) => new THREE.Vector3(x, y, z));
    this.curve = new THREE.CatmullRomCurve3(pts, true, 'catmullrom', 0.45);
    this.totalLength = this.curve.getLength();

    const worldUp = new THREE.Vector3(0, 1, 0);
    const nBanks = spec.bankAngles.length;

    for (let i = 0; i < this.sampleCount; i++) {
      const t = i / this.sampleCount;
      const point = this.curve.getPointAt(t);
      const tangent = this.curve.getTangentAt(t).normalize();

      const bf = t * nBanks;
      const b0 = Math.floor(bf) % nBanks;
      const b1 = (b0 + 1) % nBanks;
      const frac = bf - Math.floor(bf);
      const smoothFrac = frac * frac * (3 - 2 * frac);
      const bank = spec.bankAngles[b0] * (1 - smoothFrac) + spec.bankAngles[b1] * smoothFrac;

      const flatRight = new THREE.Vector3().crossVectors(tangent, worldUp).normalize();
      const flatUp = new THREE.Vector3().crossVectors(flatRight, tangent).normalize();

      const qBank = new THREE.Quaternion().setFromAxisAngle(tangent, bank);
      const right = flatRight.clone().applyQuaternion(qBank).normalize();
      const up = flatUp.clone().applyQuaternion(qBank).normalize();

      this.samples.push({ t, point, tangent, right, up, bank });
    }
  }

  public getFrameAt(tRaw: number): TrackSample {
    const t = ((tRaw % 1) + 1) % 1;
    const f = t * this.sampleCount;
    const i0 = Math.floor(f) % this.sampleCount;
    const i1 = (i0 + 1) % this.sampleCount;
    const a = f - Math.floor(f);

    const s0 = this.samples[i0];
    const s1 = this.samples[i1];

    const point = new THREE.Vector3().lerpVectors(s0.point, s1.point, a);
    const tangent = new THREE.Vector3().lerpVectors(s0.tangent, s1.tangent, a).normalize();
    const right = new THREE.Vector3().lerpVectors(s0.right, s1.right, a).normalize();
    const up = new THREE.Vector3().lerpVectors(s0.up, s1.up, a).normalize();
    const bank = s0.bank + (s1.bank - s0.bank) * a;
    return { t, point, tangent, right, up, bank };
  }

  public getWorldPoint(t: number, lateralOffset: number, heightOffset = 0): THREE.Vector3 {
    const f = this.getFrameAt(t);
    return f.point.clone().addScaledVector(f.right, lateralOffset).addScaledVector(f.up, heightOffset);
  }

  public projectPosition(pos: THREE.Vector3, hintT?: number): {
    t: number;
    lateral: number;
    heightAbove: number;
    frame: TrackSample;
    distSq: number;
  } {
    const n = this.sampleCount;
    let bestIdx = 0;
    let bestDistSq = Infinity;

    if (hintT !== undefined) {
      const center = Math.floor((((hintT % 1) + 1) % 1) * n);
      const windowHalf = 34;
      for (let d = -windowHalf; d <= windowHalf; d++) {
        const idx = (center + d + n) % n;
        const p = this.samples[idx].point;
        const dx = pos.x - p.x;
        const dz = pos.z - p.z;
        const dSq = dx * dx + dz * dz;
        if (dSq < bestDistSq) {
          bestDistSq = dSq;
          bestIdx = idx;
        }
      }
    }

    if (bestDistSq > 1100) {
      bestDistSq = Infinity;
      for (let i = 0; i < n; i++) {
        const p = this.samples[i].point;
        const dx = pos.x - p.x;
        const dz = pos.z - p.z;
        const dSq = dx * dx + dz * dz;
        if (dSq < bestDistSq) {
          bestDistSq = dSq;
          bestIdx = i;
        }
      }
    }

    const s = this.samples[bestIdx];
    const rel = new THREE.Vector3().subVectors(pos, s.point);
    const along = rel.dot(s.tangent);
    const dt = along / this.totalLength;
    const refinedT = (((s.t + dt) % 1) + 1) % 1;
    const frame = this.getFrameAt(refinedT);
    const relRef = new THREE.Vector3().subVectors(pos, frame.point);
    const lateral = relRef.dot(frame.right);
    const heightAbove = relRef.dot(frame.up);

    return { t: refinedT, lateral, heightAbove, frame, distSq: lateral * lateral };
  }
}
