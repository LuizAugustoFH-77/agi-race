import * as THREE from 'three';
import { TrackSpline } from './trackData';
import { AssetLoader } from '../game/AssetLoader';

export interface WorldItemBox {
  id: number;
  mesh: THREE.Group;
  position: THREE.Vector3;
  active: boolean;
  respawnTimer: number;
}

export interface WorldTokenCoin {
  id: number;
  mesh: THREE.Group;
  position: THREE.Vector3;
  active: boolean;
  respawnTimer: number;
}

export interface BoostZone {
  t: number;
  offset: number;
  halfWidth: number;
  halfLength: number;
  position: THREE.Vector3;
}

export interface RampZone {
  t: number;
  offset: number;
  halfWidth: number;
  power: number;
  position: THREE.Vector3;
}

export interface BuiltTrack {
  group: THREE.Group;
  spline: TrackSpline;
  itemBoxes: WorldItemBox[];
  coins: WorldTokenCoin[];
  boostZones: BoostZone[];
  rampZones: RampZone[];
  animatedMats: THREE.Texture[];
  animatedProps: { obj: THREE.Object3D; update: (t: number) => void }[];
  trafficLights: THREE.MeshStandardMaterial[];
}

function makeTrackBasis(f: { right: THREE.Vector3; up: THREE.Vector3; tangent: THREE.Vector3 }): THREE.Matrix4 {
  return new THREE.Matrix4().makeBasis(f.right, f.up, f.tangent.clone().negate());
}

function makeAsphaltTexture(asphaltHex: string, laneHex: string, curbA: string, curbB: string): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d')!;

  ctx.fillStyle = asphaltHex;
  ctx.fillRect(0, 0, 512, 512);

  for (let i = 0; i < 4200; i++) {
    const x = Math.random() * 512;
    const y = Math.random() * 512;
    ctx.fillStyle = Math.random() > 0.5 ? 'rgba(255,255,255,0.055)' : 'rgba(0,0,0,0.09)';
    ctx.fillRect(x, y, 2 + Math.random() * 3, 2 + Math.random() * 6);
  }

  ctx.fillStyle = 'rgba(0,0,0,0.10)';
  ctx.fillRect(108, 0, 74, 512);
  ctx.fillRect(330, 0, 74, 512);

  // Exact tileable curbs (512 / 64 = 8 alternating stripes -> 100% seamless!)
  const curbW = 44;
  const stripeH = 64;
  for (let y = 0; y < 512; y += stripeH) {
    const isA = (y / stripeH) % 2 === 0;
    ctx.fillStyle = isA ? curbA : curbB;
    ctx.fillRect(0, y, curbW, stripeH);
    ctx.fillRect(512 - curbW, y, curbW, stripeH);
  }

  ctx.fillStyle = 'rgba(255,255,255,0.9)';
  ctx.fillRect(curbW + 4, 0, 7, 512);
  ctx.fillRect(512 - curbW - 11, 0, 7, 512);

  // Exact tileable center dashes (512 / 64 = 8 dashes -> ZERO double-dash seam glitches!)
  ctx.fillStyle = laneHex;
  for (let y = 14; y < 512; y += 64) {
    ctx.fillRect(249, y, 14, 34);
  }

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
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

function makeBannerTexture(title: string, sub: string, bg1: string, bg2: string): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 256;
  const ctx = c.getContext('2d')!;

  const grad = ctx.createLinearGradient(0, 0, 1024, 0);
  grad.addColorStop(0, bg1);
  grad.addColorStop(0.5, bg2);
  grad.addColorStop(1, bg1);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1024, 256);

  ctx.fillStyle = 'rgba(255,255,255,0.14)';
  for (let x = -128; x < 1150; x += 64) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x + 28, 0);
    ctx.lineTo(x - 16, 256);
    ctx.lineTo(x - 44, 256);
    ctx.closePath();
    ctx.fill();
  }

  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 10;
  ctx.strokeRect(10, 10, 1004, 236);

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '900 98px "Fredoka", "Nunito", sans-serif';
  ctx.strokeStyle = '#0f172a';
  ctx.lineWidth = 14;
  ctx.strokeText(title, 512, 104);
  ctx.fillStyle = '#fff9d6';
  ctx.fillText(title, 512, 104);

  ctx.font = '800 38px "Nunito", sans-serif';
  ctx.fillStyle = '#ffffff';
  ctx.fillText(sub, 512, 192);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeCheckeredTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 128;
  const ctx = c.getContext('2d')!;
  const sq = 32;
  for (let y = 0; y < 128; y += sq) {
    for (let x = 0; x < 512; x += sq) {
      ctx.fillStyle = (x / sq + y / sq) % 2 === 0 ? '#ffffff' : '#0f172a';
      ctx.fillRect(x, y, sq, sq);
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function buildRibbonGeometry(
  spline: TrackSpline,
  halfWidthLeft: number,
  halfWidthRight: number,
  yOffset: number,
  uvRepeatT: number,
  thickness = 0,
  colorAtT?: (t: number) => THREE.Color
): THREE.BufferGeometry {
  const N = spline.sampleCount;
  const positions: number[] = [];
  const uvs: number[] = [];
  const colors: number[] = [];
  const indices: number[] = [];

  for (let i = 0; i <= N; i++) {
    const s = spline.samples[i % N];
    const left = s.point.clone().addScaledVector(s.right, -halfWidthLeft).addScaledVector(s.up, yOffset);
    const right = s.point.clone().addScaledVector(s.right, halfWidthRight).addScaledVector(s.up, yOffset);
    positions.push(left.x, left.y, left.z, right.x, right.y, right.z);

    const v = (i / N) * uvRepeatT;
    uvs.push(0, v, 1, v);

    if (colorAtT) {
      const col = colorAtT(s.t);
      colors.push(col.r, col.g, col.b, col.r, col.g, col.b);
    }
  }

  for (let i = 0; i < N; i++) {
    const a = i * 2;
    const b = a + 1;
    const c = a + 2;
    const d = a + 3;
    indices.push(a, b, c, b, d, c);
  }

  if (thickness > 0) {
    const baseOff = (N + 1) * 2;
    for (let i = 0; i <= N; i++) {
      const s = spline.samples[i % N];
      const leftB = s.point.clone().addScaledVector(s.right, -halfWidthLeft).addScaledVector(s.up, yOffset - thickness);
      const rightB = s.point.clone().addScaledVector(s.right, halfWidthRight).addScaledVector(s.up, yOffset - thickness);
      positions.push(leftB.x, leftB.y, leftB.z, rightB.x, rightB.y, rightB.z);
      const v = (i / N) * uvRepeatT;
      uvs.push(0, v, 1, v);
      if (colorAtT) {
        const col = colorAtT(s.t).clone().multiplyScalar(0.65);
        colors.push(col.r, col.g, col.b, col.r, col.g, col.b);
      }
    }
    for (let i = 0; i < N; i++) {
      const t0 = i * 2;
      const t1 = (i + 1) * 2;
      const b0 = baseOff + i * 2;
      const b1 = baseOff + (i + 1) * 2;
      indices.push(t0, t1, b0, t1, b1, b0);

      const rt0 = i * 2 + 1;
      const rt1 = (i + 1) * 2 + 1;
      const rb0 = baseOff + i * 2 + 1;
      const rb1 = baseOff + (i + 1) * 2 + 1;
      indices.push(rt0, rb0, rt1, rt1, rb0, rb1);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  if (colorAtT) geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

function buildSkyDome(spec: TrackSpline['spec']): THREE.Mesh {
  const skyGeo = new THREE.SphereGeometry(1400, 40, 28);
  const skyMat = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    uniforms: {
      topColor: { value: new THREE.Color(spec.sky.top) },
      midColor: { value: new THREE.Color(spec.sky.mid) },
      horizonColor: { value: new THREE.Color(spec.sky.horizon) },
      sunDir: { value: new THREE.Vector3(...spec.sky.sunPos).normalize() },
      sunColor: { value: new THREE.Color(spec.sky.sunColor) },
      isNight: { value: spec.id === 'spaceport' ? 1.0 : 0.0 },
    },
    vertexShader: `
      varying vec3 vWorldPos;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: `
      uniform vec3 topColor;
      uniform vec3 midColor;
      uniform vec3 horizonColor;
      uniform vec3 sunDir;
      uniform vec3 sunColor;
      uniform float isNight;
      varying vec3 vWorldPos;
      float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123); }
      void main() {
        vec3 dir = normalize(vWorldPos);
        float h = clamp(dir.y, 0.0, 1.0);
        // Smooth atmospheric horizon blend so ocean-to-sky transition feels lush & painted!
        vec3 col = mix(horizonColor, midColor, smoothstep(0.0, 0.34, h));
        col = mix(col, topColor, smoothstep(0.28, 0.86, h));
        float sunAmt = max(dot(dir, sunDir), 0.0);
        col += sunColor * pow(sunAmt, 18.0) * 0.45;
        col += vec3(1.0, 0.98, 0.88) * pow(sunAmt, 260.0) * 1.1;
        if (isNight > 0.5 && h > 0.25) {
          vec2 uv = dir.xz / max(0.25, dir.y) * 90.0;
          vec2 cell = floor(uv);
          vec2 f = fract(uv) - 0.5;
          float rnd = hash(cell);
          float dotStar = smoothstep(0.18, 0.02, length(f)) * step(0.985, rnd) * smoothstep(0.25, 0.58, h);
          col += vec3(0.90, 0.95, 1.0) * dotStar * 1.1;
        }
        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });
  return new THREE.Mesh(skyGeo, skyMat);
}

/** High-altitude horizon clouds kept cleanly ABOVE aerial cameras so they NEVER obstruct views! */
function buildStylizedClouds(isSunset: boolean): THREE.Group {
  const g = new THREE.Group();
  const cloudMat = new THREE.MeshStandardMaterial({
    color: isSunset ? '#ffd6c4' : '#ffffff',
    emissive: isSunset ? '#ff6d50' : '#dcf2ff',
    emissiveIntensity: isSunset ? 0.32 : 0.20,
    roughness: 0.9,
  });

  const sphereGeo = new THREE.SphereGeometry(1, 14, 10);
  for (let i = 0; i < 36; i++) {
    const cluster = new THREE.Group();
    const angle = (i / 36) * Math.PI * 2 + (i % 3) * 0.14;
    const dist = 540 + (i % 5) * 95;
    const height = 155 + (i % 4) * 32;
    cluster.position.set(Math.cos(angle) * dist + 40, height, Math.sin(angle) * dist + 60);

    const puffs = 5;
    for (let p = 0; p < puffs; p++) {
      const m = new THREE.Mesh(sphereGeo, cloudMat);
      const r = 18 + (p === 2 ? 12 : ((i * 7 + p * 5) % 10));
      m.scale.set(r * 1.5, r * 0.62, r * 1.1);
      m.position.set((p - 2) * 19, p === 2 ? 7 : (p % 2) * 3, (p % 2 === 0 ? 4 : -4));
      cluster.add(m);
    }
    g.add(cluster);
  }
  return g;
}

/** Collision-free placement tracker so props NEVER overlap the track, guardrails, or each other! */
class PlacementRegistry {
  private occupied: { x: number; z: number; r: number }[] = [];

  public canPlace(spline: TrackSpline, pos: THREE.Vector3, trackClearance: number, propRadius: number): boolean {
    if (spline.projectPosition(pos).distSq < trackClearance * trackClearance) return false;
    for (const o of this.occupied) {
      const dx = pos.x - o.x;
      const dz = pos.z - o.z;
      const minD = propRadius + o.r;
      if (dx * dx + dz * dz < minD * minD) return false;
    }
    return true;
  }

  public register(pos: THREE.Vector3, propRadius: number): void {
    this.occupied.push({ x: pos.x, z: pos.z, r: propRadius });
  }
}

export function buildTrackWorld(spline: TrackSpline, assets: AssetLoader): BuiltTrack {
  const spec = spline.spec;
  const group = new THREE.Group();
  const itemBoxes: WorldItemBox[] = [];
  const coins: WorldTokenCoin[] = [];
  const boostZones: BoostZone[] = [];
  const rampZones: RampZone[] = [];
  const animatedMats: THREE.Texture[] = [];
  const animatedProps: { obj: THREE.Object3D; update: (t: number) => void }[] = [];
  const trafficLights: THREE.MeshStandardMaterial[] = [];

  // 1. Sky Dome + High Horizon Painterly Clouds
  group.add(buildSkyDome(spec));
  const clouds = buildStylizedClouds(spec.id === 'spaceport');
  group.add(clouds);
  animatedProps.push({ obj: clouds, update: (t) => { clouds.rotation.y = t * 0.0025; } });

  // 2. Expansive Shimmering Ocean Plane
  const waterGeo = new THREE.PlaneGeometry(3200, 3200);
  const waterMat = new THREE.MeshStandardMaterial({
    color: spec.palette.water,
    roughness: 0.22,
    metalness: 0.22,
    emissive: spec.id === 'spaceport' ? '#092a52' : '#0b6885',
    emissiveIntensity: spec.id === 'spaceport' ? 0.36 : 0.28,
  });
  const water = new THREE.Mesh(waterGeo, waterMat);
  water.rotation.x = -Math.PI / 2;
  water.position.y = -3.2;
  water.receiveShadow = true;
  group.add(water);

  // 3. Smooth Asphalt Road + Smoothly Blended Biome Shoulder Ribbon!
  const halfRoad = spec.roadWidth * 0.5;
  const fullShoulder = halfRoad + spec.shoulderWidth;

  const roadTex = makeAsphaltTexture(
    spec.palette.asphalt,
    spec.palette.laneLine,
    spec.palette.curbA,
    spec.palette.curbB
  );
  const roadMat = new THREE.MeshStandardMaterial({
    map: roadTex,
    roughness: 0.62,
    metalness: 0.08,
    side: THREE.DoubleSide,
  });
  const roadGeo = buildRibbonGeometry(spline, halfRoad, halfRoad, 0.06, Math.round(spline.totalLength / 15), 2.0);
  const roadMesh = new THREE.Mesh(roadGeo, roadMat);
  roadMesh.receiveShadow = true;
  group.add(roadMesh);

  // Smooth linear-blended shoulder palette across biomes (no harsh snap borders!)
  const blendZones = (t: number, stops: [number, string][]): THREE.Color => {
    for (let i = 0; i < stops.length - 1; i++) {
      const [t0, c0] = stops[i];
      const [t1, c1] = stops[i + 1];
      if (t >= t0 && t <= t1) {
        const u = (t - t0) / Math.max(0.0001, t1 - t0);
        return new THREE.Color(c0).lerp(new THREE.Color(c1), u);
      }
    }
    return new THREE.Color(stops[0][1]);
  };

  const sunwayStops: [number, string][] = [
    [0.0, '#62b648'], [0.12, '#62b648'], [0.16, '#edd082'], [0.33, '#edd082'],
    [0.37, '#94a3b8'], [0.52, '#94a3b8'], [0.56, '#c86c3a'], [0.77, '#c86c3a'],
    [0.81, '#475569'], [0.91, '#475569'], [0.95, '#62b648'], [1.0, '#62b648'],
  ];
  const spaceStops: [number, string][] = [
    [0.0, '#223254'], [0.20, '#223254'], [0.36, '#2b3e6e'], [0.54, '#3b2466'],
    [0.78, '#173647'], [0.92, '#223254'], [1.0, '#223254'],
  ];

  const shoulderMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.82, side: THREE.DoubleSide });
  const shoulderGeo = buildRibbonGeometry(
    spline,
    fullShoulder,
    fullShoulder,
    -0.06,
    80,
    1.6,
    (t) => blendZones(t, spec.id === 'sunway' ? sunwayStops : spaceStops)
  );
  const shoulderMesh = new THREE.Mesh(shoulderGeo, shoulderMat);
  shoulderMesh.receiveShadow = true;
  group.add(shoulderMesh);

  // 4. Sturdy Guardrails (denser posts!) + Evenly Spaced Viaduct Pillars
  const postMat = new THREE.MeshStandardMaterial({ color: spec.palette.railPost, roughness: 0.35, metalness: 0.3 });
  const barMat = new THREE.MeshStandardMaterial({
    color: spec.palette.railBar,
    roughness: 0.28,
    metalness: 0.25,
    emissive: spec.id === 'spaceport' ? '#ff6200' : '#000000',
    emissiveIntensity: spec.id === 'spaceport' ? 0.65 : 0,
  });
  const pillarMat = new THREE.MeshStandardMaterial({
    color: spec.id === 'spaceport' ? '#1582a3' : '#cbd5e1',
    roughness: 0.42,
    metalness: 0.35,
  });

  const postGeo = new THREE.BoxGeometry(0.48, 1.6, 0.48);
  const railBeamGeo = new THREE.BoxGeometry(0.36, 0.46, 1.0);
  const pillarGeo = new THREE.CylinderGeometry(1.3, 1.55, 1, 10);

  const stepEvery = 4;
  for (let i = 0; i < spline.sampleCount; i += stepEvery) {
    const s = spline.samples[i];
    const sNext = spline.samples[(i + stepEvery) % spline.sampleCount];

    for (const side of [-1, 1]) {
      const p0 = s.point.clone().addScaledVector(s.right, side * (fullShoulder - 0.25));
      const p1 = sNext.point.clone().addScaledVector(sNext.right, side * (fullShoulder - 0.25));

      const post = new THREE.Mesh(postGeo, postMat);
      post.position.copy(p0).addScaledVector(s.up, 0.74);
      post.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), s.up);
      group.add(post);

      const mid = new THREE.Vector3().addVectors(p0, p1).multiplyScalar(0.5).addScaledVector(s.up, 0.98);
      const beam = new THREE.Mesh(railBeamGeo, barMat);
      beam.scale.z = p0.distanceTo(p1) * 1.04;
      beam.position.copy(mid);
      beam.lookAt(p1.clone().addScaledVector(sNext.up, 0.98));
      group.add(beam);
    }

    if (s.point.y > 4.2 && i % 12 === 0) {
      const h = s.point.y + 5.5;
      for (const side of [-1, 1]) {
        const pil = new THREE.Mesh(pillarGeo, pillarMat);
        const pos = s.point.clone().addScaledVector(s.right, side * (halfRoad * 0.76));
        pil.scale.y = h;
        pil.position.set(pos.x, pos.y - h * 0.5 - 0.8, pos.z);
        group.add(pil);
      }
    }
  }

  // 5. Grand Prix Start/Finish Mega-Gantry + Seamless Topper Collars + 3D Traffic Light Pods!
  const startFrame = spline.getFrameAt(0);
  const gantry = new THREE.Group();
  gantry.position.copy(startFrame.point);
  gantry.quaternion.setFromRotationMatrix(makeTrackBasis(startFrame));

  const checkerMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(spec.roadWidth - 1.0, 4.6),
    new THREE.MeshStandardMaterial({ map: makeCheckeredTexture(), roughness: 0.5 })
  );
  checkerMesh.rotation.x = -Math.PI / 2;
  checkerMesh.position.y = 0.14;
  gantry.add(checkerMesh);

  const towerMat = new THREE.MeshStandardMaterial({
    color: spec.id === 'sunway' ? '#ff462b' : '#0284c7',
    roughness: 0.28,
    metalness: 0.3,
  });
  const collarMat = new THREE.MeshStandardMaterial({ color: '#e2e8f0', roughness: 0.22, metalness: 0.75 });
  for (const sx of [-halfRoad - 2.6, halfRoad + 2.6]) {
    const col = new THREE.Mesh(new THREE.CylinderGeometry(1.25, 1.55, 14.5, 16), towerMat);
    col.position.set(sx, 7.2, 0);
    col.castShadow = true;
    gantry.add(col);
    // Crisp metallic collar eliminating any topper z-fighting!
    const collar = new THREE.Mesh(new THREE.CylinderGeometry(1.55, 1.45, 0.75, 16), collarMat);
    collar.position.set(sx, 14.55, 0);
    gantry.add(collar);
    const topper = new THREE.Mesh(
      new THREE.SphereGeometry(1.5, 16, 12),
      new THREE.MeshStandardMaterial({ color: '#fde047', emissive: '#f59e0b', emissiveIntensity: 1.5 })
    );
    topper.position.set(sx, 15.85, 0);
    gantry.add(topper);
  }

  const bannerTex = makeBannerTexture(
    'AGI RACE',
    spec.name.toUpperCase() + '  •  GRAND PRIX',
    spec.id === 'sunway' ? '#ff4d2e' : '#4f46e5',
    spec.id === 'sunway' ? '#f59e0b' : '#ec4899'
  );
  const bannerBoard = new THREE.Mesh(
    new THREE.BoxGeometry(spec.roadWidth + 6.4, 4.0, 1.25),
    new THREE.MeshStandardMaterial({ map: bannerTex, roughness: 0.22, emissive: '#ffffff', emissiveMap: bannerTex, emissiveIntensity: 0.4 })
  );
  bannerBoard.position.set(0, 12.2, 0);
  bannerBoard.castShadow = true;
  gantry.add(bannerBoard);

  // Sculpted 3D traffic light pod with bezels!
  const lightBox = new THREE.Mesh(
    new THREE.BoxGeometry(7.6, 2.4, 1.5),
    new THREE.MeshStandardMaterial({ color: '#1e293b', roughness: 0.35, metalness: 0.5 })
  );
  lightBox.position.set(0, 8.9, 0.3);
  gantry.add(lightBox);
  for (let i = 0; i < 3; i++) {
    const bezel = new THREE.Mesh(new THREE.TorusGeometry(0.82, 0.14, 10, 20), collarMat);
    bezel.position.set((i - 1) * 2.25, 8.9, 1.06);
    gantry.add(bezel);
    const lampMat = new THREE.MeshStandardMaterial({ color: '#334155', emissive: '#1e293b', emissiveIntensity: 0.4, roughness: 0.15 });
    const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.70, 14, 10), lampMat);
    lamp.position.set((i - 1) * 2.25, 8.9, 0.98);
    gantry.add(lamp);
    trafficLights.push(lampMat);
  }
  group.add(gantry);

  // 6. Flat Glowing Animated Boost Pads!
  const boostTex = makeBoostPadTexture();
  animatedMats.push(boostTex);
  const boostMat = new THREE.MeshStandardMaterial({
    map: boostTex,
    emissive: '#ffaa00',
    emissiveMap: boostTex,
    emissiveIntensity: 0.95,
    roughness: 0.25,
  });

  for (const bp of spec.boostPads) {
    const f = spline.getFrameAt(bp.t);
    const pad = new THREE.Mesh(new THREE.PlaneGeometry(5.8, bp.length), boostMat);
    const pos = f.point.clone().addScaledVector(f.right, bp.offset).addScaledVector(f.up, 0.16);
    pad.position.copy(pos);
    pad.quaternion.setFromRotationMatrix(makeTrackBasis(f));
    pad.rotateX(-Math.PI / 2);
    group.add(pad);
    boostZones.push({ t: bp.t, offset: bp.offset, halfWidth: 3.2, halfLength: bp.length * 0.55, position: pos });
  }

  // 7. Textured Glowing Chevron Jump Ramps!
  const rampMat = new THREE.MeshStandardMaterial({ color: '#ff8800', emissive: '#ff5500', emissiveIntensity: 0.35, roughness: 0.32 });
  const rampStripeMat = new THREE.MeshStandardMaterial({ color: '#00f5ff', emissive: '#00d9ff', emissiveIntensity: 1.5 });
  for (const jr of spec.jumpRamps) {
    const f = spline.getFrameAt(jr.t);
    const rampGroup = new THREE.Group();
    const pos = f.point.clone().addScaledVector(f.right, jr.offset).addScaledVector(f.up, 0.10);
    rampGroup.position.copy(pos);
    rampGroup.quaternion.setFromRotationMatrix(makeTrackBasis(f));

    const shape = new THREE.Shape();
    shape.moveTo(-4.5, 0);
    shape.lineTo(4.5, 0);
    shape.lineTo(-4.5, 2.3);
    shape.closePath();
    const wedgeGeo = new THREE.ExtrudeGeometry(shape, { depth: jr.width, bevelEnabled: false });
    wedgeGeo.translate(0, 0, -jr.width * 0.5);
    wedgeGeo.rotateY(-Math.PI / 2);
    const wedge = new THREE.Mesh(wedgeGeo, rampMat);
    wedge.castShadow = true;
    rampGroup.add(wedge);

    // Animated chevron strip inlaid directly on the sloped ramp surface!
    const slopeLen = Math.hypot(9.0, 2.3);
    const slopePad = new THREE.Mesh(new THREE.PlaneGeometry(jr.width * 0.72, slopeLen * 0.92), boostMat);
    slopePad.position.set(0, 1.24, 0);
    slopePad.rotation.x = -Math.PI / 2 + Math.atan2(2.3, 9.0);
    rampGroup.add(slopePad);

    for (const sx of [-jr.width * 0.48, jr.width * 0.48]) {
      const edge = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.44, 9.2), rampStripeMat);
      edge.position.set(sx, 1.18, 0);
      edge.rotation.x = Math.atan2(2.3, 9.0);
      rampGroup.add(edge);
    }
    group.add(rampGroup);
    rampZones.push({ t: jr.t, offset: jr.offset, halfWidth: jr.width * 0.55, power: jr.power, position: pos });
  }

  // 8. Blender Item Boxes (strictly inside asphalt lanes!) & Golden Token Coins!
  let boxId = 0;
  for (const row of spec.itemRows) {
    const f = spline.getFrameAt(row.t);
    for (let k = 0; k < row.count; k++) {
      const lat = (k / Math.max(1, row.count - 1) - 0.5) * (spec.roadWidth - 6.8);
      const pos = f.point.clone().addScaledVector(f.right, lat).addScaledVector(f.up, 1.55);
      const mesh = assets.cloneProp('item_box');
      mesh.position.copy(pos);
      group.add(mesh);
      itemBoxes.push({ id: boxId++, mesh, position: pos, active: true, respawnTimer: 0 });
    }
  }

  let coinId = 0;
  for (const arc of spec.coinArcs) {
    for (let k = 0; k < arc.count; k++) {
      const frac = arc.count > 1 ? k / (arc.count - 1) : 0;
      const t = arc.tStart + (arc.tEnd - arc.tStart) * frac;
      const f = spline.getFrameAt(t);
      const pos = f.point.clone().addScaledVector(f.right, arc.offset).addScaledVector(f.up, 1.05);
      const mesh = assets.cloneProp('token_coin');
      mesh.position.copy(pos);
      group.add(mesh);
      coins.push({ id: coinId++, mesh, position: pos, active: true, respawnTimer: 0 });
    }
  }

  // 9. Build Zero-Clipping Polished 5-Biome Scenery!
  if (spec.id === 'sunway') {
    buildSunway5Biomes(group, spline, assets, animatedProps);
  } else {
    buildSpaceport5Biomes(group, spline, assets, animatedProps);
  }

  return { group, spline, itemBoxes, coins, boostZones, rampZones, animatedMats, animatedProps, trafficLights };
}

function placeOnTrack(
  group: THREE.Group,
  spline: TrackSpline,
  obj: THREE.Object3D,
  t: number,
  latOffset = 0,
  yOffset = 0,
  faceAlongTrack = true,
  extraYaw = 0
): THREE.Vector3 {
  const f = spline.getFrameAt(t);
  const pos = f.point.clone().addScaledVector(f.right, latOffset).addScaledVector(f.up, yOffset);
  obj.position.copy(pos);
  if (faceAlongTrack) {
    obj.quaternion.setFromRotationMatrix(makeTrackBasis(f));
    if (extraYaw !== 0) obj.rotateY(extraYaw);
  } else {
    obj.rotation.y = extraYaw;
  }
  group.add(obj);
  return pos;
}

/** ==================== TRACK 1: SILICON SUNWAY GP (POLISHED 5 BIOMES!) ==================== */
function buildSunway5Biomes(
  group: THREE.Group,
  spline: TrackSpline,
  assets: AssetLoader,
  animatedProps: { obj: THREE.Object3D; update: (t: number) => void }[]
) {
  const reg = new PlacementRegistry();
  const grassMat = new THREE.MeshStandardMaterial({ color: '#60b848', roughness: 0.85 });
  const sandMat = new THREE.MeshStandardMaterial({ color: '#f4d689', roughness: 0.82 });
  const foamMat = new THREE.MeshStandardMaterial({ color: '#d8fbff', emissive: '#93e9ff', emissiveIntensity: 0.25, roughness: 0.4 });
  const redRockMat = new THREE.MeshStandardMaterial({ color: '#cc6a39', roughness: 0.82 });

  // Ground islands safely positioned BELOW every road sample (zero terrain ever clipping through asphalt!)
  const islands = [
    { x: -55, z: 55, r: 245, y: -1.6, mat: grassMat },
    { x: 245, z: -220, r: 198, y: -1.8, mat: sandMat },
    { x: 92, z: 452, r: 165, y: 2.2, mat: redRockMat },
    { x: -118, z: 422, r: 112, y: 0.2, mat: redRockMat },
  ];

  // 1) West Campus & Stadium Island + sandy beach collar (top y = -0.4, safely below road y >= 1.6!)
  const westIsland = new THREE.Mesh(new THREE.CylinderGeometry(240, 268, 2.4, 42), grassMat);
  westIsland.position.set(-55, -1.6, 55);
  westIsland.receiveShadow = true;
  group.add(westIsland);
  const westShore = new THREE.Mesh(new THREE.CylinderGeometry(265, 282, 1.2, 42), sandMat);
  westShore.position.set(-55, -2.3, 55);
  group.add(westShore);

  // 2) Golden-Bay Beach Sandy Peninsula + turquoise surf foam rim (top y = -0.7, safely below road y >= 1.5!)
  const beachIsland = new THREE.Mesh(new THREE.CylinderGeometry(195, 218, 2.2, 38), sandMat);
  beachIsland.position.set(245, -1.8, -220);
  beachIsland.receiveShadow = true;
  group.add(beachIsland);
  const beachFoam = new THREE.Mesh(new THREE.TorusGeometry(214, 2.8, 8, 48), foamMat);
  beachFoam.rotation.x = Math.PI / 2;
  beachFoam.position.set(245, -2.85, -220);
  group.add(beachFoam);

  // 3) Red-Rock Canyon & Autumn Shrine Plateaus (sculpted strictly beneath the high canyon ridge z >= 265, NEVER touching Tunnel Silicon!)
  const canyonPlateau = new THREE.Mesh(new THREE.CylinderGeometry(155, 185, 11.2, 32), redRockMat);
  canyonPlateau.position.set(92, 2.2, 452); // top y = 7.8 (well below canyon road y = 11.5..14.8, north edge z = 267!)
  canyonPlateau.receiveShadow = true;
  group.add(canyonPlateau);

  const canyonWestShelf = new THREE.Mesh(new THREE.CylinderGeometry(102, 122, 8.6, 28), redRockMat);
  canyonWestShelf.position.set(-118, 0.2, 422); // top y = 4.5 (well below road y = 8.5, north edge z = 300!)
  canyonWestShelf.receiveShadow = true;
  group.add(canyonWestShelf);

  // Low valley red-sand floor connecting canyon base cleanly below all roads (top y = -0.6!)
  const canyonBaseFloor = new THREE.Mesh(new THREE.CylinderGeometry(235, 260, 2.2, 32), redRockMat);
  canyonBaseFloor.position.set(40, -1.7, 365);
  canyonBaseFloor.receiveShadow = true;
  group.add(canyonBaseFloor);

  const isOnLand = (p: THREE.Vector3): boolean =>
    islands.some((isl) => (p.x - isl.x) ** 2 + (p.z - isl.z) ** 2 < (isl.r - 12) ** 2);

  // Distant scenic mountain ranges far back on the horizon (deeply seated into ocean!)
  const farPeaks: [number, number, number, number][] = [
    [-520, -320, 95, 68], [640, -420, 110, 74], [690, 240, 98, 66],
    [380, 720, 105, 76], [-290, 680, 96, 62], [-560, 220, 90, 58],
  ];
  for (const [mx, mz, mr, mh] of farPeaks) {
    const m = new THREE.Mesh(new THREE.CylinderGeometry(mr * 0.65, mr, mh + 16, 12), redRockMat);
    m.position.set(mx, mh * 0.5 - 10, mz);
    group.add(m);
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(mr * 0.67, mr * 0.67, 4.0, 12), grassMat);
    cap.position.set(mx, mh - 2.5, mz);
    group.add(cap);
  }

  // ZONE 1: Stadium Grandstands with clean setback (`lat = +-29m` -> generous clearance from fence!)
  for (const tSt of [0.005, 0.048, 0.96]) {
    for (const side of [-1, 1]) {
      const f = spline.getFrameAt(tSt);
      const pos = f.point.clone().addScaledVector(f.right, side * 29.5);
      if (!reg.canPlace(spline, pos, 22, 14)) continue;
      const stand = assets.cloneProp('stadium_grandstand');
      stand.scale.setScalar(1.08);
      placeOnTrack(group, spline, stand, tSt, side * 29.5, -0.5, true, side > 0 ? Math.PI / 2 : -Math.PI / 2);
      reg.register(pos, 15);
    }
  }

  // ZONE 2: Golden Beach Lighthouse, Wind Turbines & Beach Umbrellas (all registered so zero overlap!)
  const lhPos = spline.getWorldPoint(0.21, -33, -2.0);
  const lighthouse = assets.cloneProp('beach_lighthouse');
  lighthouse.scale.setScalar(1.38);
  lighthouse.position.copy(lhPos);
  lighthouse.rotation.y = 0.4;
  group.add(lighthouse);
  reg.register(lhPos, 15);

  for (const [wtT, wtLat] of [[0.255, 38], [0.295, -40], [0.335, 36]] as [number, number][]) {
    const pos = spline.getWorldPoint(wtT, wtLat, -1.5);
    if (!reg.canPlace(spline, pos, 24, 10)) continue;
    const turb = assets.cloneProp('wind_turbine');
    turb.scale.setScalar(1.25);
    turb.position.copy(pos);
    turb.rotation.y = wtT * 10;
    group.add(turb);
    reg.register(pos, 11);
    const hub = turb.getObjectByName('Rotor_Hub');
    if (hub) animatedProps.push({ obj: hub, update: (t) => { hub.rotation.y = t * 1.45 + wtT * 12; } });
  }

  const umbColors = ['#ff3b30', '#ffd43b', '#00c7be', '#ff2d95'];
  for (let u = 0; u < 10; u++) {
    const ut = 0.16 + u * 0.017;
    const side = u % 2 === 0 ? -1 : 1;
    const pos = spline.getWorldPoint(ut, side * 21.5, -0.6);
    if (!reg.canPlace(spline, pos, 18, 4)) continue;
    const umb = new THREE.Group();
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 4.2, 8), new THREE.MeshStandardMaterial({ color: '#f8fafc' }));
    pole.position.y = 2.1;
    umb.add(pole);
    const top = new THREE.Mesh(new THREE.ConeGeometry(2.8, 1.3, 8), new THREE.MeshStandardMaterial({ color: umbColors[u % 4], roughness: 0.4 }));
    top.position.y = 4.3;
    umb.add(top);
    umb.position.copy(pos);
    group.add(umb);
    reg.register(pos, 4.5);
  }

  // ZONE 3: Open-Gate Suspension Bridge Towers (cleanly OUTSIDE guardrails, anchored cables terminating ON deck anchor blocks!)
  const ggMat = new THREE.MeshStandardMaterial({ color: '#e63b22', roughness: 0.32, metalness: 0.25 });
  const cableMat = new THREE.MeshStandardMaterial({ color: '#ffe082', roughness: 0.3, metalness: 0.55 });
  for (const bt of [0.41, 0.50]) {
    const arch = new THREE.Group();
    // Tower legs cleanly outside bridge edge (sx = +-15.8m) descending all the way into ocean!
    for (const sx of [-15.8, 15.8]) {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(2.6, 82, 2.6), ggMat);
      leg.position.set(sx, -8, 0);
      leg.castShadow = true;
      arch.add(leg);
    }
    for (const hz of [18, 30]) {
      const cross = new THREE.Mesh(new THREE.BoxGeometry(34.2, 2.6, 2.2), ggMat);
      cross.position.set(0, hz, 0);
      arch.add(cross);
    }
    // Real anchored suspension cables from tower top (y=30, z=0) directly to red deck anchor blocks at (y=0.6, z=+-22)!
    for (const sx of [-15.8, 15.8]) {
      for (const anchorZ of [-22, -13, 13, 22]) {
        const startPt = new THREE.Vector3(sx, 29.5, 0);
        const endPt = new THREE.Vector3(sx * 0.94, 0.4, anchorZ);
        const dir = new THREE.Vector3().subVectors(endPt, startPt);
        const cable = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, dir.length(), 6), cableMat);
        cable.position.copy(startPt).addScaledVector(dir, 0.5);
        cable.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().normalize());
        arch.add(cable);

        // Sturdy red anchor block attached to bridge deck edge!
        const block = new THREE.Mesh(new THREE.BoxGeometry(2.0, 2.2, 2.4), ggMat);
        block.position.copy(endPt);
        arch.add(block);
      }
    }
    placeOnTrack(group, spline, arch, bt, 0, 0, true, 0);
  }

  // ZONE 4: Wide Sculpted Red-Rock Canyon Arches + Sunrise Pagoda Shrines + STRUNG Festoon Lanterns!
  for (const ct of [0.57, 0.73]) {
    const arch = assets.cloneProp('canyon_arch');
    arch.scale.setScalar(1.06);
    const pos = placeOnTrack(group, spline, arch, ct, 0, -2.5, true, 0);
    reg.register(pos, 14);
  }
  for (const [pt, lat, sc] of [[0.62, -31, 1.32], [0.665, 32, 1.18], [0.705, -32, 1.1]] as [number, number, number][]) {
    const pos = spline.getWorldPoint(pt, lat, -1.0);
    if (!reg.canPlace(spline, pos, 23, 12)) continue;
    const pagoda = assets.cloneProp('pagoda_temple');
    pagoda.scale.setScalar(sc);
    pagoda.position.copy(pos);
    pagoda.rotation.y = pt * 6;
    group.add(pagoda);
    reg.register(pos, 15);
  }
  // Safe zero-clipping Canyon Boulders!
  for (let k = 0; k < 14; k++) {
    const bt = 0.55 + k * 0.017;
    const side = k % 2 === 0 ? -1 : 1;
    const pos = spline.getWorldPoint(bt, side * (25 + (k % 3) * 5), -1.4);
    if (!reg.canPlace(spline, pos, 22, 7.5)) continue;
    const bld = assets.cloneProp('boulder_cluster');
    bld.scale.setScalar(0.95 + (k % 3) * 0.32);
    bld.position.copy(pos);
    bld.rotation.y = k * 1.1;
    group.add(bld);
    reg.register(pos, 8.0);
  }

  // STRUNG Glowing Paper Lantern Garlands with REAL Catenary Rope & Hanging Cords!
  const lanternMat = new THREE.MeshStandardMaterial({ color: '#ffaa1c', emissive: '#ff7700', emissiveIntensity: 2.0, roughness: 0.25 });
  const capMat = new THREE.MeshStandardMaterial({ color: '#1e293b', roughness: 0.5 });
  const poleMat = new THREE.MeshStandardMaterial({ color: '#c83424', roughness: 0.45 });
  const ropeMat = new THREE.MeshStandardMaterial({ color: '#dc2626', roughness: 0.6 });
  for (const lt of [0.60, 0.635, 0.675, 0.71]) {
    const span = new THREE.Group();
    for (const sx of [-14.8, 14.8]) {
      const p = new THREE.Mesh(new THREE.CylinderGeometry(0.30, 0.36, 12.2, 8), poleMat);
      p.position.set(sx, 6.0, 0);
      span.add(p);
      const fin = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.75, 0.75), new THREE.MeshStandardMaterial({ color: '#fbbf24', roughness: 0.3 }));
      fin.position.set(sx, 12.2, 0);
      span.add(fin);
    }
    // Real continuous curved festoon rope connecting left pole to right pole!
    const ropePts: THREE.Vector3[] = [];
    for (let r = 0; r <= 20; r++) {
      const u = r / 20;
      const rx = -14.8 + u * 29.6;
      const sag = Math.sin(u * Math.PI) * -2.2;
      ropePts.push(new THREE.Vector3(rx, 11.8 + sag, 0));
    }
    const ropeCurve = new THREE.CatmullRomCurve3(ropePts);
    const ropeMesh = new THREE.Mesh(new THREE.TubeGeometry(ropeCurve, 24, 0.14, 6, false), ropeMat);
    span.add(ropeMesh);

    for (let k = 0; k < 9; k++) {
      const u = (k + 1) / 10;
      const anchor = ropeCurve.getPoint(u);
      // Visible dark cord from rope down to lantern!
      const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.9, 6), capMat);
      cord.position.set(anchor.x, anchor.y - 0.45, 0);
      span.add(cord);
      // Lantern body + top/bottom dark caps!
      const ln = new THREE.Mesh(new THREE.SphereGeometry(0.72, 12, 8), lanternMat);
      ln.scale.set(0.85, 1.3, 0.85);
      ln.position.set(anchor.x, anchor.y - 1.55, 0);
      span.add(ln);
      const topCap = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.46, 0.22, 10), capMat);
      topCap.position.set(anchor.x, anchor.y - 0.82, 0);
      span.add(topCap);
      const botCap = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.36, 0.22, 10), capMat);
      botCap.position.set(anchor.x, anchor.y - 2.30, 0);
      span.add(botCap);
    }
    placeOnTrack(group, spline, span, lt, 0, 0, true, 0);
  }

  // ZONE 5: Continuous Seamless Silicon Glass Cyber-Tunnel (ends cleanly before exit bend!) + Flanking GPU Towers!
  for (let k = 0; k < 7; k++) {
    const tt = 0.812 + k * 0.0072;
    const rib = assets.cloneProp('glass_tunnel_arch');
    rib.scale.setScalar(1.0);
    placeOnTrack(group, spline, rib, tt, 0, 0, true, 0);
  }
  for (const [gt, lat, sc, kind] of [
    [0.09, -36, 1.35, 'gpu_tower'],
    [0.12, 36, 1.25, 'server_monolith'],
    [0.80, -34, 1.35, 'gpu_tower'],
    [0.84, 34, 1.25, 'server_monolith'],
    [0.885, -35, 1.3, 'server_monolith'],
    [0.92, 35, 1.25, 'gpu_tower'],
  ] as [number, number, number, 'gpu_tower' | 'server_monolith'][]) {
    const pos = spline.getWorldPoint(gt, lat, -1.8);
    if (!reg.canPlace(spline, pos, 25, 12)) continue;
    const tw = assets.cloneProp(kind);
    tw.scale.setScalar(sc);
    tw.position.copy(pos);
    tw.rotation.y = gt * 8;
    group.add(tw);
    reg.register(pos, 13);
  }

  // Safe Land-Only Zero-Overlap Palms & Autumn Trees (NEVER in the ocean, NEVER inside rocks or lighthouse!)
  for (let i = 0; i < spline.sampleCount; i += 10) {
    const s = spline.samples[i];
    if (s.t > 0.35 && s.t < 0.54) continue;
    if (s.t > 0.80 && s.t < 0.90) continue;
    for (const side of [-1, 1]) {
      if ((i + (side > 0 ? 1 : 0)) % 2 !== 0) continue;
      const dist = 21 + ((i * 11) % 15);
      const pos = s.point.clone().addScaledVector(s.right, side * dist);
      if (!isOnLand(pos)) continue;
      if (!reg.canPlace(spline, pos, 18.5, 5.2)) continue;

      const isPalm = s.t >= 0.14 && s.t <= 0.35;
      const tree = assets.cloneProp(isPalm ? 'palm_tree' : 'autumn_tree');
      tree.position.set(pos.x, Math.max(-1.2, s.point.y - 1.5), pos.z);
      tree.scale.setScalar(1.0 + ((i * 7) % 5) * 0.14);
      tree.rotation.y = (i * 1.37) % (Math.PI * 2);
      group.add(tree);
      reg.register(pos, 5.5);
    }
  }

  // Cruising AGI Blimp high above Silicon Sunway!
  const blimp = new THREE.Group();
  const hull = new THREE.Mesh(new THREE.SphereGeometry(12, 20, 14), new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.25 }));
  hull.scale.set(1.0, 0.85, 2.4);
  blimp.add(hull);
  const stripe = new THREE.Mesh(new THREE.CylinderGeometry(10.2, 10.2, 5.2, 20), new THREE.MeshStandardMaterial({ color: '#10b981', emissive: '#059669', emissiveIntensity: 0.45 }));
  stripe.rotation.x = Math.PI / 2;
  blimp.add(stripe);
  group.add(blimp);
  animatedProps.push({
    obj: blimp,
    update: (t) => {
      const a = t * 0.065;
      blimp.position.set(110 + Math.cos(a) * 210, 82 + Math.sin(t * 0.6) * 4, 65 + Math.sin(a) * 195);
      blimp.rotation.y = -a;
    },
  });
}

/** ==================== TRACK 2: COMPUTE SPACEPORT ODYSSEY (POLISHED 5 SCI-FI ZONES!) ==================== */
function buildSpaceport5Biomes(
  group: THREE.Group,
  spline: TrackSpline,
  assets: AssetLoader,
  animatedProps: { obj: THREE.Object3D; update: (t: number) => void }[]
) {
  const reg = new PlacementRegistry();

  // Distant Glowing Cyberpunk Horizon Skyline Ring circling the outer bay so the horizon looks epic!
  const cityMat = new THREE.MeshStandardMaterial({ color: '#171f3d', emissive: '#1e1b4b', emissiveIntensity: 0.55, roughness: 0.5 });
  const winCyan = new THREE.MeshStandardMaterial({ color: '#38bdf8', emissive: '#00e5ff', emissiveIntensity: 1.8 });
  const winOrange = new THREE.MeshStandardMaterial({ color: '#fb923c', emissive: '#ff6a00', emissiveIntensity: 1.7 });
  for (let b = 0; b < 32; b++) {
    const a = (b / 32) * Math.PI * 2;
    const dist = 620 + (b % 4) * 55;
    const h = 48 + ((b * 19) % 85);
    const w = 18 + (b % 3) * 8;
    const bx = -80 + Math.cos(a) * dist;
    const bz = 50 + Math.sin(a) * dist;
    const bld = new THREE.Mesh(new THREE.BoxGeometry(w, h, w), cityMat);
    bld.position.set(bx, h * 0.5 - 4, bz);
    group.add(bld);
    const beacon = new THREE.Mesh(new THREE.BoxGeometry(w + 1, 2.5, w + 1), b % 2 === 0 ? winCyan : winOrange);
    beacon.position.set(bx, h - 8, bz);
    group.add(beacon);
  }

  // Glowing sea launch decks across the orbital ocean!
  const deckMat = new THREE.MeshStandardMaterial({ color: '#1c2b4f', roughness: 0.45, metalness: 0.4 });
  const rimGlow = new THREE.MeshStandardMaterial({ color: '#ff6a00', emissive: '#ff5500', emissiveIntensity: 1.6 });
  const seaDecks: [number, number, number][] = [
    [-72, -108, 62], [-235, -245, 58], [-395, 65, 52], [-145, 365, 60], [185, 245, 55],
  ];
  for (const [px, pz, pr] of seaDecks) {
    const base = new THREE.Mesh(new THREE.CylinderGeometry(pr, pr * 1.12, 8, 18), deckMat);
    base.position.set(px, -0.5, pz);
    group.add(base);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(pr * 0.98, 0.85, 8, 28), rimGlow);
    ring.rotation.x = Math.PI / 2;
    ring.position.set(px, 3.6, pz);
    group.add(ring);
  }

  // ZONE 1: COLOSSAL AGI LAUNCH ROCKET towering beside Turn 1!
  const rocketPos = new THREE.Vector3(-72, 2.5, -108);
  const rocket = assets.cloneProp('agi_rocket');
  rocket.position.copy(rocketPos);
  rocket.scale.setScalar(2.75);
  group.add(rocket);
  reg.register(rocketPos, 26);

  const rocketLight = new THREE.PointLight('#ff9a3c', 2400, 190, 1.35);
  rocketLight.position.set(-42, 60, -90);
  group.add(rocketLight);

  const plasma = new THREE.Mesh(
    new THREE.CylinderGeometry(9, 14, 7, 16),
    new THREE.MeshStandardMaterial({ color: '#ff9500', emissive: '#ff6a00', emissiveIntensity: 2.8, transparent: true, opacity: 0.85 })
  );
  plasma.position.set(-72, 5.2, -108);
  group.add(plasma);
  animatedProps.push({
    obj: plasma,
    update: (t) => {
      plasma.scale.set(1 + Math.sin(t * 15) * 0.1, 1 + Math.cos(t * 19) * 0.15, 1 + Math.sin(t * 15) * 0.1);
    },
  });

  // ZONE 2: COLOSSAL AGI GUARDIAN MECH on its deep armored ocean pier, facing oncoming racers directly!
  const mech = assets.cloneProp('spaceport_mech');
  mech.scale.setScalar(1.75);
  // Mech front visor is local -Z; in makeTrackBasis +Z points toward oncoming racers, so rotateY(+0.78*PI) faces them head-on!
  const mechPos = placeOnTrack(group, spline, mech, 0.235, 38, -8, true, Math.PI * 0.78);
  reg.register(mechPos, 24);
  const mechLight = new THREE.PointLight('#38bdf8', 2200, 160, 1.35);
  mechLight.position.copy(mechPos).add(new THREE.Vector3(0, 44, 0));
  group.add(mechLight);
  const mechBaseY = mechPos.y;
  animatedProps.push({
    obj: mech,
    update: (t) => {
      mech.position.y = mechBaseY + Math.sin(t * 2.2) * 0.65;
    },
  });

  // ZONE 3: CLEAN DECK-ANCHORED QUANTUM ACCELERATOR HORSESHOE ARCHES (ZERO asphalt clipping!)
  for (let k = 0; k < 7; k++) {
    const qt = 0.37 + k * 0.024;
    const ring = assets.cloneProp('quantum_ring_gate');
    ring.scale.setScalar(1.0);
    placeOnTrack(group, spline, ring, qt, 0, 0, true, 0);
  }

  // ZONE 4: TRUE DUAL-SIDED BLACKWELL SERVER CANYON + OVERHEAD NEON DATA BRIDGES!
  const cableCyan = new THREE.MeshStandardMaterial({ color: '#00f5ff', emissive: '#00e5ff', emissiveIntensity: 2.5 });
  const cableLime = new THREE.MeshStandardMaterial({ color: '#76b900', emissive: '#76b900', emissiveIntensity: 2.2 });
  for (let k = 0; k < 6; k++) {
    const st = 0.57 + k * 0.036;
    for (const side of [-1, 1]) {
      const pos = spline.getWorldPoint(st, side * 34, -12);
      if (!reg.canPlace(spline, pos, 26, 13)) continue;
      const kind = (k + (side > 0 ? 1 : 0)) % 2 === 0 ? 'server_monolith' : 'gpu_tower';
      const tw = assets.cloneProp(kind);
      tw.scale.setScalar(1.45 + (k % 2) * 0.15);
      tw.position.copy(pos);
      tw.rotation.y = st * 8;
      group.add(tw);
      reg.register(pos, 14);
    }
    // Grounded overhead fiber-optic data bridge anchored cleanly on twin side steel stanchions (ZERO floating ends!)
    const cableSpan = new THREE.Group();
    const stanchionMat = new THREE.MeshStandardMaterial({ color: '#1e293b', roughness: 0.35, metalness: 0.6 });
    for (const sx of [-15.8, 15.8]) {
      const stP = new THREE.Mesh(new THREE.BoxGeometry(1.5, 22, 1.5), stanchionMat);
      stP.position.set(sx, 7.5, 0);
      cableSpan.add(stP);
    }
    const beam = new THREE.Mesh(new THREE.BoxGeometry(33.2, 0.75, 0.8), k % 2 === 0 ? cableCyan : cableLime);
    beam.position.set(0, 15.6, 0);
    cableSpan.add(beam);
    const beam2 = new THREE.Mesh(new THREE.BoxGeometry(33.2, 0.5, 0.5), k % 2 === 0 ? cableLime : cableCyan);
    beam2.position.set(0, 17.2, 0);
    cableSpan.add(beam2);
    placeOnTrack(group, spline, cableSpan, st, 0, 0, true, 0);
  }

  // Glowing Floating Crystal Data Islands safely set back from the road!
  for (let k = 0; k < 8; k++) {
    const it = 0.16 + k * 0.105;
    const side = k % 2 === 0 ? -1 : 1;
    const pos = spline.getWorldPoint(it, side * 52, 15 + (k % 3) * 7);
    if (!reg.canPlace(spline, pos, 36, 15)) continue;
    const isl = assets.cloneProp('floating_crystal_island');
    isl.scale.setScalar(1.45 + (k % 3) * 0.45);
    isl.position.copy(pos);
    group.add(isl);
    reg.register(pos, 16);
    const originY = pos.y;
    animatedProps.push({
      obj: isl,
      update: (t) => {
        isl.position.y = originY + Math.sin(t * 1.1 + k * 1.4) * 2.4;
        isl.rotation.y = t * 0.18 + k;
      },
    });
  }

  // Bright Illuminated Red Steel Spaceport Truss Arches (never pitch-black!)
  const trussMat = new THREE.MeshStandardMaterial({
    color: '#f43f5e',
    emissive: '#6e1424',
    emissiveIntensity: 0.55,
    roughness: 0.30,
    metalness: 0.35,
  });
  const neonCyan = new THREE.MeshStandardMaterial({ color: '#00f5ff', emissive: '#00e5ff', emissiveIntensity: 2.5 });
  const neonGold = new THREE.MeshStandardMaterial({ color: '#fbbf24', emissive: '#f59e0b', emissiveIntensity: 2.2 });
  for (const tArch of [0.08, 0.16, 0.28, 0.33, 0.80, 0.87, 0.94]) {
    const portal = new THREE.Group();
    // Cleanly outside outer guardrail (sx = +-15.8m > fullShoulder 14.25m!)
    for (const sx of [-15.8, 15.8]) {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(1.6, 15.5, 1.6), trussMat);
      leg.position.set(sx, 7.2, 0);
      portal.add(leg);
    }
    const topBar = new THREE.Mesh(new THREE.BoxGeometry(33.2, 1.6, 1.6), trussMat);
    topBar.position.set(0, 14.5, 0);
    portal.add(topBar);
    const glowBar = new THREE.Mesh(new THREE.BoxGeometry(29.2, 0.55, 0.55), tArch % 0.16 > 0.08 ? neonCyan : neonGold);
    glowBar.position.set(0, 13.3, 0);
    portal.add(glowBar);
    placeOnTrack(group, spline, portal, tArch, 0, 0, true, 0);
  }

  // ZONE 5 & Trackside Grounded Holographic Billboards (mounted on sturdy twin steel support pylons facing racers!)
  const signs: { t: number; side: number; title: string; sub: string; c1: string; c2: string }[] = [
    { t: 0.11, side: 1, title: '100T PARAMS', sub: 'COMPUTE SPACEPORT GP', c1: '#1e1b4b', c2: '#06b6d4' },
    { t: 0.30, side: -1, title: 'AGI GUARDIAN', sub: 'TURBO VIADUCT ZONE', c1: '#1d4ed8', c2: '#f97316' },
    { t: 0.62, side: 1, title: 'RTX BOOSTERS', sub: 'BLACKWELL CANYON', c1: '#14532d', c2: '#76b900' },
    { t: 0.835, side: 1, title: 'SHIP IT!!', sub: 'STARLIGHT HYPER-LANE', c1: '#312e81', c2: '#ec4899' },
    { t: 0.885, side: -1, title: 'AGI SINGULARITY', sub: 'FINAL BOOST STRAIGHT', c1: '#7c2d12', c2: '#f59e0b' },
  ];
  const pylonMat = new THREE.MeshStandardMaterial({ color: '#334155', roughness: 0.4, metalness: 0.6 });
  for (const sg of signs) {
    const f = spline.getFrameAt(sg.t);
    const basePos = f.point.clone().addScaledVector(f.right, sg.side * 24);
    if (!reg.canPlace(spline, basePos, 21, 9)) continue;

    const signGroup = new THREE.Group();
    const tex = makeBannerTexture(sg.title, sg.sub, sg.c1, sg.c2);
    const board = new THREE.Mesh(
      new THREE.BoxGeometry(21, 6.2, 1.0),
      new THREE.MeshStandardMaterial({ map: tex, emissive: '#ffffff', emissiveMap: tex, emissiveIntensity: 0.78, roughness: 0.2 })
    );
    board.position.set(0, 12.0, 0);
    signGroup.add(board);

    // Twin solid support pylons tucked cleanly BEHIND the sign board (z = -0.95) so text is 100% unobstructed!
    for (const px of [-7.5, 7.5]) {
      const p = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.82, 34, 8), pylonMat);
      p.position.set(px, -5.0, -0.95);
      signGroup.add(p);
    }

    signGroup.position.copy(basePos);
    // Angle slightly toward oncoming racers so it is crystal-clear & readable!
    signGroup.quaternion.setFromRotationMatrix(makeTrackBasis(f));
    signGroup.rotateY(sg.side > 0 ? -0.35 : 0.35);
    group.add(signGroup);
    reg.register(basePos, 10);
  }
}
