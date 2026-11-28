import * as THREE from 'three';
import { AssetLoader, PropKey } from '../game/AssetLoader';
import {
  BIOMES,
  BiomeId,
  BiomeSpec,
  OPEN_WORLD_SIZE,
  P_SWITCH_CHALLENGES,
  ROAD_JUNCTIONS,
  RoadSegmentSpec,
  WORLD_ROADS,
  WORLD_SHARDS,
  WorldBoostPad,
  WorldJumpRamp,
  computeNaturalTerrainHeight,
  getBiomeSpecAt,
  sampleRoadFrame,
  smoothstep,
} from './openWorldData';

export interface GroundSample {
  height: number;
  normal: THREE.Vector3;
  onRoad: boolean;
  inWater: boolean;
  biomeId: BiomeId;
  roadId: string | null;
}

export interface BuiltOpenWorld {
  group: THREE.Group;
  skyDome: THREE.Mesh;
  skyUniforms: {
    topColor: { value: THREE.Color };
    midColor: { value: THREE.Color };
    bottomColor: { value: THREE.Color };
  };
  roadPolylines: { id: string; closed: boolean; points: { x: number; y: number; z: number }[] }[];
  boostPads: WorldBoostPad[];
  jumpRamps: WorldJumpRamp[];
  shardMeshes: Map<string, THREE.Object3D>;
  gateMeshes: Map<string, THREE.Object3D>;
  dynamicProps: { obj: THREE.Object3D; kind: 'spin' | 'turbine' | 'bob' | 'core'; speed: number; baseY: number }[];
  sampleGround: (x: number, z: number, prevY?: number) => GroundSample;
  getBiomeAt: (x: number, z: number) => BiomeSpec;
  getRoadSpawnPoints: () => { pos: THREE.Vector3; heading: number; roadIdx: number; t: number }[];
}

interface RoadFrame {
  t: number;
  point: THREE.Vector3;
  tangent: THREE.Vector3;
  right: THREE.Vector3;
  up: THREE.Vector3;
}

interface SampledRoad {
  spec: RoadSegmentSpec;
  roadIdx: number;
  totalLength: number;
  frames: RoadFrame[];
}

interface SpatialRoadSegment {
  roadId: string;
  roadIdx: number;
  ax: number;
  ay: number;
  az: number;
  bx: number;
  by: number;
  bz: number;
  dx: number;
  dz: number;
  lenSq: number;
  halfWidth: number;
  ux: number;
  uy: number;
  uz: number;
}

const WORLD_HALF = OPEN_WORLD_SIZE * 0.5 + 20; // 800m padded half-extent
const WORLD_MIN = -WORLD_HALF;
const WORLD_MAX = WORLD_HALF;
const WORLD_SPAN = WORLD_MAX - WORLD_MIN; // 1600m
const SPATIAL_CELLS = 64;
const SPATIAL_CELL_SIZE = WORLD_SPAN / SPATIAL_CELLS; // 25m
const TERRAIN_GRID_N = 260;
const TERRAIN_CELL_SIZE = WORLD_SPAN / TERRAIN_GRID_N; // ~6.15m

/** Right-handed basis aligned with forward `tangent` mapped to local `-Z`, matching TrackBuilder.ts */
function makeRoadBasis(f: { right: THREE.Vector3; up: THREE.Vector3; tangent: THREE.Vector3 }): THREE.Matrix4 {
  return new THREE.Matrix4().makeBasis(f.right, f.up, f.tangent.clone().negate());
}

/** Right-handed basis from KartRacer heading (`forward = (sin h, 0, cos h)`) */
function makeHeadingBasis(heading: number): THREE.Matrix4 {
  const tangent = new THREE.Vector3(Math.sin(heading), 0, Math.cos(heading)).normalize();
  const up = new THREE.Vector3(0, 1, 0);
  const right = new THREE.Vector3().crossVectors(tangent, up).normalize();
  return new THREE.Matrix4().makeBasis(right, up, tangent.negate());
}

/** Safe optional GLB prop loader that uses new @world-assets GLBs if loaded, or a crisp stylized fallback! */
function cloneOptionalProp(
  assets: AssetLoader,
  key: string,
  fallbackFactory: () => THREE.Group
): THREE.Group {
  const cloned = (assets as unknown as { cloneProp: (k: string) => THREE.Group }).cloneProp(key);
  if (cloned && cloned.children.length > 0) return cloned;
  return fallbackFactory();
}

/** Deterministic pseudo-random helper so prop placement & visuals are 100% reproducible */
function hash2(a: number, b: number): number {
  const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453123;
  return s - Math.floor(s);
}

/* ==================== PROCEDURAL TEXTURES ==================== */

function makeHighwayTexture(
  asphaltHex: string,
  laneHex: string,
  curbA: string,
  curbB: string,
  withCurbs = true
): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d')!;

  ctx.fillStyle = asphaltHex;
  ctx.fillRect(0, 0, 512, 512);

  // Subtle mineral asphalt grain (deterministic!)
  for (let i = 0; i < 3600; i++) {
    const x = hash2(i, 1.3) * 512;
    const y = hash2(i, 7.9) * 512;
    ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.08)';
    ctx.fillRect(x, y, 2 + hash2(i, 3.1) * 3, 2 + hash2(i, 5.7) * 5);
  }

  // Subtle dual tire tracks
  ctx.fillStyle = 'rgba(0,0,0,0.09)';
  ctx.fillRect(108, 0, 74, 512);
  ctx.fillRect(330, 0, 74, 512);

  if (withCurbs) {
    const curbW = 40;
    const stripeH = 64;
    for (let y = 0; y < 512; y += stripeH) {
      const isA = (y / stripeH) % 2 === 0;
      ctx.fillStyle = isA ? curbA : curbB;
      ctx.fillRect(0, y, curbW, stripeH);
      ctx.fillRect(512 - curbW, y, curbW, stripeH);
    }

    // Crisp bright edge stripes inside curbs
    ctx.fillStyle = 'rgba(255,255,255,0.92)';
    ctx.fillRect(curbW + 5, 0, 7, 512);
    ctx.fillRect(512 - curbW - 12, 0, 7, 512);

    // Crisp tileable center dashes (512 / 64 = 8 exact cycles)
    ctx.fillStyle = laneHex;
    for (let y = 14; y < 512; y += 64) {
      ctx.fillRect(249, y, 14, 34);
    }
  } else {
    // Subtle plaza / T-junction radial stone-asphalt sheen
    ctx.strokeStyle = 'rgba(255,255,255,0.12)';
    ctx.lineWidth = 4;
    ctx.strokeRect(20, 20, 472, 472);
  }

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

function makeTerrainDetailTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = '#e8e8e8';
  ctx.fillRect(0, 0, 256, 256);

  for (let i = 0; i < 2400; i++) {
    const x = hash2(i, 11.4) * 256;
    const y = hash2(i, 23.8) * 256;
    const r = 1.5 + hash2(i, 4.2) * 3.5;
    ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.065)';
    ctx.fillRect(x, y, r, r);
  }

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(90, 90);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeOceanTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d')!;

  ctx.fillStyle = '#0ea7cf';
  ctx.fillRect(0, 0, 512, 512);

  // Painterly sunlit wave ripples
  for (let i = 0; i < 420; i++) {
    const x = hash2(i, 2.1) * 512;
    const y = hash2(i, 8.3) * 512;
    const w = 22 + hash2(i, 5.5) * 48;
    const h = 4 + hash2(i, 9.1) * 6;
    ctx.fillStyle = i % 3 === 0 ? 'rgba(186,248,255,0.22)' : 'rgba(6,112,155,0.22)';
    ctx.beginPath();
    ctx.ellipse(x, y, w * 0.5, h * 0.5, 0.15, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(56, 56);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeBoostPadTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 512;
  const ctx = c.getContext('2d')!;

  const grad = ctx.createLinearGradient(0, 0, 256, 0);
  grad.addColorStop(0, '#ff4500');
  grad.addColorStop(0.5, '#ffbe0b');
  grad.addColorStop(1, '#ff4500');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 512);

  ctx.strokeStyle = '#0f172a';
  ctx.lineWidth = 18;
  ctx.strokeRect(9, 9, 238, 494);

  for (let i = 0; i < 4; i++) {
    const y = 75 + i * 115;
    ctx.beginPath();
    ctx.moveTo(38, y + 48);
    ctx.lineTo(128, y - 24);
    ctx.lineTo(218, y + 48);
    ctx.lineTo(218, y + 82);
    ctx.lineTo(128, y + 10);
    ctx.lineTo(38, y + 82);
    ctx.closePath();
    ctx.fillStyle = i % 2 === 0 ? '#ffffff' : '#00f5ff';
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeSingularityPlazaTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 1024;
  const ctx = c.getContext('2d')!;
  const cx = 512;
  const cy = 512;

  ctx.fillStyle = '#e7eff8';
  ctx.fillRect(0, 0, 1024, 1024);

  // Concentric marble rings + glowing cyan/gold compass inlays
  const drawRing = (r: number, w: number, col: string) => {
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.strokeStyle = col;
    ctx.lineWidth = w;
    ctx.stroke();
  };

  drawRing(475, 22, '#cbd5e1');
  drawRing(438, 10, '#38bdf8');
  drawRing(340, 14, '#f59e0b');
  drawRing(240, 8, '#0284c7');
  drawRing(148, 16, '#1e3a5f');
  drawRing(130, 8, '#38bdf8');

  // 16 radial marble seam lines
  ctx.strokeStyle = 'rgba(30, 58, 95, 0.20)';
  ctx.lineWidth = 4;
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(a) * 140, cy + Math.sin(a) * 140);
    ctx.lineTo(cx + Math.cos(a) * 475, cy + Math.sin(a) * 475);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

/* ==================== PROCEDURAL FALLBACKS FOR NEW OPEN-WORLD GLBS ==================== */

function makeFallbackAgiCoreMonument(): THREE.Group {
  const g = new THREE.Group();
  const marble = new THREE.MeshStandardMaterial({ color: '#eef5ff', roughness: 0.25, metalness: 0.15 });
  const navy = new THREE.MeshStandardMaterial({ color: '#1b3159', roughness: 0.3, metalness: 0.45 });
  const cyan = new THREE.MeshStandardMaterial({
    color: '#38f8ff',
    emissive: '#00e5ff',
    emissiveIntensity: 2.0,
    roughness: 0.15,
  });
  const gold = new THREE.MeshStandardMaterial({
    color: '#ffd644',
    emissive: '#f59e0b',
    emissiveIntensity: 1.8,
    roughness: 0.18,
    metalness: 0.5,
  });

  // Stepped pedestal anchored cleanly at y = 0 (with skirt to -1.2)
  const base1 = new THREE.Mesh(new THREE.CylinderGeometry(8.2, 9.2, 2.8, 12), marble);
  base1.position.y = 0.4;
  g.add(base1);
  const base2 = new THREE.Mesh(new THREE.CylinderGeometry(6.0, 7.2, 2.2, 12), navy);
  base2.position.y = 2.8;
  g.add(base2);
  const baseRing = new THREE.Mesh(new THREE.TorusGeometry(6.6, 0.28, 10, 32), cyan);
  baseRing.rotation.x = Math.PI / 2;
  baseRing.position.y = 3.9;
  g.add(baseRing);

  // 4 sleek vertical accent pylons
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
    const pylon = new THREE.Mesh(new THREE.BoxGeometry(1.4, 15.5, 1.4), navy);
    pylon.position.set(Math.cos(a) * 5.8, 10.2, Math.sin(a) * 5.8);
    g.add(pylon);
    const strip = new THREE.Mesh(new THREE.BoxGeometry(0.45, 13.0, 0.45), cyan);
    strip.position.set(Math.cos(a) * 5.1, 10.6, Math.sin(a) * 5.1);
    g.add(strip);
  }

  // 3 nested glowing orbital rings
  const ringSpecs: [number, number, number, number, THREE.Material][] = [
    [6.6, 0.34, 0.45, 0.2, cyan],
    [5.1, 0.28, -0.65, 0.5, gold],
    [3.6, 0.24, 0.85, -0.4, cyan],
  ];
  ringSpecs.forEach(([r, tube, rx, rz, mat], idx) => {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(r, tube, 12, 36), mat);
    ring.name = `Core_Ring_${idx}`;
    ring.position.y = 17.5;
    ring.rotation.set(rx, 0, rz);
    g.add(ring);
  });

  // Floating radiant golden neural octahedron crystal
  const crystal = new THREE.Mesh(new THREE.OctahedronGeometry(2.8, 0), gold);
  crystal.name = 'Core_Crystal';
  crystal.position.y = 17.5;
  crystal.scale.set(0.95, 1.45, 0.95);
  g.add(crystal);

  return g;
}

function makeFallbackPSwitchGate(): THREE.Group {
  const g = new THREE.Group();
  const blue = new THREE.MeshStandardMaterial({
    color: '#1d6bff',
    emissive: '#1e40af',
    emissiveIntensity: 0.45,
    roughness: 0.25,
    metalness: 0.35,
  });
  const gold = new THREE.MeshStandardMaterial({
    color: '#ffd43b',
    emissive: '#f59e0b',
    emissiveIntensity: 0.85,
    roughness: 0.22,
    metalness: 0.45,
  });
  const neon = new THREE.MeshStandardMaterial({
    color: '#38f8ff',
    emissive: '#00e5ff',
    emissiveIntensity: 2.2,
  });

  // Twin pillar towers flanking a wide 14m drive-through opening!
  for (const sx of [-7.8, 7.8]) {
    const col = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 1.1, 8.6, 12), blue);
    col.position.set(sx, 4.1, 0);
    g.add(col);
    const cap = new THREE.Mesh(new THREE.SphereGeometry(1.05, 12, 10), gold);
    cap.position.set(sx, 8.7, 0);
    g.add(cap);
    const band = new THREE.Mesh(new THREE.CylinderGeometry(0.98, 0.98, 0.5, 12), neon);
    band.position.set(sx, 5.2, 0);
    g.add(band);
  }

  // Overhead span bar
  const bar = new THREE.Mesh(new THREE.BoxGeometry(16.2, 0.85, 0.85), blue);
  bar.position.set(0, 8.1, 0);
  g.add(bar);

  // Glowing circular P-emblem medallion overhead
  const disc = new THREE.Mesh(new THREE.CylinderGeometry(2.1, 2.1, 0.55, 20), blue);
  disc.rotation.x = Math.PI / 2;
  disc.position.set(0, 8.2, 0);
  g.add(disc);
  const rim = new THREE.Mesh(new THREE.TorusGeometry(2.15, 0.25, 10, 24), gold);
  rim.position.set(0, 8.2, 0);
  g.add(rim);
  // Stylized glowing "P" bar + loop
  const pStem = new THREE.Mesh(new THREE.BoxGeometry(0.45, 2.1, 0.72), neon);
  pStem.position.set(-0.42, 8.2, 0);
  g.add(pStem);
  const pLoop = new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.2, 8, 16), neon);
  pLoop.position.set(0.18, 8.65, 0);
  g.add(pLoop);

  return g;
}

function makeFallbackBiomePortalArch(): THREE.Group {
  const g = new THREE.Group();
  const silver = new THREE.MeshStandardMaterial({ color: '#e6eef8', roughness: 0.22, metalness: 0.55 });
  const cyan = new THREE.MeshStandardMaterial({ color: '#38f8ff', emissive: '#00e5ff', emissiveIntensity: 2.0 });
  const gold = new THREE.MeshStandardMaterial({ color: '#fbbf24', emissive: '#f59e0b', emissiveIntensity: 1.4 });

  // 25m wide inner clearance (legs at +-13.4m, well outside 18m-20m highways!)
  for (const sx of [-13.4, 13.4]) {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(1.8, 13.0, 2.4), silver);
    leg.position.set(sx, 5.5, 0);
    g.add(leg);
    const strip = new THREE.Mesh(new THREE.BoxGeometry(0.45, 10.5, 2.55), cyan);
    strip.position.set(sx - Math.sign(sx) * 0.85, 6.2, 0);
    g.add(strip);
  }
  const archTop = new THREE.Mesh(new THREE.BoxGeometry(28.6, 1.8, 2.6), silver);
  archTop.position.set(0, 12.2, 0);
  g.add(archTop);
  const lightStrip = new THREE.Mesh(new THREE.BoxGeometry(25.2, 0.45, 2.75), cyan);
  lightStrip.position.set(0, 11.4, 0);
  g.add(lightStrip);
  const crest = new THREE.Mesh(new THREE.OctahedronGeometry(1.5, 0), gold);
  crest.position.set(0, 14.1, 0);
  g.add(crest);

  return g;
}

function makeFallbackTokenShard(): THREE.Group {
  const g = new THREE.Group();
  const gold = new THREE.MeshStandardMaterial({
    color: '#ffe047',
    emissive: '#f59e0b',
    emissiveIntensity: 1.5,
    roughness: 0.16,
    metalness: 0.45,
  });
  const cyan = new THREE.MeshStandardMaterial({
    color: '#38f8ff',
    emissive: '#00e5ff',
    emissiveIntensity: 2.0,
    roughness: 0.12,
  });

  const core = new THREE.Mesh(new THREE.OctahedronGeometry(0.95, 0), gold);
  core.scale.set(0.85, 1.35, 0.85);
  g.add(core);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(1.25, 0.14, 10, 24), cyan);
  ring.rotation.x = Math.PI * 0.35;
  g.add(ring);

  return g;
}

function makeFallbackHighwayGantry(): THREE.Group {
  const g = new THREE.Group();
  const truss = new THREE.MeshStandardMaterial({ color: '#cbd5e1', roughness: 0.32, metalness: 0.55 });
  const boardMat = new THREE.MeshStandardMaterial({
    color: '#047857',
    emissive: '#065f46',
    emissiveIntensity: 0.55,
    roughness: 0.25,
  });
  const neon = new THREE.MeshStandardMaterial({ color: '#38f8ff', emissive: '#00e5ff', emissiveIntensity: 2.0 });

  // 25m inner span (legs at +-13.5m -> 100% outside 20m road!)
  for (const sx of [-13.5, 13.5]) {
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.65, 0.8, 12.2, 10), truss);
    leg.position.set(sx, 5.1, 0);
    g.add(leg);
  }
  const beam = new THREE.Mesh(new THREE.BoxGeometry(27.8, 0.9, 0.9), truss);
  beam.position.set(0, 10.6, 0);
  g.add(beam);
  const signA = new THREE.Mesh(new THREE.BoxGeometry(8.4, 2.8, 0.5), boardMat);
  signA.position.set(-5.2, 10.7, 0.35);
  g.add(signA);
  const signB = new THREE.Mesh(new THREE.BoxGeometry(8.4, 2.8, 0.5), boardMat);
  signB.position.set(5.2, 10.7, 0.35);
  g.add(signB);
  const arrowStrip = new THREE.Mesh(new THREE.BoxGeometry(18.0, 0.35, 0.65), neon);
  arrowStrip.position.set(0, 9.1, 0.35);
  g.add(arrowStrip);

  return g;
}

/* ==================== SKY DOME & STYLIZED CLOUDS ==================== */

function buildOpenWorldSkyDome(): {
  mesh: THREE.Mesh;
  uniforms: BuiltOpenWorld['skyUniforms'];
} {
  const sky = BIOMES.singularity.sky;
  const uniforms = {
    topColor: { value: new THREE.Color(sky.top) },
    midColor: { value: new THREE.Color(sky.mid) },
    bottomColor: { value: new THREE.Color(sky.horizon) },
  };

  const skyGeo = new THREE.SphereGeometry(1100, 44, 28);
  const skyMat = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    depthTest: true,
    uniforms: {
      topColor: uniforms.topColor,
      midColor: uniforms.midColor,
      bottomColor: uniforms.bottomColor,
      sunDir: { value: new THREE.Vector3(0.42, 0.34, -0.84).normalize() },
    },
    vertexShader: `
      varying vec3 vDir;
      void main() {
        vDir = normalize(position);
        // Strip camera translation so sky dome stays centered on camera across entire 1560m world!
        mat4 rotView = mat4(mat3(viewMatrix));
        vec4 clipPos = projectionMatrix * (rotView * vec4(position, 1.0));
        gl_Position = vec4(clipPos.xy, clipPos.w * 0.9999, clipPos.w);
      }
    `,
    fragmentShader: `
      uniform vec3 topColor;
      uniform vec3 midColor;
      uniform vec3 bottomColor;
      uniform vec3 sunDir;
      varying vec3 vDir;

      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
      }

      void main() {
        vec3 dir = normalize(vDir);
        float h = clamp(dir.y, 0.0, 1.0);
        vec3 col = mix(bottomColor, midColor, smoothstep(0.0, 0.34, h));
        col = mix(col, topColor, smoothstep(0.28, 0.86, h));

        // Warm golden sun glow
        float sunAmt = max(dot(dir, sunDir), 0.0);
        col += vec3(1.0, 0.94, 0.78) * pow(sunAmt, 16.0) * 0.38;
        col += vec3(1.0, 0.99, 0.92) * pow(sunAmt, 240.0) * 1.15;

        // Auto-fade twinkling stars in twilight/cyber biomes (Spaceport / Blackwell)
        float lum = dot(topColor, vec3(0.299, 0.587, 0.114));
        float nightFactor = 1.0 - smoothstep(0.08, 0.24, lum);
        if (nightFactor > 0.02 && h > 0.20) {
          vec2 uv = dir.xz / max(0.22, dir.y) * 95.0;
          vec2 cell = floor(uv);
          vec2 f = fract(uv) - 0.5;
          float rnd = hash(cell);
          float star = smoothstep(0.18, 0.02, length(f)) * step(0.982, rnd) * smoothstep(0.20, 0.55, h);
          col += vec3(0.92, 0.96, 1.0) * star * nightFactor * 1.2;
        }

        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });

  const mesh = new THREE.Mesh(skyGeo, skyMat);
  mesh.frustumCulled = false;
  mesh.renderOrder = -1000;
  return { mesh, uniforms };
}

function buildHighAltitudeClouds(): THREE.Group {
  const g = new THREE.Group();
  const cloudMat = new THREE.MeshStandardMaterial({
    color: '#ffffff',
    emissive: '#dff4ff',
    emissiveIntensity: 0.24,
    roughness: 0.92,
  });
  const sphereGeo = new THREE.SphereGeometry(1, 12, 9);

  for (let i = 0; i < 42; i++) {
    const cluster = new THREE.Group();
    const angle = (i / 42) * Math.PI * 2 + (i % 3) * 0.11;
    const dist = 560 + (i % 5) * 90;
    const height = 185 + (i % 4) * 26;
    cluster.position.set(Math.cos(angle) * dist, height, Math.sin(angle) * dist);

    for (let p = 0; p < 5; p++) {
      const m = new THREE.Mesh(sphereGeo, cloudMat);
      const r = 20 + (p === 2 ? 14 : ((i * 7 + p * 5) % 10));
      m.scale.set(r * 1.55, r * 0.58, r * 1.12);
      m.position.set((p - 2) * 21, p === 2 ? 8 : (p % 2) * 3, p % 2 === 0 ? 5 : -5);
      cluster.add(m);
    }
    g.add(cluster);
  }
  return g;
}

/* ==================== SPATIAL ROAD GRID & RIBBON BUILDER ==================== */

function clampCell(v: number): number {
  const c = Math.floor((v - WORLD_MIN) / SPATIAL_CELL_SIZE);
  return Math.max(0, Math.min(SPATIAL_CELLS - 1, c));
}

function insertSegmentIntoGrid(
  grid: number[][],
  segIdx: number,
  seg: SpatialRoadSegment,
  pad: number
): void {
  const minX = Math.min(seg.ax, seg.bx) - pad;
  const maxX = Math.max(seg.ax, seg.bx) + pad;
  const minZ = Math.min(seg.az, seg.bz) - pad;
  const maxZ = Math.max(seg.az, seg.bz) + pad;
  const cx0 = clampCell(minX);
  const cx1 = clampCell(maxX);
  const cz0 = clampCell(minZ);
  const cz1 = clampCell(maxZ);
  for (let cz = cz0; cz <= cz1; cz++) {
    const row = cz * SPATIAL_CELLS;
    for (let cx = cx0; cx <= cx1; cx++) {
      grid[row + cx].push(segIdx);
    }
  }
}

/**
 * Build a CCW upward-winding road ribbon mesh (matching TrackBuilder's `(a,b,c), (b,d,c)` winding!)
 * Supports both closed loops and open expressways with optional start/end trim for clean T-junctions!
 */
function buildRoadRibbonGeometry(
  road: SampledRoad,
  halfWidth: number,
  yOffset: number,
  trimStartM: number,
  trimEndM: number,
  sampleTerrainAt: (x: number, z: number) => number
): THREE.BufferGeometry {
  const frames = road.frames;
  const closed = road.spec.closed;
  const totalLen = road.totalLength;

  // Build list of frames to include along the ribbon
  const activeFrames: { f: RoadFrame; distAlong: number; skirtDepth: number }[] = [];

  if (closed) {
    const N = frames.length;
    for (let i = 0; i <= N; i++) {
      const f = frames[i % N];
      const th = sampleTerrainAt(f.point.x, f.point.z);
      const isElev = f.point.y - th > 1.4;
      activeFrames.push({
        f,
        distAlong: (i / N) * totalLen,
        skirtDepth: isElev ? 1.75 : 0.65,
      });
    }
  } else {
    const N = frames.length;
    for (let i = 0; i < N; i++) {
      const distAlong = (i / (N - 1)) * totalLen;
      if (distAlong < trimStartM || distAlong > totalLen - trimEndM) continue;
      const f = frames[i];
      const th = sampleTerrainAt(f.point.x, f.point.z);
      const isElev = f.point.y - th > 1.4;
      activeFrames.push({
        f,
        distAlong,
        skirtDepth: isElev ? 1.75 : 0.65,
      });
    }
  }

  const M = activeFrames.length;
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  // Top asphalt deck vertices (left, right)
  for (let i = 0; i < M; i++) {
    const { f, distAlong } = activeFrames[i];
    const left = f.point.clone().addScaledVector(f.right, -halfWidth).addScaledVector(f.up, yOffset);
    const right = f.point.clone().addScaledVector(f.right, halfWidth).addScaledVector(f.up, yOffset);
    positions.push(left.x, left.y, left.z, right.x, right.y, right.z);
    const v = distAlong / 16.0;
    uvs.push(0, v, 1, v);
  }

  // CCW upward top surface: (a, b, c), (b, d, c)
  for (let i = 0; i < M - 1; i++) {
    const a = i * 2;
    const b = a + 1;
    const c = a + 2;
    const d = a + 3;
    indices.push(a, b, c, b, d, c);
  }

  // Side skirt & underside vertices so roads embed cleanly into terrain & bridges look solid!
  const baseOff = M * 2;
  for (let i = 0; i < M; i++) {
    const { f, distAlong, skirtDepth } = activeFrames[i];
    const leftB = f.point.clone().addScaledVector(f.right, -halfWidth).addScaledVector(f.up, yOffset - skirtDepth);
    const rightB = f.point.clone().addScaledVector(f.right, halfWidth).addScaledVector(f.up, yOffset - skirtDepth);
    positions.push(leftB.x, leftB.y, leftB.z, rightB.x, rightB.y, rightB.z);
    const v = distAlong / 16.0;
    uvs.push(0.02, v, 0.98, v);
  }

  for (let i = 0; i < M - 1; i++) {
    // Left side wall (facing -right)
    const t0 = i * 2;
    const t1 = (i + 1) * 2;
    const b0 = baseOff + i * 2;
    const b1 = baseOff + (i + 1) * 2;
    indices.push(t0, t1, b0, t1, b1, b0);

    // Right side wall (facing +right)
    const rt0 = i * 2 + 1;
    const rt1 = (i + 1) * 2 + 1;
    const rb0 = baseOff + i * 2 + 1;
    const rb1 = baseOff + (i + 1) * 2 + 1;
    indices.push(rt0, rb0, rt1, rt1, rb0, rb1);

    // Underside belly (visible when driving underneath elevated viaducts!)
    indices.push(b0, b1, rb0, b1, rb1, rb0);
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/** Compute smooth multi-biome vertex color for the sculpted island terrain */
function computeTerrainVertexColor(x: number, z: number, h: number, slope: number): THREE.Color {
  // Smooth biome blending weights matching openWorldData.ts
  const dSing = Math.hypot(x, z);
  const dSun = Math.hypot(x + 340, z + 340);
  const dAli = Math.hypot(x - 340, z + 340);
  const dSpa = Math.hypot(x - 460, z - 120);
  const dTok = Math.hypot(x - 170, z - 440);
  const dBlk = Math.hypot(x + 360, z - 260);

  const wSing = Math.exp(-(dSing * dSing) / (2 * 165 * 165)) * 1.4;
  const wSun = Math.exp(-(dSun * dSun) / (2 * 225 * 225));
  const wAli = Math.exp(-(dAli * dAli) / (2 * 225 * 225));
  const wSpa = Math.exp(-(dSpa * dSpa) / (2 * 215 * 215));
  const wTok = Math.exp(-(dTok * dTok) / (2 * 230 * 230));
  const wBlk = Math.exp(-(dBlk * dBlk) / (2 * 215 * 215));
  const wSum = wSing + wSun + wAli + wSpa + wTok + wBlk + 1e-4;

  // Vibrant Nintendo Mario Kart World biome terrain palettes
  const cSing = new THREE.Color('#64c450'); // Lush vibrant park lawn
  const cSun = new THREE.Color('#5ec74c');  // Bright coastal meadow
  const cAli = new THREE.Color('#cf6c38');  // Warm red-rock & autumn terracotta
  const cSpa = new THREE.Color('#304368');  // Sleek orbital launch tarmac slate
  const cTok = new THREE.Color('#e8b85c');  // Golden sun-baked desert sand
  const cBlk = new THREE.Color('#2d3e54');  // Cyber-urban dark slate plaza

  const col = new THREE.Color(0, 0, 0);
  col.r = (wSing * cSing.r + wSun * cSun.r + wAli * cAli.r + wSpa * cSpa.r + wTok * cTok.r + wBlk * cBlk.r) / wSum;
  col.g = (wSing * cSing.g + wSun * cSun.g + wAli * cAli.g + wSpa * cSpa.g + wTok * cTok.g + wBlk * cBlk.g) / wSum;
  col.b = (wSing * cSing.b + wSun * cSun.b + wAli * cAli.b + wSpa * cSpa.b + wTok * cTok.b + wBlk * cBlk.b) / wSum;

  // Sunway golden sandy beach near NW coastline
  const r = Math.hypot(x, z);
  const beachSand = new THREE.Color('#f4d88c');
  const shoreMask = (1 - smoothstep(1.3, 3.6, h)) * smoothstep(-1.6, 0.2, h);
  // Extra golden beach expanse in Sunway Bay
  const sunwayBeach = smoothstep(465, 575, r) * (wSun / wSum) * 1.8;
  col.lerp(beachSand, Math.min(1, Math.max(shoreMask * 0.92, sunwayBeach)));

  // Shallow turquoise seabed tint below water level
  if (h < -0.2) {
    const seaTint = smoothstep(-0.2, -2.5, h);
    col.lerp(new THREE.Color('#2794b0'), seaTint * 0.85);
  }

  // Steep hill/mesa rocky strata accent
  if (slope > 0.28 && h > 2.5) {
    const rockMask = smoothstep(0.28, 0.65, slope);
    const rockTint = wTok > wAli ? new THREE.Color('#c97a3a') : new THREE.Color('#a85532');
    col.lerp(rockTint, rockMask * 0.55);
  }

  return col;
}

/* ==================== MAIN OPEN WORLD BUILDER ==================== */

export function buildOpenWorld(assets: AssetLoader): BuiltOpenWorld {
  const group = new THREE.Group();
  const boostPads: WorldBoostPad[] = [];
  const jumpRamps: WorldJumpRamp[] = [];
  const shardMeshes = new Map<string, THREE.Object3D>();
  const gateMeshes = new Map<string, THREE.Object3D>();
  const dynamicProps: BuiltOpenWorld['dynamicProps'] = [];

  // 1. Sample all 7 Interconnected Roads & build dual spatial hash grids
  const sampledRoads: SampledRoad[] = [];
  const roadPolylines: BuiltOpenWorld['roadPolylines'] = [];
  const segments: SpatialRoadSegment[] = [];
  const driveGrid: number[][] = Array.from({ length: SPATIAL_CELLS * SPATIAL_CELLS }, () => []);
  const corridorGrid: number[][] = Array.from({ length: SPATIAL_CELLS * SPATIAL_CELLS }, () => []);

  const worldUp = new THREE.Vector3(0, 1, 0);

  WORLD_ROADS.forEach((spec, roadIdx) => {
    const pts = spec.points.map(([x, y, z]) => new THREE.Vector3(x, y, z));
    const curve = new THREE.CatmullRomCurve3(pts, spec.closed, 'catmullrom', 0.45);
    const totalLength = curve.getLength();
    const count = Math.max(56, Math.round(totalLength / 5.5));
    const frames: RoadFrame[] = [];
    const polyPts: { x: number; y: number; z: number }[] = [];

    for (let i = 0; i < count; i++) {
      const t = spec.closed ? i / count : i / (count - 1);
      const point = curve.getPointAt(t);
      const tangent = curve.getTangentAt(t).normalize();
      const right = new THREE.Vector3().crossVectors(tangent, worldUp).normalize();
      const up = new THREE.Vector3().crossVectors(right, tangent).normalize();
      frames.push({ t, point, tangent, right, up });
      // Subsample polyline neatly (~every 2nd sample for crisp fast minimap/AI routing)
      if (i % 2 === 0 || i === count - 1) {
        polyPts.push({
          x: Number(point.x.toFixed(2)),
          y: Number(point.y.toFixed(2)),
          z: Number(point.z.toFixed(2)),
        });
      }
    }

    sampledRoads.push({ spec, roadIdx, totalLength, frames });
    roadPolylines.push({ id: spec.id, closed: spec.closed, points: polyPts });

    const halfWidth = spec.width * 0.5;
    const segCount = spec.closed ? count : count - 1;
    for (let i = 0; i < segCount; i++) {
      const f0 = frames[i];
      const f1 = frames[(i + 1) % count];
      const ax = f0.point.x;
      const ay = f0.point.y;
      const az = f0.point.z;
      const bx = f1.point.x;
      const by = f1.point.y;
      const bz = f1.point.z;
      const dx = bx - ax;
      const dz = bz - az;
      const lenSq = dx * dx + dz * dz + 1e-6;
      const avgUp = new THREE.Vector3().addVectors(f0.up, f1.up).normalize();

      const seg: SpatialRoadSegment = {
        roadId: spec.id,
        roadIdx,
        ax,
        ay,
        az,
        bx,
        by,
        bz,
        dx,
        dz,
        lenSq,
        halfWidth,
        ux: avgUp.x,
        uy: avgUp.y,
        uz: avgUp.z,
      };
      const segIdx = segments.length;
      segments.push(seg);
      insertSegmentIntoGrid(driveGrid, segIdx, seg, halfWidth + 2.5);
      insertSegmentIntoGrid(corridorGrid, segIdx, seg, halfWidth + 34.0);
    }
  });

  // Helper: distance & road clearance query using corridorGrid (fast O(1)!)
  const queryNearestRoadCorridor = (
    x: number,
    z: number
  ): { dist: number; roadY: number; halfWidth: number; clearanceMargin: number } => {
    const cx = clampCell(x);
    const cz = clampCell(z);
    const bucket = corridorGrid[cz * SPATIAL_CELLS + cx];
    let bestDist = Infinity;
    let bestY = 0;
    let bestHW = 10;
    let bestMargin = Infinity;

    for (let i = 0; i < bucket.length; i++) {
      const s = segments[bucket[i]];
      const u = Math.max(0, Math.min(1, ((x - s.ax) * s.dx + (z - s.az) * s.dz) / s.lenSq));
      const px = s.ax + s.dx * u;
      const pz = s.az + s.dz * u;
      const d = Math.hypot(x - px, z - pz);
      const margin = d - s.halfWidth;
      if (margin < bestMargin) {
        bestMargin = margin;
        bestDist = d;
        bestY = s.ay + (s.by - s.ay) * u;
        bestHW = s.halfWidth;
      }
    }
    return { dist: bestDist, roadY: bestY, halfWidth: bestHW, clearanceMargin: bestMargin };
  };

  // 2. Sculpt the Continuous 260×260 Island Terrain HeightGrid (ZERO terrain ever poking through roads!)
  const stride = TERRAIN_GRID_N + 1;
  const heightGrid = new Float32Array(stride * stride);

  for (let iz = 0; iz <= TERRAIN_GRID_N; iz++) {
    const z = WORLD_MIN + iz * TERRAIN_CELL_SIZE;
    for (let ix = 0; ix <= TERRAIN_GRID_N; ix++) {
      const x = WORLD_MIN + ix * TERRAIN_CELL_SIZE;
      const baseH = computeNaturalTerrainHeight(x, z);
      const q = queryNearestRoadCorridor(x, z);

      let finalH = baseH;
      if (q.dist < q.halfWidth + 28.0) {
        // Smoothly distinguish elevated bridges/viaducts from ground-hugging roads!
        const clearance = q.roadY - baseH;
        const bridgeWeight = smoothstep(1.65, 4.3, clearance);
        const flatWeight = 1 - smoothstep(q.halfWidth * 1.18, q.halfWidth + 26.0, q.dist);
        const sculptWeight = flatWeight * (1 - bridgeWeight);
        finalH = baseH * (1 - sculptWeight) + (q.roadY - 0.22) * sculptWeight;

        // Hard mathematical safety clamp under every road ribbon: terrain NEVER pokes through asphalt!
        if (q.dist <= q.halfWidth * 1.15) {
          finalH = Math.min(finalH, q.roadY - 0.18);
        }
      }
      heightGrid[iz * stride + ix] = finalH;
    }
  }

  // Exact triangle-plane terrain lookup matching the rendered terrain mesh 100%!
  const sampleTerrainExact = (x: number, z: number): number => {
    const gx = (x - WORLD_MIN) / TERRAIN_CELL_SIZE;
    const gz = (z - WORLD_MIN) / TERRAIN_CELL_SIZE;
    const ix = Math.max(0, Math.min(TERRAIN_GRID_N - 1, Math.floor(gx)));
    const iz = Math.max(0, Math.min(TERRAIN_GRID_N - 1, Math.floor(gz)));
    const fx = Math.max(0, Math.min(1, gx - ix));
    const fz = Math.max(0, Math.min(1, gz - iz));

    const idx00 = iz * stride + ix;
    const h00 = heightGrid[idx00];
    const h10 = heightGrid[idx00 + 1];
    const h01 = heightGrid[idx00 + stride];
    const h11 = heightGrid[idx00 + stride + 1];

    if (fx + fz <= 1) {
      return h00 + fx * (h10 - h00) + fz * (h01 - h00);
    }
    return h11 + (1 - fx) * (h01 - h11) + (1 - fz) * (h10 - h11);
  };

  const sampleTerrainNormal = (x: number, z: number): THREE.Vector3 => {
    const eps = 2.5;
    const hL = sampleTerrainExact(x - eps, z);
    const hR = sampleTerrainExact(x + eps, z);
    const hD = sampleTerrainExact(x, z - eps);
    const hU = sampleTerrainExact(x, z + eps);
    return new THREE.Vector3(hL - hR, 2 * eps, hD - hU).normalize();
  };

  // Build Terrain Mesh with exact CCW upward winding: (v00, v01, v10), (v10, v01, v11)
  const terrainPositions = new Float32Array(stride * stride * 3);
  const terrainUVs = new Float32Array(stride * stride * 2);
  const terrainColors = new Float32Array(stride * stride * 3);
  const terrainIndices = new Uint32Array(TERRAIN_GRID_N * TERRAIN_GRID_N * 6);

  for (let iz = 0; iz <= TERRAIN_GRID_N; iz++) {
    const z = WORLD_MIN + iz * TERRAIN_CELL_SIZE;
    for (let ix = 0; ix <= TERRAIN_GRID_N; ix++) {
      const x = WORLD_MIN + ix * TERRAIN_CELL_SIZE;
      const vi = iz * stride + ix;
      const h = heightGrid[vi];

      terrainPositions[vi * 3] = x;
      terrainPositions[vi * 3 + 1] = h;
      terrainPositions[vi * 3 + 2] = z;
      terrainUVs[vi * 2] = ix / TERRAIN_GRID_N;
      terrainUVs[vi * 2 + 1] = iz / TERRAIN_GRID_N;

      // Finite-difference local slope for rocky cliff coloring
      const hR = heightGrid[iz * stride + Math.min(TERRAIN_GRID_N, ix + 1)];
      const hD = heightGrid[Math.min(TERRAIN_GRID_N, iz + 1) * stride + ix];
      const slope = Math.hypot(hR - h, hD - h) / TERRAIN_CELL_SIZE;
      const col = computeTerrainVertexColor(x, z, h, slope);
      terrainColors[vi * 3] = col.r;
      terrainColors[vi * 3 + 1] = col.g;
      terrainColors[vi * 3 + 2] = col.b;
    }
  }

  let triPtr = 0;
  for (let iz = 0; iz < TERRAIN_GRID_N; iz++) {
    for (let ix = 0; ix < TERRAIN_GRID_N; ix++) {
      const v00 = iz * stride + ix;
      const v10 = v00 + 1;
      const v01 = v00 + stride;
      const v11 = v01 + 1;
      terrainIndices[triPtr++] = v00;
      terrainIndices[triPtr++] = v01;
      terrainIndices[triPtr++] = v10;
      terrainIndices[triPtr++] = v10;
      terrainIndices[triPtr++] = v01;
      terrainIndices[triPtr++] = v11;
    }
  }

  const terrainGeo = new THREE.BufferGeometry();
  terrainGeo.setAttribute('position', new THREE.BufferAttribute(terrainPositions, 3));
  terrainGeo.setAttribute('uv', new THREE.BufferAttribute(terrainUVs, 2));
  terrainGeo.setAttribute('color', new THREE.BufferAttribute(terrainColors, 3));
  terrainGeo.setIndex(new THREE.BufferAttribute(terrainIndices, 1));
  terrainGeo.computeVertexNormals();

  const terrainMat = new THREE.MeshStandardMaterial({
    vertexColors: true,
    map: makeTerrainDetailTexture(),
    roughness: 0.88,
    metalness: 0.02,
  });
  const terrainMesh = new THREE.Mesh(terrainGeo, terrainMat);
  terrainMesh.receiveShadow = true;
  group.add(terrainMesh);

  // 3. Exact Fast O(1) `sampleGround(x, z, prevY)` Query Engine!
  const sampleGround = (x: number, z: number, prevY?: number): GroundSample => {
    const biomeId = getBiomeSpecAt(x, z).id;
    const terrainH = sampleTerrainExact(x, z);

    const cx = clampCell(x);
    const cz = clampCell(z);
    const bucket = driveGrid[cz * SPATIAL_CELLS + cx];

    let bestScore = Infinity;
    let hitY = 0;
    let hitRoadId: string | null = null;
    let hitUx = 0;
    let hitUy = 1;
    let hitUz = 0;

    for (let i = 0; i < bucket.length; i++) {
      const s = segments[bucket[i]];
      const u = Math.max(0, Math.min(1, ((x - s.ax) * s.dx + (z - s.az) * s.dz) / s.lenSq));
      const px = s.ax + s.dx * u;
      const pz = s.az + s.dz * u;
      const dist = Math.hypot(x - px, z - pz);
      if (dist > s.halfWidth + 0.45) continue;

      const py = s.ay + (s.by - s.ay) * u;
      const isElevated = py > terrainH + 2.2;
      // If driving UNDER an elevated bridge/viaduct, stay cleanly on the ground underneath!
      if (isElevated && prevY !== undefined && prevY < py - 2.8) {
        continue;
      }

      const normDist = dist / s.halfWidth;
      if (normDist < bestScore) {
        bestScore = normDist;
        hitY = py;
        hitRoadId = s.roadId;
        hitUx = s.ux;
        hitUy = s.uy;
        hitUz = s.uz;
      }
    }

    if (hitRoadId !== null) {
      return {
        height: hitY,
        normal: new THREE.Vector3(hitUx, hitUy, hitUz),
        onRoad: true,
        inWater: false,
        biomeId,
        roadId: hitRoadId,
      };
    }

    return {
      height: terrainH,
      normal: sampleTerrainNormal(x, z),
      onRoad: false,
      inWater: terrainH < -0.55,
      biomeId,
      roadId: null,
    };
  };

  // 4. Sky Dome, High-Altitude Clouds, and Shimmering Turquoise Ocean!
  const { mesh: skyDome, uniforms: skyUniforms } = buildOpenWorldSkyDome();
  group.add(skyDome);

  const clouds = buildHighAltitudeClouds();
  group.add(clouds);
  dynamicProps.push({ obj: clouds, kind: 'spin', speed: 0.0025, baseY: 0 });

  const oceanMat = new THREE.MeshStandardMaterial({
    map: makeOceanTexture(),
    color: '#19b5dc',
    emissive: '#0c6887',
    emissiveIntensity: 0.28,
    roughness: 0.22,
    metalness: 0.16,
  });
  const ocean = new THREE.Mesh(new THREE.PlaneGeometry(4600, 4600), oceanMat);
  ocean.rotation.x = -Math.PI / 2;
  ocean.position.y = -1.2;
  ocean.receiveShadow = true;
  group.add(ocean);

  // 5. Render All 7 Interconnected Paved Road Ribbons + Seamless T-Junction Plaza Aprons!
  const plazaRoadMat = new THREE.MeshStandardMaterial({
    map: makeHighwayTexture('#384356', '#38f8ff', '#fbbf24', '#ffffff', true),
    roughness: 0.58,
    metalness: 0.08,
    side: THREE.DoubleSide,
  });
  const highwayRoadMat = new THREE.MeshStandardMaterial({
    map: makeHighwayTexture('#3b4557', '#ffd84d', '#ff3b30', '#ffffff', true),
    roughness: 0.60,
    metalness: 0.07,
    side: THREE.DoubleSide,
  });
  const junctionApronMat = new THREE.MeshStandardMaterial({
    map: makeHighwayTexture('#3a4456', '#ffd84d', '#3a4456', '#3a4456', false),
    roughness: 0.60,
    metalness: 0.07,
    polygonOffset: true,
    polygonOffsetFactor: -1,
    polygonOffsetUnits: -1,
  });

  for (const sr of sampledRoads) {
    const isHub = sr.spec.id === 'roundabout_hub';
    const isOpenRadial = !sr.spec.closed;
    // Trim open radials cleanly at outer edge of roundabout (9.6m) and inner edge of outer_ring (8.6m)
    const geo = buildRoadRibbonGeometry(
      sr,
      sr.spec.width * 0.5,
      0.02,
      isOpenRadial ? 9.6 : 0,
      isOpenRadial ? 8.6 : 0,
      sampleTerrainExact
    );
    const mesh = new THREE.Mesh(geo, isHub ? plazaRoadMat : highwayRoadMat);
    mesh.receiveShadow = true;
    group.add(mesh);
  }

  // Seamless T-Junction Asphalt Aprons (eliminates curb-stripes crossing turning mouths + zero z-fighting!)
  const junctionDashMat = new THREE.MeshStandardMaterial({
    color: '#ffffff',
    emissive: '#e2e8f0',
    emissiveIntensity: 0.25,
    roughness: 0.45,
  });
  for (const jn of ROAD_JUNCTIONS) {
    const apronGroup = new THREE.Group();
    apronGroup.position.set(jn.pos[0], jn.pos[1] + 0.045, jn.pos[2]);

    // Smooth chamfered circular asphalt pad spanning the full T-junction turning radius
    const apronRadius = Math.max(jn.ringWidth, jn.radialWidth) * 0.66;
    const disc = new THREE.Mesh(
      new THREE.CylinderGeometry(apronRadius, apronRadius + 0.6, 0.08, 24),
      junctionApronMat
    );
    disc.receiveShadow = true;
    apronGroup.add(disc);

    // Subtle crisp merge guide chevrons aligned with radial entry
    const fwdX = Math.sin(jn.radialHeading);
    const fwdZ = Math.cos(jn.radialHeading);
    const rightX = fwdZ;
    const rightZ = -fwdX;
    for (let k = -1; k <= 1; k++) {
      const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.04, 3.2), junctionDashMat);
      stripe.position.set(rightX * k * 3.8, 0.055, rightZ * k * 3.8);
      stripe.rotation.y = jn.radialHeading;
      apronGroup.add(stripe);
    }
    group.add(apronGroup);
  }

  // 6. Automatic Viaduct Pillars & Bridge Guardrails wherever Road Height > Terrain Height + 1.5m!
  const pillarMat = new THREE.MeshStandardMaterial({ color: '#cbd5e1', roughness: 0.42, metalness: 0.32 });
  const spacePillarMat = new THREE.MeshStandardMaterial({
    color: '#1989ad',
    emissive: '#083a52',
    emissiveIntensity: 0.35,
    roughness: 0.34,
    metalness: 0.45,
  });
  const railPostMat = new THREE.MeshStandardMaterial({ color: '#f97316', roughness: 0.32, metalness: 0.3 });
  const railBarMat = new THREE.MeshStandardMaterial({ color: '#f8fafc', roughness: 0.25, metalness: 0.25 });
  const neonRailMat = new THREE.MeshStandardMaterial({
    color: '#38f8ff',
    emissive: '#00d9ff',
    emissiveIntensity: 1.1,
    roughness: 0.22,
  });

  const pillarGeo = new THREE.CylinderGeometry(1.15, 1.45, 1.0, 10);
  const railPostGeo = new THREE.BoxGeometry(0.42, 1.45, 0.42);
  const railBeamGeo = new THREE.BoxGeometry(0.32, 0.38, 1.0);

  for (const sr of sampledRoads) {
    if (sr.spec.id === 'roundabout_hub') continue;
    const frames = sr.frames;
    const halfW = sr.spec.width * 0.5;
    const step = 3;

    for (let i = 0; i < frames.length; i += step) {
      const f = frames[i];
      const fNext = sr.spec.closed ? frames[(i + step) % frames.length] : frames[Math.min(frames.length - 1, i + step)];
      const th = sampleTerrainExact(f.point.x, f.point.z);
      const clearance = f.point.y - th;
      if (clearance <= 1.5) continue;

      const isSciFi = getBiomeSpecAt(f.point.x, f.point.z).id === 'spaceport';

      // Side guardrails along elevated bridges & viaducts
      if (f !== fNext) {
        const thNext = sampleTerrainExact(fNext.point.x, fNext.point.z);
        if (fNext.point.y - thNext > 1.2) {
          for (const side of [-1, 1]) {
            const p0 = f.point.clone().addScaledVector(f.right, side * (halfW + 0.35));
            const p1 = fNext.point.clone().addScaledVector(fNext.right, side * (halfW + 0.35));
            const post = new THREE.Mesh(railPostGeo, railPostMat);
            post.position.copy(p0).add(new THREE.Vector3(0, 0.65, 0));
            group.add(post);

            const mid = new THREE.Vector3().addVectors(p0, p1).multiplyScalar(0.5).add(new THREE.Vector3(0, 0.92, 0));
            const beam = new THREE.Mesh(railBeamGeo, isSciFi ? neonRailMat : railBarMat);
            beam.scale.z = p0.distanceTo(p1) * 1.04;
            beam.position.copy(mid);
            beam.lookAt(p1.clone().add(new THREE.Vector3(0, 0.92, 0)));
            group.add(beam);
          }
        }
      }

      // Twin heavy support columns every 9 samples (~50m) descending cleanly into terrain/seabed
      if (i % 9 === 0 && clearance > 2.2) {
        const colH = clearance + 5.2;
        for (const side of [-1, 1]) {
          const p = f.point.clone().addScaledVector(f.right, side * (halfW * 0.72));
          const col = new THREE.Mesh(pillarGeo, isSciFi ? spacePillarMat : pillarMat);
          col.scale.y = colH;
          col.position.set(p.x, p.y - colH * 0.5 - 1.2, p.z);
          col.castShadow = true;
          group.add(col);
        }
      }
    }
  }

  // 7. Strict Road-Cleared & Overlap-Free Placement Registry
  const occupied: { x: number; z: number; r: number }[] = [];

  const isRoadClear = (x: number, z: number, propRadius: number, extraMargin = 4.5): boolean => {
    const q = queryNearestRoadCorridor(x, z);
    // Strict guarantee: distToAnyRoad > roadWidth * 0.72 + propRadius (since halfWidth = 0.5*W, halfWidth + 0.22*W + propRadius!)
    const required = q.halfWidth * 1.44 + extraMargin + propRadius;
    return q.dist > required;
  };

  const canPlaceProp = (x: number, z: number, propRadius: number, extraRoadMargin = 4.5): boolean => {
    if (Math.hypot(x, z) > 650) return false;
    if (!isRoadClear(x, z, propRadius, extraRoadMargin)) return false;
    for (let i = 0; i < occupied.length; i++) {
      const o = occupied[i];
      const dx = x - o.x;
      const dz = z - o.z;
      const minD = propRadius + o.r;
      if (dx * dx + dz * dz < minD * minD) return false;
    }
    return true;
  };

  const registerProp = (x: number, z: number, propRadius: number): void => {
    occupied.push({ x, z, r: propRadius });
  };

  /** Compute lowest corner elevation across a prop's footprint so NO building corner ever floats on a slope! */
  const footprintMinY = (x: number, z: number, r: number): number => {
    const c = sampleTerrainExact(x, z);
    if (r <= 1.5) return c;
    const d = r * 0.65;
    return Math.min(
      c,
      sampleTerrainExact(x + d, z),
      sampleTerrainExact(x - d, z),
      sampleTerrainExact(x, z + d),
      sampleTerrainExact(x, z - d)
    );
  };

  // Reserve space around all 30 shards & 6 P-Switch gates first so props NEVER cover collectibles!
  for (const sh of WORLD_SHARDS) registerProp(sh.pos[0], sh.pos[2], 5.5);
  for (const ch of P_SWITCH_CHALLENGES) registerProp(ch.gatePos[0], ch.gatePos[2], 12.0);

  // 8. Glowing Boost Pads (24 across roundabout, outer ring & all 5 radials!)
  const boostTex = makeBoostPadTexture();
  const boostMat = new THREE.MeshStandardMaterial({
    map: boostTex,
    emissive: '#ffaa00',
    emissiveMap: boostTex,
    emissiveIntensity: 0.95,
    roughness: 0.25,
    polygonOffset: true,
    polygonOffsetFactor: -2,
    polygonOffsetUnits: -2,
  });

  const boostSpecs: [string, number, number, number][] = [
    // Roundabout Hub (4)
    ['roundabout_hub', 0.14, 0, 10],
    ['roundabout_hub', 0.39, 0, 10],
    ['roundabout_hub', 0.61, 0, 10],
    ['roundabout_hub', 0.87, 0, 10],
    // Outer Ring (10 — 2 per outer biome!)
    ['outer_ring', 0.025, 0, 11],
    ['outer_ring', 0.132, 0, 12],
    ['outer_ring', 0.235, 0, 11],
    ['outer_ring', 0.330, 0, 11],
    ['outer_ring', 0.405, 0, 12],
    ['outer_ring', 0.472, 0, 11],
    ['outer_ring', 0.578, 0, 11],
    ['outer_ring', 0.695, 0, 11],
    ['outer_ring', 0.848, 0, 12],
    ['outer_ring', 0.935, 0, 11],
    // 5 Radial Expressways (10 — 2 per radial!)
    ['radial_sunway', 0.32, 0, 10],
    ['radial_sunway', 0.72, 0, 10],
    ['radial_alignment', 0.32, 0, 10],
    ['radial_alignment', 0.74, 0, 10],
    ['radial_spaceport', 0.32, 0, 11],
    ['radial_spaceport', 0.72, 0, 11],
    ['radial_tokens', 0.32, 0, 10],
    ['radial_tokens', 0.72, 0, 10],
    ['radial_blackwell', 0.32, 0, 10],
    ['radial_blackwell', 0.72, 0, 10],
  ];

  for (const [roadId, t, lat, len] of boostSpecs) {
    const f = sampleRoadFrame(roadId, t);
    const pos = f.point.clone().addScaledVector(f.right, lat).addScaledVector(f.up, 0.11);
    const padW = 6.2;
    const pad = new THREE.Mesh(new THREE.PlaneGeometry(padW, len), boostMat);
    pad.position.copy(pos);
    pad.quaternion.setFromRotationMatrix(makeRoadBasis(f));
    pad.rotateX(-Math.PI / 2);
    group.add(pad);

    boostPads.push({
      x: Number(pos.x.toFixed(2)),
      y: Number(f.point.y.toFixed(2)),
      z: Number(pos.z.toFixed(2)),
      heading: f.heading,
      length: len,
      width: padW,
    });
  }

  // 9. Stylized Glowing Chevron Jump Ramps (14 total: 11 road stunt ramps + 3 off-road stunt kickers!)
  const rampMat = new THREE.MeshStandardMaterial({
    color: '#ff8800',
    emissive: '#ff5500',
    emissiveIntensity: 0.38,
    roughness: 0.32,
  });
  const rampEdgeMat = new THREE.MeshStandardMaterial({
    color: '#00f5ff',
    emissive: '#00d9ff',
    emissiveIntensity: 1.55,
  });

  const buildRampMesh = (width: number, length: number, peakH = 2.35): THREE.Group => {
    const rg = new THREE.Group();
    const halfL = length * 0.5;
    const shape = new THREE.Shape();
    shape.moveTo(-halfL, 0);
    shape.lineTo(halfL, 0);
    shape.lineTo(-halfL, peakH);
    shape.closePath();

    const wedgeGeo = new THREE.ExtrudeGeometry(shape, { depth: width, bevelEnabled: false });
    wedgeGeo.translate(0, 0, -width * 0.5);
    wedgeGeo.rotateY(-Math.PI / 2);
    const wedge = new THREE.Mesh(wedgeGeo, rampMat);
    wedge.castShadow = true;
    wedge.receiveShadow = true;
    rg.add(wedge);

    const slopeLen = Math.hypot(length, peakH);
    const slopePad = new THREE.Mesh(new THREE.PlaneGeometry(width * 0.74, slopeLen * 0.92), boostMat);
    slopePad.position.set(0, peakH * 0.54, 0);
    slopePad.rotation.x = -Math.PI / 2 + Math.atan2(peakH, length);
    rg.add(slopePad);

    for (const sx of [-width * 0.48, width * 0.48]) {
      const edge = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.42, slopeLen), rampEdgeMat);
      edge.position.set(sx, peakH * 0.52, 0);
      edge.rotation.x = Math.atan2(peakH, length);
      rg.add(edge);
    }
    return rg;
  };

  const roadRampSpecs: [string, number, number, number, number][] = [
    ['outer_ring', 0.088, 0, 11.5, 14.5], // Sunway Beach launch
    ['outer_ring', 0.145, 0, 12.0, 15.5], // North Bay Bridge crest sky jump
    ['outer_ring', 0.305, 0, 11.0, 14.5], // Alignment Mountain ridge jump
    ['outer_ring', 0.365, 0, 11.0, 14.0], // Alignment-to-Spaceport pass jump
    ['outer_ring', 0.455, 0, 12.0, 16.0], // Spaceport Viaduct orbital jump
    ['outer_ring', 0.545, 0, 11.5, 14.5], // Desert canyon descent jump
    ['outer_ring', 0.652, 0, 12.5, 16.0], // Southern Dune mega stunt jump
    ['outer_ring', 0.745, 0, 11.5, 14.5], // Blackwell skyline entry jump
    ['outer_ring', 0.905, 0, 12.0, 15.0], // Glass tunnel exit turbo jump
    ['radial_alignment', 0.52, 0, 10.5, 13.8],
    ['radial_tokens', 0.52, 0, 10.5, 14.2],
  ];

  for (const [roadId, t, lat, width, power] of roadRampSpecs) {
    const f = sampleRoadFrame(roadId, t);
    const pos = f.point.clone().addScaledVector(f.right, lat).addScaledVector(f.up, 0.06);
    const length = 9.2;
    const rg = buildRampMesh(width, length);
    rg.position.copy(pos);
    rg.quaternion.setFromRotationMatrix(makeRoadBasis(f));
    group.add(rg);
    registerProp(pos.x, pos.z, 9.0);

    jumpRamps.push({
      x: Number(pos.x.toFixed(2)),
      y: Number(f.point.y.toFixed(2)),
      z: Number(pos.z.toFixed(2)),
      heading: f.heading,
      width,
      length,
      power,
    });
  }

  // 3 Off-Road Stunt Playgrounds (Golden Beach, Desert Dunes, Central Park Outskirts!)
  const offroadRampSpecs: [number, number, number, number, number][] = [
    [-408, -420, 0.6, 11.0, 15.5], // Sunway Beach Stunt Kicker
    [228, 345, -0.9, 12.0, 16.5],  // Tokens Golden Dune Mega Kicker
    [-255, 365, 1.2, 11.0, 15.0],  // Blackwell Cyber Plaza Kicker
  ];
  for (const [rx, rz, heading, width, power] of offroadRampSpecs) {
    if (!canPlaceProp(rx, rz, 7.5, 6.0)) continue;
    const ry = sampleTerrainExact(rx, rz);
    const length = 9.5;
    const rg = buildRampMesh(width, length, 2.6);
    rg.position.set(rx, ry - 0.15, rz);
    rg.quaternion.setFromRotationMatrix(makeHeadingBasis(heading));
    group.add(rg);
    registerProp(rx, rz, 10.5);

    jumpRamps.push({
      x: rx,
      y: Number(ry.toFixed(2)),
      z: rz,
      heading,
      width,
      length,
      power,
    });
  }

  // 10. Place 6 P-Switch Challenge Gates (100% centered & drive-through over paved highways!)
  for (const ch of P_SWITCH_CHALLENGES) {
    const gate = cloneOptionalProp(assets, 'p_switch_gate', makeFallbackPSwitchGate);
    gate.scale.setScalar(1.08);
    gate.position.set(ch.gatePos[0], ch.gatePos[1] - 0.1, ch.gatePos[2]);
    gate.quaternion.setFromRotationMatrix(makeHeadingBasis(ch.gateHeading));
    group.add(gate);
    gateMeshes.set(ch.id, gate);
  }

  // 11. Place 30 Collectible AGI Shards (verified cleanly above ground/road!)
  for (const sh of WORLD_SHARDS) {
    const groundY = sampleGround(sh.pos[0], sh.pos[2]).height;
    const safeY = Math.max(sh.pos[1], groundY + 1.55);
    sh.pos[1] = Number(safeY.toFixed(2));

    const shardObj = cloneOptionalProp(assets, 'token_shard', makeFallbackTokenShard);
    shardObj.position.set(sh.pos[0], safeY, sh.pos[2]);
    group.add(shardObj);
    shardMeshes.set(sh.id, shardObj);
    dynamicProps.push({ obj: shardObj, kind: 'spin', speed: 1.8, baseY: safeY });
  }

  // 12. Over-Road Iconic Structures (All cleanly spanning OUTSIDE 18m–20m road edges -> ZERO pillars in road!)
  const placeOverRoad = (
    roadId: string,
    t: number,
    obj: THREE.Object3D,
    yOffset = 0,
    scale = 1.0
  ) => {
    const f = sampleRoadFrame(roadId, t);
    obj.position.copy(f.point).addScaledVector(f.up, yOffset);
    obj.quaternion.setFromRotationMatrix(makeRoadBasis(f));
    obj.scale.setScalar(scale);
    group.add(obj);
  };

  // 5 Biome Welcome Portals at the mouth of all 5 radial expressways!
  for (const rId of ['radial_sunway', 'radial_alignment', 'radial_spaceport', 'radial_tokens', 'radial_blackwell']) {
    const portal = cloneOptionalProp(assets, 'biome_portal_arch', makeFallbackBiomePortalArch);
    placeOverRoad(rId, 0.16, portal, -0.25, 1.0);
  }

  // 5 Overhead Highway Directional Gantries across Outer Ring!
  for (const gt of [0.02, 0.23, 0.495, 0.64, 0.955]) {
    const gantry = cloneOptionalProp(assets, 'highway_sign_gantry', makeFallbackHighwayGantry);
    placeOverRoad('outer_ring', gt, gantry, -0.25, 1.0);
  }

  // Sunway North Bay Coastal Suspension Bridge Twin Red Towers + Anchored Cables!
  const ggMat = new THREE.MeshStandardMaterial({ color: '#e63b22', roughness: 0.30, metalness: 0.25 });
  const cableMat = new THREE.MeshStandardMaterial({ color: '#ffe082', roughness: 0.28, metalness: 0.55 });
  for (const bt of [0.104, 0.158]) {
    const tower = new THREE.Group();
    for (const sx of [-14.2, 14.2]) {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(2.5, 68, 2.5), ggMat);
      leg.position.set(sx, -2, 0);
      leg.castShadow = true;
      tower.add(leg);
    }
    for (const hy of [17, 29]) {
      const cross = new THREE.Mesh(new THREE.BoxGeometry(31.0, 2.5, 2.2), ggMat);
      cross.position.set(0, hy, 0);
      tower.add(cross);
    }
    for (const sx of [-14.2, 14.2]) {
      for (const anchorZ of [-24, -14, 14, 24]) {
        const startPt = new THREE.Vector3(sx, 28.5, 0);
        const endPt = new THREE.Vector3(sx * 0.90, 0.4, anchorZ);
        const dir = new THREE.Vector3().subVectors(endPt, startPt);
        const cable = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, dir.length(), 6), cableMat);
        cable.position.copy(startPt).addScaledVector(dir, 0.5);
        cable.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().normalize());
        tower.add(cable);
        const block = new THREE.Mesh(new THREE.BoxGeometry(2.0, 2.0, 2.4), ggMat);
        block.position.copy(endPt);
        tower.add(block);
      }
    }
    placeOverRoad('outer_ring', bt, tower, 0, 1.0);
  }

  // Templo do Alinhamento: 2 Red-Rock Canyon Arches + 4 Strung Glowing Paper Lantern Garlands!
  for (const ct of [0.286, 0.348, 0.568]) {
    const arch = assets.cloneProp('canyon_arch');
    placeOverRoad('outer_ring', ct, arch, -2.6, 1.12);
  }

  const lanternMat = new THREE.MeshStandardMaterial({
    color: '#ffaa1c',
    emissive: '#ff7700',
    emissiveIntensity: 2.0,
    roughness: 0.25,
  });
  const capMat = new THREE.MeshStandardMaterial({ color: '#1e293b', roughness: 0.5 });
  const poleMat = new THREE.MeshStandardMaterial({ color: '#c83424', roughness: 0.45 });
  const ropeMat = new THREE.MeshStandardMaterial({ color: '#dc2626', roughness: 0.6 });
  for (const lt of [0.298, 0.314, 0.328, 0.339]) {
    const span = new THREE.Group();
    for (const sx of [-14.2, 14.2]) {
      const p = new THREE.Mesh(new THREE.CylinderGeometry(0.30, 0.38, 13.5, 8), poleMat);
      p.position.set(sx, 5.8, 0);
      span.add(p);
      const fin = new THREE.Mesh(
        new THREE.BoxGeometry(0.75, 0.75, 0.75),
        new THREE.MeshStandardMaterial({ color: '#fbbf24', roughness: 0.3 })
      );
      fin.position.set(sx, 12.6, 0);
      span.add(fin);
    }
    const ropePts: THREE.Vector3[] = [];
    for (let r = 0; r <= 18; r++) {
      const u = r / 18;
      ropePts.push(new THREE.Vector3(-14.2 + u * 28.4, 12.2 - Math.sin(u * Math.PI) * 2.1, 0));
    }
    const ropeCurve = new THREE.CatmullRomCurve3(ropePts);
    span.add(new THREE.Mesh(new THREE.TubeGeometry(ropeCurve, 20, 0.14, 6, false), ropeMat));

    for (let k = 0; k < 9; k++) {
      const anchor = ropeCurve.getPoint((k + 1) / 10);
      const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.9, 6), capMat);
      cord.position.set(anchor.x, anchor.y - 0.45, 0);
      span.add(cord);
      const ln = new THREE.Mesh(new THREE.SphereGeometry(0.72, 10, 8), lanternMat);
      ln.scale.set(0.85, 1.3, 0.85);
      ln.position.set(anchor.x, anchor.y - 1.55, 0);
      span.add(ln);
    }
    placeOverRoad('outer_ring', lt, span, 0, 1.0);
  }

  // Porto Orbital de Computação: 6 Illuminated Quantum Accelerator Ring Arches over the Viaduct!
  for (let k = 0; k < 6; k++) {
    const qt = 0.382 + k * 0.0145;
    const ring = assets.cloneProp('quantum_ring_gate');
    placeOverRoad('outer_ring', qt, ring, -0.2, 1.06);
  }

  // Metrópole Blackwell: Seamless 9-Segment Glass Data-Center Cyber-Tunnel + Overhead Fiber-Optic Bridges!
  for (let k = 0; k < 9; k++) {
    const tt = 0.838 + k * 0.0052;
    const rib = assets.cloneProp('glass_tunnel_arch');
    placeOverRoad('outer_ring', tt, rib, -0.25, 1.12);
  }

  const cableCyan = new THREE.MeshStandardMaterial({ color: '#00f5ff', emissive: '#00e5ff', emissiveIntensity: 2.3 });
  const cableLime = new THREE.MeshStandardMaterial({ color: '#76b900', emissive: '#76b900', emissiveIntensity: 2.1 });
  const stanchionMat = new THREE.MeshStandardMaterial({ color: '#1e293b', roughness: 0.35, metalness: 0.6 });
  for (let k = 0; k < 4; k++) {
    const st = 0.772 + k * 0.015;
    const bridge = new THREE.Group();
    for (const sx of [-14.6, 14.6]) {
      const p = new THREE.Mesh(new THREE.BoxGeometry(1.4, 20, 1.4), stanchionMat);
      p.position.set(sx, 7.2, 0);
      bridge.add(p);
    }
    const b1 = new THREE.Mesh(new THREE.BoxGeometry(30.6, 0.7, 0.75), k % 2 === 0 ? cableCyan : cableLime);
    b1.position.set(0, 14.2, 0);
    bridge.add(b1);
    const b2 = new THREE.Mesh(new THREE.BoxGeometry(30.6, 0.45, 0.45), k % 2 === 0 ? cableLime : cableCyan);
    b2.position.set(0, 15.8, 0);
    bridge.add(b2);
    placeOverRoad('outer_ring', st, bridge, 0, 1.0);
  }

  /* ==================== 13. BIOME LANDMARKS (ALL GROUNDED & STRICTLY ROAD-CLEARED!) ==================== */

  const plinthMat = new THREE.MeshStandardMaterial({ color: '#cbd5e1', roughness: 0.48, metalness: 0.22 });
  const spaceDeckMat = new THREE.MeshStandardMaterial({ color: '#1d2d52', roughness: 0.42, metalness: 0.45 });
  const spaceRimMat = new THREE.MeshStandardMaterial({ color: '#ff6a00', emissive: '#ff5500', emissiveIntensity: 1.5 });
  const sandstoneMat = new THREE.MeshStandardMaterial({ color: '#cf7438', roughness: 0.82 });
  const sandstoneTopMat = new THREE.MeshStandardMaterial({ color: '#ebb963', roughness: 0.80 });

  // Helper to place a major grounded landmark with optional foundation plinth (ZERO floating corners!)
  const placeLandmark = (
    propKey: PropKey,
    x: number,
    z: number,
    scale: number,
    rotY: number,
    radius: number,
    addPlinth?: { r: number; h: number; mat: THREE.Material }
  ): THREE.Group | null => {
    if (!canPlaceProp(x, z, radius, 4.5)) return null;
    const minY = footprintMinY(x, z, radius);
    const centerY = sampleTerrainExact(x, z);
    if (centerY < 0.1) return null;

    const obj = assets.cloneProp(propKey);
    obj.scale.setScalar(scale);

    if (addPlinth) {
      const topY = centerY + 0.5;
      const plinth = new THREE.Mesh(
        new THREE.CylinderGeometry(addPlinth.r, addPlinth.r * 1.12, addPlinth.h, 16),
        addPlinth.mat
      );
      plinth.position.set(x, topY - addPlinth.h * 0.5, z);
      plinth.receiveShadow = true;
      group.add(plinth);
      obj.position.set(x, topY - 0.15, z);
    } else {
      obj.position.set(x, minY - 0.35, z);
    }

    obj.rotation.y = rotY;
    group.add(obj);
    registerProp(x, z, radius);
    return obj;
  };

  // --- BIOME 1: PRAÇA DA SINGULARIDADE ([0, 0]) ---
  // Monumental central marble plaza disc inside R = 76m (safely inside roundabout inner curb R = 84m!)
  const plazaDisc = new THREE.Mesh(
    new THREE.CylinderGeometry(75, 78, 1.4, 48),
    new THREE.MeshStandardMaterial({ map: makeSingularityPlazaTexture(), roughness: 0.42, metalness: 0.12 })
  );
  plazaDisc.position.set(0, 1.48, 0);
  plazaDisc.receiveShadow = true;
  group.add(plazaDisc);

  // Iconic AGI Core Monument right at [0, 0]!
  const agiCore = cloneOptionalProp(assets, 'agi_core_monument', makeFallbackAgiCoreMonument);
  agiCore.position.set(0, 2.15, 0);
  agiCore.scale.setScalar(1.32);
  group.add(agiCore);
  registerProp(0, 0, 18);

  const coreLight = new THREE.PointLight('#38f8ff', 1400, 150, 1.35);
  coreLight.position.set(0, 26, 0);
  group.add(coreLight);

  // Register holographic orbital rings inside agi_core_monument for live rotation!
  let foundCoreRings = 0;
  agiCore.traverse((child) => {
    if (child.name.startsWith('Core_Ring_')) {
      const idx = foundCoreRings++;
      dynamicProps.push({
        obj: child,
        kind: 'core',
        speed: (idx % 2 === 0 ? 1 : -1) * (0.65 + idx * 0.25),
        baseY: child.position.y,
      });
    } else if (child.name === 'Core_Crystal') {
      dynamicProps.push({ obj: child, kind: 'spin', speed: 1.2, baseY: child.position.y });
    }
  });
  if (foundCoreRings === 0) {
    dynamicProps.push({ obj: agiCore, kind: 'core', speed: 0.28, baseY: 2.15 });
  }

  // 4 Sparkling Plaza Fountains symmetrically around the AGI Core Monument
  const basinMat = new THREE.MeshStandardMaterial({ color: '#e2e8f0', roughness: 0.3, metalness: 0.2 });
  const fountainWaterMat = new THREE.MeshStandardMaterial({
    color: '#38f8ff',
    emissive: '#0ea5e9',
    emissiveIntensity: 0.95,
    roughness: 0.15,
    transparent: true,
    opacity: 0.88,
  });
  for (const [fx, fz] of [
    [36, 36],
    [-36, 36],
    [36, -36],
    [-36, -36],
  ]) {
    const ftn = new THREE.Group();
    const rim = new THREE.Mesh(new THREE.TorusGeometry(6.2, 0.85, 10, 24), basinMat);
    rim.rotation.x = Math.PI / 2;
    rim.position.y = 0.7;
    ftn.add(rim);
    const pool = new THREE.Mesh(new THREE.CylinderGeometry(5.8, 5.8, 0.85, 24), fountainWaterMat);
    pool.position.y = 0.5;
    ftn.add(pool);
    const jet = new THREE.Mesh(new THREE.ConeGeometry(1.6, 5.8, 12), fountainWaterMat);
    jet.position.y = 3.5;
    ftn.add(jet);
    const crown = new THREE.Mesh(new THREE.SphereGeometry(1.15, 12, 10), fountainWaterMat);
    crown.position.y = 6.2;
    ftn.add(crown);
    ftn.position.set(fx, 2.12, fz);
    group.add(ftn);
    registerProp(fx, fz, 8.5);
  }

  // 4 Grand Prix Stadium Grandstands framing Praça da Singularidade (safely between radial roads!)
  const grandstandAngles = [-Math.PI * 0.5, -0.22, 0.72, 1.88, -2.85];
  for (const a of grandstandAngles) {
    const gx = Math.cos(a) * 144;
    const gz = Math.sin(a) * 144;
    placeLandmark('stadium_grandstand', gx, gz, 1.15, Math.atan2(-gx, -gz), 16, {
      r: 17,
      h: 3.0,
      mat: plinthMat,
    });
  }

  // Cruising AGI Blimp high above Praça da Singularidade!
  const blimp = new THREE.Group();
  const hull = new THREE.Mesh(
    new THREE.SphereGeometry(13, 20, 14),
    new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.25 })
  );
  hull.scale.set(1.0, 0.85, 2.5);
  blimp.add(hull);
  const stripe = new THREE.Mesh(
    new THREE.CylinderGeometry(11.1, 11.1, 5.8, 20),
    new THREE.MeshStandardMaterial({ color: '#0ea5e9', emissive: '#0284c7', emissiveIntensity: 0.5 })
  );
  stripe.rotation.x = Math.PI / 2;
  blimp.add(stripe);
  blimp.position.set(150, 96, -120);
  group.add(blimp);
  dynamicProps.push({ obj: blimp, kind: 'bob', speed: 0.55, baseY: 96 });

  // --- BIOME 2: BAÍA DO SILÍCIO SOLAR (NW [-340, -340]) ---
  // Iconic Beach Lighthouse on the sunny coastal headland
  placeLandmark('beach_lighthouse', -495, -430, 1.55, 0.55, 14, { r: 14, h: 4.5, mat: plinthMat });

  // Coastal GPU startup towers & breezy coastal wind turbines
  const sunwayTowers: [number, number, number][] = [
    [-260, -295, 1.35],
    [-395, -245, 1.25],
    [-215, -395, 1.22],
    [-465, -345, 1.3],
  ];
  for (const [tx, tz, sc] of sunwayTowers) {
    placeLandmark('gpu_tower', tx, tz, sc, tx * 0.02, 13, { r: 12, h: 3.5, mat: plinthMat });
  }

  const sunwayTurbines: [number, number][] = [
    [-305, -520],
    [-195, -565],
    [-535, -315],
    [-520, -205],
  ];
  for (const [wx, wz] of sunwayTurbines) {
    const turb = placeLandmark('wind_turbine', wx, wz, 1.28, 0.8, 9);
    if (turb) {
      const hub = turb.getObjectByName('Rotor_Hub');
      if (hub) dynamicProps.push({ obj: hub, kind: 'turbine', speed: 1.55, baseY: hub.position.y });
    }
  }

  // Colorful Mario Kart beach umbrellas along Sunway's golden sand beach
  const umbColors = ['#ff3b30', '#ffd43b', '#00c7be', '#ff2d95'];
  const poleWhiteMat = new THREE.MeshStandardMaterial({ color: '#f8fafc', roughness: 0.35 });
  const umbSpecs: [number, number][] = [
    [-315, -490], [-285, -518], [-255, -536], [-345, -475], [-380, -455],
    [-415, -478], [-445, -452], [-468, -412], [-508, -365], [-525, -335],
    [-230, -435], [-198, -458], [-172, -495], [-268, -412],
  ];
  umbSpecs.forEach(([ux, uz], idx) => {
    if (!canPlaceProp(ux, uz, 4.2, 4.0)) return;
    const uy = sampleTerrainExact(ux, uz);
    if (uy < 0.25) return;
    const umb = new THREE.Group();
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 4.4, 8), poleWhiteMat);
    pole.position.y = 2.1;
    umb.add(pole);
    const canopy = new THREE.Mesh(
      new THREE.ConeGeometry(2.9, 1.35, 8),
      new THREE.MeshStandardMaterial({ color: umbColors[idx % 4], roughness: 0.4 })
    );
    canopy.position.y = 4.35;
    umb.add(canopy);
    umb.position.set(ux, uy - 0.2, uz);
    group.add(umb);
    registerProp(ux, uz, 4.5);
  });

  // --- BIOME 3: TEMPLO DO ALINHAMENTO (NE [340, -340]) ---
  const pagodaSpecs: [number, number, number, number][] = [
    [295, -468, 1.55, 0.4],
    [435, -372, 1.45, -0.7],
    [265, -295, 1.32, 0.9],
    [495, -185, 1.35, -1.2],
  ];
  for (const [px, pz, sc, rot] of pagodaSpecs) {
    placeLandmark('pagoda_temple', px, pz, sc, rot, 15, { r: 15, h: 6.5, mat: sandstoneMat });
  }

  // --- BIOME 4: PORTO ORBITAL DE COMPUTAÇÃO (East [460, 120]) ---
  // Colossal AGI Launch Rocket on a glowing hexagonal Orbital Launch Pad Deck!
  const rocketX = 392;
  const rocketZ = 152;
  if (canPlaceProp(rocketX, rocketZ, 24, 5.0)) {
    const ry = sampleTerrainExact(rocketX, rocketZ);
    const padBase = new THREE.Mesh(new THREE.CylinderGeometry(28, 32, 5.5, 12), spaceDeckMat);
    padBase.position.set(rocketX, ry - 0.8, rocketZ);
    padBase.receiveShadow = true;
    group.add(padBase);

    const padRim = new THREE.Mesh(new THREE.TorusGeometry(27.6, 0.85, 8, 28), spaceRimMat);
    padRim.rotation.x = Math.PI / 2;
    padRim.position.set(rocketX, ry + 2.0, rocketZ);
    group.add(padRim);

    const rocket = assets.cloneProp('agi_rocket');
    rocket.position.set(rocketX, ry + 1.8, rocketZ);
    rocket.scale.setScalar(2.85);
    group.add(rocket);
    registerProp(rocketX, rocketZ, 26);

    const plasma = new THREE.Mesh(
      new THREE.CylinderGeometry(8.5, 13.0, 6.5, 16),
      new THREE.MeshStandardMaterial({
        color: '#ff9500',
        emissive: '#ff6a00',
        emissiveIntensity: 2.6,
        transparent: true,
        opacity: 0.85,
      })
    );
    plasma.position.set(rocketX, ry + 4.5, rocketZ);
    group.add(plasma);
    dynamicProps.push({ obj: plasma, kind: 'bob', speed: 4.5, baseY: ry + 4.5 });

    const rLight = new THREE.PointLight('#ff9a3c', 1800, 175, 1.35);
    rLight.position.set(rocketX, ry + 56, rocketZ);
    group.add(rLight);
  }

  // Towering AGI Guardian Mech standing proudly beside the Spaceport Launchpad Viaduct!
  const mechX = 562;
  const mechZ = 165;
  const mech = placeLandmark('spaceport_mech', mechX, mechZ, 1.85, -Math.PI * 0.65, 22, {
    r: 22,
    h: 5.5,
    mat: spaceDeckMat,
  });
  if (mech) {
    dynamicProps.push({ obj: mech, kind: 'bob', speed: 1.5, baseY: mech.position.y });
    const mLight = new THREE.PointLight('#38bdf8', 1500, 150, 1.35);
    mLight.position.set(mechX, mech.position.y + 42, mechZ);
    group.add(mLight);
  }

  // Orbital Mission Control Towers
  const spaceTowers: [number, number, PropKey, number][] = [
    [435, 12, 'server_monolith', 1.45],
    [412, -55, 'gpu_tower', 1.38],
    [555, 255, 'server_monolith', 1.42],
    [395, 245, 'gpu_tower', 1.35],
    [592, 62, 'server_monolith', 1.5],
  ];
  for (const [sx, sz, kind, sc] of spaceTowers) {
    placeLandmark(kind, sx, sz, sc, sx * 0.015, 14, { r: 14, h: 4.0, mat: spaceDeckMat });
  }

  // --- BIOME 5: DESERTO DOS TOKENS (SE [170, 440]) ---
  // Sculpted stratified golden sandstone desert mesas cleanly off-road!
  const mesaSpecs: [number, number, number, number][] = [
    [295, 315, 36, 26],
    [25, 335, 32, 22],
    [352, 520, 34, 24],
    [102, 575, 30, 21],
  ];
  for (const [mx, mz, mr, mh] of mesaSpecs) {
    if (!canPlaceProp(mx, mz, mr * 0.85, 6.0)) continue;
    const my = footprintMinY(mx, mz, mr * 0.7);
    const mesa = new THREE.Group();
    const lower = new THREE.Mesh(new THREE.CylinderGeometry(mr * 0.72, mr, mh * 0.65, 9), sandstoneMat);
    lower.position.y = mh * 0.32 - 2.0;
    lower.castShadow = true;
    lower.receiveShadow = true;
    mesa.add(lower);
    const upper = new THREE.Mesh(new THREE.CylinderGeometry(mr * 0.62, mr * 0.72, mh * 0.42, 9), sandstoneTopMat);
    upper.position.y = mh * 0.78 - 2.0;
    upper.castShadow = true;
    mesa.add(upper);
    mesa.position.set(mx, my, mz);
    group.add(mesa);
    registerProp(mx, mz, mr * 0.9);
  }

  // 6 Floating Crystal Data Islands hovering dramatically overhead across Deserto dos Tokens!
  const crystalIslands: [number, number, number, number][] = [
    [250, 385, 36, 1.65],
    [130, 390, 42, 1.85],
    [325, 420, 34, 1.55],
    [15, 445, 40, 1.75],
    [215, 535, 38, 1.6],
    [410, 315, 35, 1.5],
  ];
  for (const [ix, iz, alt, sc] of crystalIslands) {
    const gy = sampleTerrainExact(ix, iz);
    const isl = assets.cloneProp('floating_crystal_island');
    isl.scale.setScalar(sc);
    isl.position.set(ix, gy + alt, iz);
    group.add(isl);
    dynamicProps.push({ obj: isl, kind: 'bob', speed: 0.95 + (ix % 5) * 0.1, baseY: gy + alt });
  }

  // 7 Giant Spinning Wind Turbines across the Tokens Desert ridges!
  const desertTurbines: [number, number][] = [
    [325, 375],
    [248, 412],
    [142, 342],
    [68, 455],
    [-45, 445],
    [262, 515],
    [395, 442],
  ];
  for (const [wx, wz] of desertTurbines) {
    const turb = placeLandmark('wind_turbine', wx, wz, 1.38, -0.6, 10);
    if (turb) {
      const hub = turb.getObjectByName('Rotor_Hub');
      if (hub) dynamicProps.push({ obj: hub, kind: 'turbine', speed: 1.65, baseY: hub.position.y });
    }
  }

  // --- BIOME 6: METRÓPOLE BLACKWELL (SW [-360, 260]) ---
  // Towering cyber-metropolis skyline of GPU Towers & Blackwell Server Monoliths!
  const blackwellSkyline: [number, number, PropKey, number][] = [
    [-292, 338, 'server_monolith', 1.65],
    [-345, 372, 'gpu_tower', 1.55],
    [-432, 325, 'server_monolith', 1.75],
    [-465, 245, 'gpu_tower', 1.6],
    [-298, 185, 'gpu_tower', 1.5],
    [-385, 165, 'server_monolith', 1.65],
    [-435, 78, 'server_monolith', 1.55],
    [-565, 112, 'gpu_tower', 1.75],
    [-575, 18, 'server_monolith', 1.85],
    [-562, -72, 'gpu_tower', 1.65],
    [-442, -55, 'server_monolith', 1.5],
    [-325, 85, 'gpu_tower', 1.45],
    [-212, 335, 'server_monolith', 1.55],
    [-195, 455, 'gpu_tower', 1.48],
    [-428, 178, 'gpu_tower', 1.45],
    [-525, 225, 'server_monolith', 1.6],
  ];
  for (const [bx, bz, kind, sc] of blackwellSkyline) {
    placeLandmark(kind, bx, bz, sc, bx * 0.02 + bz * 0.01, 14, { r: 14, h: 4.0, mat: spaceDeckMat });
  }

  /* ==================== 14. LUSH BIOME NATURE SCATTER (100% ROAD-CLEARED & GROUNDED!) ==================== */

  // Stylized cartoon cacti builder for Deserto dos Tokens
  const cactusMat = new THREE.MeshStandardMaterial({ color: '#39a845', roughness: 0.72 });
  const makeCactus = (sc: number): THREE.Group => {
    const g = new THREE.Group();
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.65, 4.6, 8), cactusMat);
    trunk.position.y = 2.3;
    g.add(trunk);
    const armL = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.42, 2.0, 7), cactusMat);
    armL.position.set(-0.95, 2.8, 0);
    g.add(armL);
    const armR = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.42, 1.7, 7), cactusMat);
    armR.position.set(0.95, 2.2, 0);
    g.add(armR);
    g.scale.setScalar(sc);
    return g;
  };

  // Deterministic blue-noise-like scatter across the entire island (~180 nature props!)
  for (let i = 0; i < 420; i++) {
    const ang = hash2(i, 31.7) * Math.PI * 2;
    const rad = 115 + Math.sqrt(hash2(i, 67.3)) * 525;
    const x = Math.cos(ang) * rad;
    const z = Math.sin(ang) * rad;
    const biome = getBiomeSpecAt(x, z).id;

    // Keep Spaceport launch tarmac & Blackwell metro center clean for skyscrapers
    if (biome === 'spaceport' && i % 4 !== 0) continue;
    if (biome === 'blackwell' && i % 3 !== 0) continue;

    const propRadius = biome === 'tokens' && i % 3 === 0 ? 7.0 : 5.2;
    if (!canPlaceProp(x, z, propRadius, 5.2)) continue;

    const y = sampleTerrainExact(x, z);
    if (y < 0.45) continue; // Strictly on land (NEVER in ocean!)

    let prop: THREE.Object3D;
    if (biome === 'sunway') {
      prop = assets.cloneProp(i % 6 === 0 ? 'boulder_cluster' : 'palm_tree');
      prop.scale.setScalar(1.0 + hash2(i, 9.2) * 0.45);
    } else if (biome === 'alignment') {
      prop = assets.cloneProp(i % 4 === 0 ? 'boulder_cluster' : 'autumn_tree');
      prop.scale.setScalar(1.0 + hash2(i, 12.5) * 0.5);
    } else if (biome === 'tokens') {
      if (i % 3 === 0) {
        prop = assets.cloneProp('boulder_cluster');
        prop.scale.setScalar(0.95 + hash2(i, 15.1) * 0.55);
      } else if (i % 3 === 1) {
        prop = makeCactus(0.95 + hash2(i, 19.3) * 0.55);
      } else {
        prop = assets.cloneProp('palm_tree');
        prop.scale.setScalar(0.9 + hash2(i, 21.4) * 0.35);
      }
    } else if (biome === 'singularity') {
      prop = assets.cloneProp(i % 2 === 0 ? 'palm_tree' : 'autumn_tree');
      prop.scale.setScalar(0.95 + hash2(i, 5.1) * 0.35);
    } else {
      // Spaceport / Blackwell perimeter boulders & sleek trees
      prop = assets.cloneProp(i % 2 === 0 ? 'boulder_cluster' : 'palm_tree');
      prop.scale.setScalar(0.9 + hash2(i, 17.8) * 0.35);
    }

    const groundedY = footprintMinY(x, z, propRadius * 0.6) - 0.32;
    prop.position.set(x, groundedY, z);
    prop.rotation.y = hash2(i, 44.1) * Math.PI * 2;
    group.add(prop);
    registerProp(x, z, propRadius);
  }

  // Distant scenic horizon sea stacks & island silhouettes framing the ocean far outside R = 760m!
  const horizonPeaks: [number, number, number, number][] = [
    [-920, -680, 120, 88],
    [880, -760, 130, 96],
    [980, 320, 115, 82],
    [620, 920, 125, 90],
    [-480, 940, 110, 76],
    [-960, 260, 118, 84],
  ];
  const horizonGreenMat = new THREE.MeshStandardMaterial({ color: '#4da852', roughness: 0.88 });
  for (const [hx, hz, hr, hh] of horizonPeaks) {
    const pk = new THREE.Mesh(new THREE.CylinderGeometry(hr * 0.58, hr, hh + 20, 10), sandstoneMat);
    pk.position.set(hx, hh * 0.5 - 12, hz);
    group.add(pk);
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(hr * 0.6, hr * 0.6, 5.0, 10), horizonGreenMat);
    cap.position.set(hx, hh - 3.0, hz);
    group.add(cap);
  }

  // 15. Road Spawn Points for the 9 Roaming AI Rivals (well distributed across all interconnected roads!)
  const spawnSpecs: [string, number][] = [
    ['outer_ring', 0.05],
    ['outer_ring', 0.19],
    ['outer_ring', 0.33],
    ['outer_ring', 0.47],
    ['outer_ring', 0.63],
    ['outer_ring', 0.80],
    ['outer_ring', 0.93],
    ['roundabout_hub', 0.16],
    ['radial_sunway', 0.50],
    ['radial_alignment', 0.50],
    ['radial_spaceport', 0.50],
    ['radial_tokens', 0.50],
    ['radial_blackwell', 0.50],
    ['outer_ring', 0.12],
    ['outer_ring', 0.40],
    ['outer_ring', 0.72],
    ['roundabout_hub', 0.42],
    ['roundabout_hub', 0.90],
  ];

  const roadIdToIdx = new Map<string, number>();
  WORLD_ROADS.forEach((r, idx) => roadIdToIdx.set(r.id, idx));

  const getRoadSpawnPoints = (): { pos: THREE.Vector3; heading: number; roadIdx: number; t: number }[] =>
    spawnSpecs.map(([roadId, t]) => {
      const f = sampleRoadFrame(roadId, t);
      return {
        pos: f.point.clone(),
        heading: f.heading,
        roadIdx: roadIdToIdx.get(roadId) ?? 1,
        t,
      };
    });

  return {
    group,
    skyDome,
    skyUniforms,
    roadPolylines,
    boostPads,
    jumpRamps,
    shardMeshes,
    gateMeshes,
    dynamicProps,
    sampleGround,
    getBiomeAt: getBiomeSpecAt,
    getRoadSpawnPoints,
  };
}
