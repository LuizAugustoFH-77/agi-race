import * as THREE from 'three';

interface Particle {
  active: boolean;
  pos: THREE.Vector3;
  vel: THREE.Vector3;
  age: number;
  life: number;
  sizeStart: number;
  sizeEnd: number;
  color: THREE.Color;
  gravity: number;
}

/** High-performance pooled instanced particle FX for drift sparks, boost flames, coins & explosions! */
export class ParticleSystem {
  private readonly maxParticles = 650;
  private particles: Particle[] = [];
  private instanced: THREE.InstancedMesh;
  private dummy = new THREE.Object3D();
  private cursor = 0;

  constructor(scene: THREE.Scene) {
    const geo = new THREE.OctahedronGeometry(0.24, 0);
    const mat = new THREE.MeshBasicMaterial({
      color: '#ffffff',
      transparent: true,
      opacity: 0.92,
    });

    this.instanced = new THREE.InstancedMesh(geo, mat, this.maxParticles);
    this.instanced.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.instanced.frustumCulled = false;

    const zeroColor = new THREE.Color('#ffffff');
    for (let i = 0; i < this.maxParticles; i++) {
      this.particles.push({
        active: false,
        pos: new THREE.Vector3(),
        vel: new THREE.Vector3(),
        age: 0,
        life: 0.5,
        sizeStart: 1,
        sizeEnd: 0,
        color: new THREE.Color('#ffffff'),
        gravity: 0,
      });
      this.dummy.scale.setScalar(0);
      this.dummy.updateMatrix();
      this.instanced.setMatrixAt(i, this.dummy.matrix);
      this.instanced.setColorAt(i, zeroColor);
    }
    scene.add(this.instanced);
  }

  public spawn(opts: {
    pos: THREE.Vector3;
    vel: THREE.Vector3;
    color: string | number;
    life?: number;
    sizeStart?: number;
    sizeEnd?: number;
    gravity?: number;
  }): void {
    const p = this.particles[this.cursor];
    this.cursor = (this.cursor + 1) % this.maxParticles;

    p.active = true;
    p.pos.copy(opts.pos);
    p.vel.copy(opts.vel);
    p.age = 0;
    p.life = opts.life ?? 0.35;
    p.sizeStart = opts.sizeStart ?? 1.0;
    p.sizeEnd = opts.sizeEnd ?? 0.05;
    p.color.set(opts.color);
    p.gravity = opts.gravity ?? -6.0;
  }

  public burst(
    pos: THREE.Vector3,
    count: number,
    colors: string[],
    speed = 9,
    size = 1.2,
    life = 0.45
  ): void {
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const up = 0.25 + Math.random() * 0.9;
      const spd = speed * (0.45 + Math.random() * 0.8);
      this.spawn({
        pos: pos.clone().add(new THREE.Vector3((Math.random() - 0.5) * 0.5, Math.random() * 0.4, (Math.random() - 0.5) * 0.5)),
        vel: new THREE.Vector3(Math.cos(a) * spd, up * spd, Math.sin(a) * spd),
        color: colors[i % colors.length],
        sizeStart: size * (0.7 + Math.random() * 0.6),
        sizeEnd: 0.05,
        life: life * (0.7 + Math.random() * 0.5),
        gravity: -12,
      });
    }
  }

  public update(dt: number): void {
    let anyDirty = false;
    for (let i = 0; i < this.maxParticles; i++) {
      const p = this.particles[i];
      if (!p.active) continue;
      anyDirty = true;

      p.age += dt;
      if (p.age >= p.life) {
        p.active = false;
        this.dummy.scale.setScalar(0);
        this.dummy.updateMatrix();
        this.instanced.setMatrixAt(i, this.dummy.matrix);
        continue;
      }

      p.vel.y += p.gravity * dt;
      p.pos.addScaledVector(p.vel, dt);

      const u = p.age / p.life;
      const scale = p.sizeStart + (p.sizeEnd - p.sizeStart) * u;
      this.dummy.position.copy(p.pos);
      this.dummy.rotation.set(p.age * 9, p.age * 11, 0);
      this.dummy.scale.setScalar(Math.max(0.001, scale));
      this.dummy.updateMatrix();
      this.instanced.setMatrixAt(i, this.dummy.matrix);
      this.instanced.setColorAt(i, p.color);
    }

    if (anyDirty) {
      this.instanced.instanceMatrix.needsUpdate = true;
      if (this.instanced.instanceColor) this.instanced.instanceColor.needsUpdate = true;
    }
  }

  public dispose(scene: THREE.Scene): void {
    scene.remove(this.instanced);
    this.instanced.geometry.dispose();
    (this.instanced.material as THREE.Material).dispose();
  }
}
