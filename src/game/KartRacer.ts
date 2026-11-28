import * as THREE from 'three';
import { RacerProfile } from '../data/racers';
import { ItemType, ITEMS, rollItemForRank } from '../data/items';
import { TrackSpline } from '../tracks/trackData';
import { ParticleSystem } from './ParticleSystem';

export interface InputState {
  accel: boolean;
  brake: boolean;
  left: boolean;
  right: boolean;
  drift: boolean;
  driftJustPressed: boolean;
  ctrBoostJustPressed: boolean;
  useItemJustPressed: boolean;
  resetJustPressed: boolean;
}

export interface KartCallbacks {
  onBoost: (kart: KartRacer, tier: 1 | 2 | 3 | 'pad' | 'item' | 'trick') => void;
  onDriftTierUp: (kart: KartRacer, tier: 1 | 2 | 3) => void;
  onHop: (kart: KartRacer) => void;
  onFireItem: (kart: KartRacer, item: ItemType) => void;
  onWallBonk: (kart: KartRacer) => void;
  onLapComplete: (kart: KartRacer, lap: number) => void;
  onFinish: (kart: KartRacer) => void;
}

export type DifficultyCC = 50 | 100 | 150;

/** Animate any Blender v2.0 kart rig (shared by Menu Showcase turntable & in-race karts!). */
export interface KartRigParts {
  wheelFL: THREE.Object3D | null;
  wheelFR: THREE.Object3D | null;
  wheelRL: THREE.Object3D | null;
  wheelRR: THREE.Object3D | null;
  steerWheel: THREE.Object3D | null;
  driverBody: THREE.Object3D | null;
  driverHead: THREE.Object3D | null;
  armL: THREE.Object3D | null;
  armR: THREE.Object3D | null;
  specialProp: THREE.Object3D | null;
  fans: THREE.Object3D[];
}

export function extractKartRig(model: THREE.Object3D): KartRigParts {
  const rig: KartRigParts = {
    wheelFL: null,
    wheelFR: null,
    wheelRL: null,
    wheelRR: null,
    steerWheel: null,
    driverBody: null,
    driverHead: null,
    armL: null,
    armR: null,
    specialProp: null,
    fans: [],
  };
  model.traverse((obj) => {
    if (obj.name === 'Wheel_FL') rig.wheelFL = obj;
    else if (obj.name === 'Wheel_FR') rig.wheelFR = obj;
    else if (obj.name === 'Wheel_RL') rig.wheelRL = obj;
    else if (obj.name === 'Wheel_RR') rig.wheelRR = obj;
    else if (obj.name === 'Steer_Wheel') rig.steerWheel = obj;
    else if (obj.name === 'Driver_Body') rig.driverBody = obj;
    else if (obj.name === 'Driver_Head') rig.driverHead = obj;
    else if (obj.name === 'Arm_L') rig.armL = obj;
    else if (obj.name === 'Arm_R') rig.armR = obj;
    else if (obj.name === 'Special_Prop') rig.specialProp = obj;
    else if (obj.name.startsWith('Special_Fan_')) rig.fans.push(obj);
  });
  return rig;
}

export class KartRacer {
  public readonly profile: RacerProfile;
  public readonly isPlayer: boolean;
  public readonly root: THREE.Group;
  public readonly visualPivot: THREE.Group;
  private readonly model: THREE.Group;
  private readonly rig: KartRigParts;
  private readonly cc: DifficultyCC;

  private shieldBubble: THREE.Mesh;
  private driftGlowL: THREE.Mesh;
  private driftGlowR: THREE.Mesh;

  // Physics & Transform
  public pos = new THREE.Vector3();
  public heading = 0;
  public speed = 0;
  public velY = 0;
  public heightOffset = 0;
  public isAirborne = false;
  public isOffroad = false;

  // Mario Kart + Crash Team Racing Drift & Sacred Fire Boost System!
  public isDrifting = false;
  public driftDir = 0;
  public driftTime = 0;
  public driftTier: 0 | 1 | 2 | 3 = 0;
  public ctrBoostGauge = 0;
  public ctrComboCount = 0;
  public boostTimer = 0;
  public boostStrength = 0;
  public trickArmed = false;
  public trickSpin = 0;
  public slipstreamTime = 0;
  public celebrateTimer = 0;

  // Status effects & combat
  public spinOutTimer = 0;
  public shrinkTimer = 0;
  public shieldTimer = 0;
  public invulnTimer = 0;
  public tokens = 0;

  // Item roulette
  public heldItem: ItemType | null = null;
  public itemCharges = 0;
  public rouletteTimer = 0;
  public rouletteDisplay: ItemType = 'overclock';

  // Race Progress
  public trackT = 0;
  public prevTrackT = 0;
  public lap = 1;
  public totalProgress = 0;
  public rank = 1;
  public finished = false;
  public finishTime = 0;
  public lapStartTime = 0;
  public bestLapTime = Infinity;
  public driftBoostsLanded = 0;
  public wrongWay = false;

  // Balanced Stats
  private maxSpeedBase: number;
  private accelBase: number;
  private handlingBase: number;
  private driftChargeMult: number;

  // Animation helpers
  private visualDriftYaw = 0;
  private visualRoll = 0;
  private visualPitch = 0;
  private wheelSpin = 0;
  private steerVisual = 0;
  private hopSquash = 0;
  private exhaustTimer = 0;
  private animTime = 0;

  // Competitive AI parameters
  private aiPreferredOffset: number;
  private aiOffsetChangeTimer = 1.6;
  private aiBasePace: number;
  private aiCurrentPaceMult = 1.0;
  private aiItemDelay = 2.2;
  private aiCornerBoostCooldown = 0;
  private aiTier: 'ace' | 'mid' | 'pack';

  constructor(
    profile: RacerProfile,
    model: THREE.Group,
    isPlayer: boolean,
    cc: DifficultyCC,
    gridIndex: number
  ) {
    this.profile = profile;
    this.isPlayer = isPlayer;
    this.cc = cc;
    this.model = model;

    this.root = new THREE.Group();
    this.visualPivot = new THREE.Group();
    this.root.add(this.visualPivot);
    this.visualPivot.add(this.model);

    this.rig = extractKartRig(this.model);

    // Alignment Shield bubble
    this.shieldBubble = new THREE.Mesh(
      new THREE.SphereGeometry(1.75, 18, 14),
      new THREE.MeshStandardMaterial({
        color: '#38bdf8',
        emissive: '#fbbf24',
        emissiveIntensity: 0.9,
        transparent: true,
        opacity: 0.34,
      })
    );
    this.shieldBubble.position.y = 0.85;
    this.shieldBubble.visible = false;
    this.visualPivot.add(this.shieldBubble);

    const sparkGeo = new THREE.OctahedronGeometry(0.28, 0);
    const sparkMatL = new THREE.MeshBasicMaterial({ color: '#38bdf8', transparent: true, opacity: 0.92 });
    this.driftGlowL = new THREE.Mesh(sparkGeo, sparkMatL);
    this.driftGlowR = new THREE.Mesh(sparkGeo, sparkMatL.clone());
    this.driftGlowL.position.set(-0.78, 0.25, -1.0);
    this.driftGlowR.position.set(0.78, 0.25, -1.0);
    this.driftGlowL.visible = false;
    this.driftGlowR.visible = false;
    this.visualPivot.add(this.driftGlowL, this.driftGlowR);

    // Balanced Mario Kart speed scaling across 50cc / 100cc / 150cc AGI!
    const ccScale = cc === 50 ? 0.86 : cc === 100 ? 1.0 : 1.14;
    // Narrower stat spread so every pilot is viable & neck-and-neck races are guaranteed!
    this.maxSpeedBase = (44.0 + profile.stats.speed * 0.45) * ccScale;
    this.accelBase = (25.5 + profile.stats.accel * 0.75) * ccScale;
    this.handlingBase = 2.08 + profile.stats.handling * 0.08;
    this.driftChargeMult = 0.90 + profile.stats.drift * 0.028;

    this.aiPreferredOffset = ((gridIndex % 5) - 2) * 2.5;

    // 3 Ace Rivals who ALWAYS push the player hard, 4 Mid-pack battlers, 2 Underdogs!
    if (gridIndex <= 2) {
      this.aiTier = 'ace';
      this.aiBasePace = cc === 150 ? 1.065 : cc === 100 ? 1.015 : 0.945;
    } else if (gridIndex <= 6) {
      this.aiTier = 'mid';
      this.aiBasePace = cc === 150 ? 1.02 : cc === 100 ? 0.975 : 0.905;
    } else {
      this.aiTier = 'pack';
      this.aiBasePace = cc === 150 ? 0.98 : cc === 100 ? 0.94 : 0.87;
    }
  }

  public placeOnGrid(spline: TrackSpline, gridIndex: number): void {
    const row = Math.floor(gridIndex / 2);
    const col = gridIndex % 2 === 0 ? -3.6 : 3.6;
    const tOffset = -((row * 5.8 + 6.5) / spline.totalLength);
    const t = ((tOffset % 1) + 1) % 1;
    const frame = spline.getFrameAt(t);

    this.pos.copy(frame.point).addScaledVector(frame.right, col);
    this.heading = Math.atan2(frame.tangent.x, frame.tangent.z);
    this.trackT = t;
    this.prevTrackT = t;
    this.lap = 1;
    this.totalProgress = tOffset;
    this.speed = 0;
    this.velY = 0;
    this.heightOffset = 0;
    this.syncTransform(frame);
  }

  public giveRandomItem(totalRacers: number): void {
    if (this.heldItem || this.rouletteTimer > 0) return;
    this.rouletteTimer = this.isPlayer ? 1.25 : 0.6;
    const chosen = rollItemForRank(this.rank, totalRacers);
    this.rouletteDisplay = chosen;
    this.heldItem = chosen;
    this.itemCharges = ITEMS[chosen].charges;
  }

  public triggerBoost(duration: number, strength: number, cb: KartCallbacks, kind: 1 | 2 | 3 | 'pad' | 'item' | 'trick'): void {
    this.boostTimer = Math.max(this.boostTimer, duration);
    this.boostStrength = Math.max(this.boostStrength, strength);
    this.speed = Math.max(this.speed, this.getEffectiveMaxSpeed() + strength * 0.65);
    if (kind === 1 || kind === 2 || kind === 3) this.driftBoostsLanded++;
    if (kind === 'trick' || kind === 3) this.celebrateTimer = 0.85;
    cb.onBoost(this, kind);
  }

  public applyHit(type: 'spin' | 'emp', duration = 1.15): boolean {
    if (this.shieldTimer > 0 || this.invulnTimer > 0) return false;
    if (type === 'emp') {
      this.shrinkTimer = 4.0;
      this.spinOutTimer = 0.65;
      this.speed *= 0.48;
    } else {
      this.spinOutTimer = duration;
      this.speed *= 0.28;
      this.tokens = Math.max(0, this.tokens - 2);
    }
    this.isDrifting = false;
    this.driftTier = 0;
    this.driftTime = 0;
    this.ctrBoostGauge = 0;
    this.invulnTimer = 1.65;
    return true;
  }

  public getEffectiveMaxSpeed(): number {
    const tokenBonus = 1 + Math.min(10, this.tokens) * 0.01;
    const shrinkMult = this.shrinkTimer > 0 ? 0.76 : 1.0;
    const shieldMult = this.shieldTimer > 0 ? 1.12 : 1.0;
    const offroadMult = this.isOffroad && this.boostTimer <= 0 && this.shieldTimer <= 0 ? 0.66 : 1.0;
    const paceMult = this.isPlayer ? 1.0 : this.aiCurrentPaceMult;
    return this.maxSpeedBase * tokenBonus * shrinkMult * shieldMult * offroadMult * paceMult;
  }

  public getForwardVector(): THREE.Vector3 {
    return new THREE.Vector3(Math.sin(this.heading), 0, Math.cos(this.heading));
  }

  public update(
    dt: number,
    raceTime: number,
    canDrive: boolean,
    input: InputState | null,
    spline: TrackSpline,
    allKarts: KartRacer[],
    particles: ParticleSystem,
    cb: KartCallbacks
  ): void {
    this.animTime += dt;
    if (this.boostTimer > 0) {
      this.boostTimer = Math.max(0, this.boostTimer - dt);
      if (this.boostTimer === 0) this.boostStrength = 0;
    }
    if (this.spinOutTimer > 0) this.spinOutTimer = Math.max(0, this.spinOutTimer - dt);
    if (this.shrinkTimer > 0) this.shrinkTimer = Math.max(0, this.shrinkTimer - dt);
    if (this.shieldTimer > 0) this.shieldTimer = Math.max(0, this.shieldTimer - dt);
    if (this.invulnTimer > 0) this.invulnTimer = Math.max(0, this.invulnTimer - dt);
    if (this.hopSquash > 0) this.hopSquash = Math.max(0, this.hopSquash - dt * 5.5);
    if (this.celebrateTimer > 0) this.celebrateTimer = Math.max(0, this.celebrateTimer - dt);
    if (this.aiCornerBoostCooldown > 0) this.aiCornerBoostCooldown -= dt;

    if (this.rouletteTimer > 0) {
      this.rouletteTimer = Math.max(0, this.rouletteTimer - dt);
      const itemKeys = Object.keys(ITEMS) as ItemType[];
      if (this.rouletteTimer > 0) {
        this.rouletteDisplay = itemKeys[Math.floor(raceTime * 16) % itemKeys.length];
      } else if (this.heldItem) {
        this.rouletteDisplay = this.heldItem;
      }
    }

    const proj = spline.projectPosition(this.pos, this.trackT);

    if (!canDrive) {
      // Expressive grid idle rev bounce before race starts!
      const revving = this.isPlayer && input?.accel;
      this.syncTransform(proj.frame);
      this.updateVisuals(dt, 0, particles, Boolean(revving));
      return;
    }

    const ctrl =
      this.isPlayer && !this.finished && input
        ? input
        : this.computeAIControls(dt, spline, proj, allKarts, cb);

    if (ctrl.resetJustPressed && this.isPlayer) {
      this.pos.copy(proj.frame.point);
      this.heading = Math.atan2(proj.frame.tangent.x, proj.frame.tangent.z);
      this.speed = 14;
      this.heightOffset = 0.5;
      this.velY = 0;
      this.isDrifting = false;
    }

    const steerAxis = (ctrl.left ? 1 : 0) - (ctrl.right ? 1 : 0);

    if (ctrl.useItemJustPressed && this.heldItem && this.rouletteTimer <= 0 && this.spinOutTimer <= 0) {
      const fired = this.heldItem;
      this.itemCharges--;
      if (this.itemCharges <= 0) this.heldItem = null;
      cb.onFireItem(this, fired);
    }

    // Hop / Drift / Airborne Trick Boost
    if (ctrl.driftJustPressed && this.spinOutTimer <= 0) {
      if (this.isAirborne && this.trickArmed) {
        this.trickArmed = false;
        this.trickSpin = Math.PI * 2;
        this.triggerBoost(1.1, 13.5, cb, 'trick');
      } else if (!this.isAirborne) {
        this.velY = 6.2;
        this.isAirborne = true;
        this.hopSquash = 1.0;
        cb.onHop(this);

        if (this.speed > 18 && Math.abs(steerAxis) > 0.1) {
          this.isDrifting = true;
          this.driftDir = steerAxis > 0 ? 1 : -1;
          this.driftTime = 0;
          this.driftTier = 0;
          this.ctrBoostGauge = 0;
          this.ctrComboCount = 0;
        }
      }
    }

    // Mario Kart + CTR Drift & Chain Boost
    if (this.isDrifting) {
      if (!ctrl.drift || this.speed < 13 || this.spinOutTimer > 0) {
        if (this.driftTier === 3) this.triggerBoost(1.55, 14.5, cb, 3);
        else if (this.driftTier === 2) this.triggerBoost(1.05, 11.0, cb, 2);
        else if (this.driftTier === 1) this.triggerBoost(0.65, 8.0, cb, 1);
        this.isDrifting = false;
        this.driftTier = 0;
        this.driftTime = 0;
        this.ctrBoostGauge = 0;
      } else if (!this.isAirborne) {
        const intoBonus = steerAxis * this.driftDir > 0 ? 1.32 : 0.72;
        this.driftTime += dt * this.driftChargeMult * intoBonus;
        this.ctrBoostGauge = Math.min(1.0, this.ctrBoostGauge + dt * 0.78 * intoBonus);

        const prevTier = this.driftTier;
        let nextTier: 0 | 1 | 2 | 3 = 0;
        if (this.driftTime >= 2.2) nextTier = 3;
        else if (this.driftTime >= 1.25) nextTier = 2;
        else if (this.driftTime >= 0.5) nextTier = 1;
        this.driftTier = nextTier;
        if (nextTier > prevTier && nextTier !== 0) cb.onDriftTierUp(this, nextTier);

        if (ctrl.ctrBoostJustPressed && this.ctrBoostGauge >= 0.68 && this.ctrComboCount < 3) {
          this.ctrComboCount++;
          const tier = Math.min(3, this.ctrComboCount) as 1 | 2 | 3;
          this.triggerBoost(0.85 + tier * 0.28, 9.5 + tier * 2.2, cb, tier);
          this.ctrBoostGauge = 0.08;
        }
      }
    } else if (ctrl.drift && !this.isAirborne && this.speed > 18 && Math.abs(steerAxis) > 0.1 && this.spinOutTimer <= 0) {
      this.isDrifting = true;
      this.driftDir = steerAxis > 0 ? 1 : -1;
      this.driftTime = 0;
      this.driftTier = 0;
      this.ctrBoostGauge = 0;
    }

    // Slipstream drafting
    if (this.speed > 26 && this.spinOutTimer <= 0) {
      let drafting = false;
      const fwd = this.getForwardVector();
      for (const other of allKarts) {
        if (other === this) continue;
        const toOther = new THREE.Vector3().subVectors(other.pos, this.pos);
        const dist = toOther.length();
        if (dist > 4 && dist < 17 && toOther.normalize().dot(fwd) > 0.92) {
          drafting = true;
          break;
        }
      }
      if (drafting) {
        this.slipstreamTime += dt;
        if (this.slipstreamTime >= 1.25) {
          this.slipstreamTime = 0;
          this.triggerBoost(0.95, 11.0, cb, 2);
        }
      } else {
        this.slipstreamTime = Math.max(0, this.slipstreamTime - dt * 1.5);
      }
    }

    // Acceleration, braking & top speed (now cleanly balanced between player & AI!)
    const maxSpd = this.getEffectiveMaxSpeed() + (this.boostTimer > 0 ? this.boostStrength : 0);
    if (this.spinOutTimer > 0) {
      this.speed = Math.max(0, this.speed - 28 * dt);
    } else if (ctrl.accel) {
      const accelBoost = this.boostTimer > 0 ? 2.05 : 1.0;
      const aiCatchupAccel = !this.isPlayer && this.aiCurrentPaceMult > 1.05 ? 1.3 : 1.0;
      if (this.speed < maxSpd) {
        this.speed = Math.min(maxSpd, this.speed + this.accelBase * accelBoost * aiCatchupAccel * dt);
      } else {
        this.speed = Math.max(maxSpd, this.speed - 14.5 * dt);
      }
    } else if (ctrl.brake) {
      this.speed = Math.max(-12, this.speed - 36 * dt);
    } else {
      if (this.speed > 0) this.speed = Math.max(0, this.speed - 13.5 * dt);
      else this.speed = Math.min(0, this.speed + 18 * dt);
    }

    // Steering
    if (this.spinOutTimer <= 0 && Math.abs(this.speed) > 0.5) {
      const speedFactor = Math.min(1.0, Math.abs(this.speed) / 14);
      const revSign = this.speed >= 0 ? 1 : -1;
      if (this.isDrifting) {
        const driftTurn = this.driftDir * 1.24 + steerAxis * 1.18;
        this.heading += driftTurn * this.handlingBase * 0.58 * dt;
      } else {
        this.heading += steerAxis * this.handlingBase * speedFactor * revSign * dt;
      }
    }

    // Move
    const moveDir = new THREE.Vector3(Math.sin(this.heading), 0, Math.cos(this.heading));
    if (this.isDrifting) {
      const sideVec = new THREE.Vector3(Math.cos(this.heading), 0, -Math.sin(this.heading));
      moveDir.addScaledVector(sideVec, -this.driftDir * 0.16).normalize();
    }
    this.pos.x += moveDir.x * this.speed * dt;
    this.pos.z += moveDir.z * this.speed * dt;

    // Gravity & jumps
    if (this.isAirborne || this.heightOffset > 0.001) {
      this.velY -= 26.5 * dt;
      this.heightOffset += this.velY * dt;
      if (this.heightOffset <= 0) {
        this.heightOffset = 0;
        this.velY = 0;
        this.isAirborne = false;
        this.trickArmed = false;
        this.hopSquash = 0.78;
      }
    }

    const nextProj = spline.projectPosition(this.pos, this.trackT);
    const halfRoad = spline.spec.roadWidth * 0.5;
    // Keep kart tires cleanly inside the white/orange guardrail fence (zero clipping through rails!)
    const maxLateral = halfRoad + spline.spec.shoulderWidth - 1.75;
    this.isOffroad = Math.abs(nextProj.lateral) > halfRoad + 0.45;

    if (Math.abs(nextProj.lateral) > maxLateral) {
      const sign = Math.sign(nextProj.lateral);
      const clampedPos = nextProj.frame.point.clone().addScaledVector(nextProj.frame.right, sign * maxLateral);
      this.pos.x = clampedPos.x;
      this.pos.z = clampedPos.z;
      this.speed *= this.isPlayer ? 0.85 : 0.94;
      const trackYaw = Math.atan2(nextProj.frame.tangent.x, nextProj.frame.tangent.z);
      const diff = Math.atan2(Math.sin(trackYaw - this.heading), Math.cos(trackYaw - this.heading));
      this.heading += diff * 0.4;
      cb.onWallBonk(this);
    }

    const surfaceY =
      nextProj.frame.point.y +
      nextProj.frame.right.y * Math.max(-maxLateral, Math.min(maxLateral, nextProj.lateral));
    this.pos.y = surfaceY + this.heightOffset;

    this.wrongWay = this.getForwardVector().dot(nextProj.frame.tangent) < -0.35 && this.speed > 6;

    let deltaT = nextProj.t - this.trackT;
    if (deltaT < -0.5) deltaT += 1.0;
    if (deltaT > 0.5) deltaT -= 1.0;

    this.totalProgress += deltaT;
    this.prevTrackT = this.trackT;
    this.trackT = nextProj.t;

    const computedLap = Math.floor(this.totalProgress) + 1;
    if (computedLap > this.lap && !this.finished) {
      const lapDuration = raceTime - this.lapStartTime;
      if (this.lap >= 1 && lapDuration > 12) {
        this.bestLapTime = Math.min(this.bestLapTime, lapDuration);
      }
      this.lapStartTime = raceTime;
      this.lap = computedLap;
      if (this.lap > spline.spec.laps) {
        this.finished = true;
        this.finishTime = raceTime;
        this.lap = spline.spec.laps;
        this.celebrateTimer = 99;
        cb.onFinish(this);
      } else {
        cb.onLapComplete(this, this.lap);
      }
    }

    this.syncTransform(nextProj.frame);
    this.updateVisuals(dt, steerAxis, particles, false);
  }

  private computeAIControls(
    dt: number,
    spline: TrackSpline,
    proj: ReturnType<TrackSpline['projectPosition']>,
    allKarts: KartRacer[],
    cb: KartCallbacks
  ): InputState {
    // 1. Smart Mario Kart rubber-banding & competitive pack tension!
    const player = allKarts.find((k) => k.isPlayer);
    let targetPace = this.aiBasePace;

    if (player && !player.finished && !this.finished) {
      const gap = this.totalProgress - player.totalProgress; // negative = AI is behind player!
      const ccBonus = this.cc === 150 ? 0.08 : this.cc === 100 ? 0.03 : -0.05;

      if (gap < -0.015) {
        // AI is behind player -> surge realistically so races stay tense and rivals catch back up!
        const deficit = Math.min(0.18, -gap);
        const tierBoost = this.aiTier === 'ace' ? 1.55 : this.aiTier === 'mid' ? 1.25 : 0.95;
        targetPace = this.aiBasePace + deficit * 1.45 * tierBoost + Math.max(0, ccBonus);
        targetPace = Math.min(this.cc === 150 ? 1.28 : this.cc === 100 ? 1.20 : 1.07, targetPace);
      } else if (gap > 0.085) {
        // If AI somehow runs way far ahead of player, gently ease slightly so player can still fight back!
        targetPace = Math.max(0.86, this.aiBasePace - (gap - 0.085) * 0.65);
      }
    }
    this.aiCurrentPaceMult += (targetPace - this.aiCurrentPaceMult) * Math.min(1, dt * 3.0);

    // 2. Actively aim toward upcoming boost pads & smart overtaking lanes!
    this.aiOffsetChangeTimer -= dt;
    if (this.aiOffsetChangeTimer <= 0) {
      this.aiOffsetChangeTimer = 1.6 + Math.random() * 2.2;
      const halfRoad = spline.spec.roadWidth * 0.5 - 2.8;
      this.aiPreferredOffset = (Math.random() * 2 - 1) * halfRoad;
    }

    let chosenOffset = this.aiPreferredOffset;
    for (const bp of spline.spec.boostPads) {
      let dtPad = bp.t - proj.t;
      if (dtPad < -0.5) dtPad += 1;
      if (dtPad > 0.005 && dtPad < 0.045) {
        chosenOffset = bp.offset;
        break;
      }
    }

    const lookT = (proj.t + 0.022) % 1;
    const farT = (proj.t + 0.052) % 1;
    const targetPt = spline.getWorldPoint(lookT, chosenOffset, 0);
    const farPt = spline.getWorldPoint(farT, chosenOffset, 0);

    const toTarget = new THREE.Vector3().subVectors(targetPt, this.pos);
    const targetYaw = Math.atan2(toTarget.x, toTarget.z);
    const angleErr = Math.atan2(Math.sin(targetYaw - this.heading), Math.cos(targetYaw - this.heading));

    const toFar = new THREE.Vector3().subVectors(farPt, targetPt);
    const farYaw = Math.atan2(toFar.x, toFar.z);
    const curveSharpness = Math.abs(Math.atan2(Math.sin(farYaw - targetYaw), Math.cos(farYaw - targetYaw)));

    const wantLeft = angleErr > 0.07;
    const wantRight = angleErr < -0.07;
    const wantDrift = curveSharpness > 0.28 && this.speed > 26 && Math.abs(angleErr) > 0.16;

    // Ace & Mid AI also land mini-turbos out of tight corners!
    if (!wantDrift && this.isDrifting && this.driftTier >= 1 && this.aiCornerBoostCooldown <= 0) {
      this.aiCornerBoostCooldown = 2.5;
      if (this.aiTier === 'ace') {
        this.triggerBoost(0.75, 8.5, cb, 1);
      }
    }

    let useItem = false;
    if (this.heldItem && this.rouletteTimer <= 0) {
      this.aiItemDelay -= dt;
      if (this.aiItemDelay <= 0) {
        useItem = true;
        this.aiItemDelay = 1.8 + Math.random() * 2.2;
      }
    }

    return {
      accel: true,
      brake: false,
      left: wantLeft,
      right: wantRight,
      drift: wantDrift,
      driftJustPressed: wantDrift && !this.isDrifting,
      ctrBoostJustPressed: false,
      useItemJustPressed: useItem,
      resetJustPressed: false,
    };
  }

  private syncTransform(frame: { up: THREE.Vector3 }): void {
    this.root.position.copy(this.pos);
    const fwd = new THREE.Vector3(Math.sin(this.heading), 0, Math.cos(this.heading));
    const up = this.isAirborne ? new THREE.Vector3(0, 1, 0) : frame.up;
    const right = new THREE.Vector3().crossVectors(up, fwd).normalize();
    const orthoFwd = new THREE.Vector3().crossVectors(right, up).normalize();
    const rotMat = new THREE.Matrix4().makeBasis(right, up, orthoFwd);
    const targetQ = new THREE.Quaternion().setFromRotationMatrix(rotMat);
    this.root.quaternion.slerp(targetQ, 0.26);
  }

  private updateVisuals(dt: number, steerAxis: number, particles: ParticleSystem, gridRevving: boolean): void {
    const t = this.animTime;

    // 1. Dynamic Mario Kart chassis lean, drift angle, wheelie & idle engine thrum!
    const targetDriftYaw = this.isDrifting ? this.driftDir * 0.40 : 0;
    this.visualDriftYaw += (targetDriftYaw - this.visualDriftYaw) * Math.min(1, dt * 11);

    const targetRoll = (this.isDrifting ? -this.driftDir * 0.16 : -steerAxis * 0.09) * Math.min(1, this.speed / 28);
    this.visualRoll += (targetRoll - this.visualRoll) * Math.min(1, dt * 10);

    const targetPitch = this.boostTimer > 0 ? -0.10 : this.isAirborne ? -this.velY * 0.018 : gridRevving ? -0.04 : 0;
    this.visualPitch += (targetPitch - this.visualPitch) * Math.min(1, dt * 9);

    if (this.trickSpin > 0) this.trickSpin = Math.max(0, this.trickSpin - dt * 10.5);

    const spinAngle = this.spinOutTimer > 0 ? this.spinOutTimer * Math.PI * 6 : 0;
    this.visualPivot.rotation.set(this.visualPitch, this.visualDriftYaw + spinAngle + this.trickSpin, this.visualRoll);

    // Expressive engine vibration / cartoon squash-and-stretch!
    const idleBounce = Math.sin(t * (gridRevving ? 36 : 16)) * (gridRevving ? 0.025 : 0.008);
    const baseScale = this.shrinkTimer > 0 ? 0.56 : 1.0;
    const sq = Math.sin(this.hopSquash * Math.PI) * 0.16;
    this.visualPivot.scale.set(
      baseScale * (1 + sq * 0.6),
      baseScale * (1 - sq + idleBounce),
      baseScale * (1 + sq * 0.4)
    );

    // 2. Spin all 4 wheels & turn front wheels + physical steering wheel!
    this.wheelSpin += (gridRevving ? 14 : this.speed) * dt * 2.4;
    this.steerVisual += (steerAxis * 0.44 - this.steerVisual) * Math.min(1, dt * 14);
    if (this.rig.wheelFL) {
      this.rig.wheelFL.rotation.x = this.wheelSpin;
      this.rig.wheelFL.rotation.y = this.steerVisual;
    }
    if (this.rig.wheelFR) {
      this.rig.wheelFR.rotation.x = this.wheelSpin;
      this.rig.wheelFR.rotation.y = this.steerVisual;
    }
    if (this.rig.wheelRL) this.rig.wheelRL.rotation.x = this.wheelSpin;
    if (this.rig.wheelRR) this.rig.wheelRR.rotation.x = this.wheelSpin;
    if (this.rig.steerWheel) {
      this.rig.steerWheel.rotation.z = this.steerVisual * 1.4;
    }

    // 3. EXPRESSIVE RIGGED CHARACTER ANIMATIONS (Body lean, head bob/turn, cheering arms!)
    if (this.rig.driverBody) {
      const leanTarget = (this.isDrifting ? -this.driftDir * 0.24 : -steerAxis * 0.14) * Math.min(1, this.speed / 25);
      this.rig.driverBody.rotation.y = leanTarget;
      this.rig.driverBody.rotation.x = this.boostTimer > 0 ? 0.16 : Math.sin(t * 7) * 0.03;
    }
    if (this.rig.driverHead) {
      if (this.spinOutTimer > 0) {
        this.rig.driverHead.rotation.y = Math.sin(t * 28) * 0.45;
      } else if (this.celebrateTimer > 0) {
        this.rig.driverHead.rotation.x = Math.sin(t * 14) * 0.22;
        this.rig.driverHead.rotation.y = Math.sin(t * 7) * 0.28;
      } else {
        this.rig.driverHead.rotation.y = this.steerVisual * 0.72;
        this.rig.driverHead.rotation.x = this.boostTimer > 0 ? -0.15 : Math.sin(t * 9) * 0.04;
      }
    }
    // Fist-pump cheering arms on tricks & victory!
    if (this.rig.armL && this.rig.armR) {
      if (this.celebrateTimer > 0) {
        const pump = Math.sin(t * 16) * 0.35;
        this.rig.armL.rotation.x = -1.65 + pump;
        this.rig.armR.rotation.x = -1.65 - pump;
      } else {
        this.rig.armL.rotation.x = -this.steerVisual * 0.22;
        this.rig.armR.rotation.x = this.steerVisual * 0.22;
      }
    }

    // 4. Signature Kart Props (Jensen's spinning RTX GPU fans, Ilya's Halo, Andrej's NN cube, Tibo's steam!)
    for (const fan of this.rig.fans) {
      fan.rotation.y += dt * (8 + this.speed * 0.55 + (this.boostTimer > 0 ? 22 : 0));
    }
    if (this.rig.specialProp) {
      if (this.profile.id === 'tibo') {
        this.rig.specialProp.position.y = 1.10 + Math.sin(t * 4.5) * 0.07;
        this.rig.specialProp.rotation.y = t * 1.6;
      } else {
        this.rig.specialProp.rotation.y += dt * (this.boostTimer > 0 ? 6.5 : 1.9);
      }
    }

    // 5. Shield, Drift Sparks & Exhaust Flames!
    this.shieldBubble.visible = this.shieldTimer > 0;
    if (this.shieldBubble.visible) {
      this.shieldBubble.rotation.y += dt * 3.5;
      this.shieldBubble.scale.setScalar(1 + Math.sin(t * 15) * 0.05);
    }

    const sparkColor =
      this.driftTier === 3 ? '#ff2df7' : this.driftTier === 2 ? '#ff8800' : this.driftTier === 1 ? '#00e5ff' : '#ffffff';
    const showSparks = this.isDrifting && !this.isAirborne && this.speed > 16;
    this.driftGlowL.visible = showSparks;
    this.driftGlowR.visible = showSparks;
    if (showSparks) {
      const s = 0.72 + this.driftTier * 0.45 + Math.random() * 0.35;
      this.driftGlowL.scale.setScalar(s);
      this.driftGlowR.scale.setScalar(s);
      (this.driftGlowL.material as THREE.MeshBasicMaterial).color.set(sparkColor);
      (this.driftGlowR.material as THREE.MeshBasicMaterial).color.set(sparkColor);
    }

    this.exhaustTimer += dt;
    if (this.exhaustTimer > 0.026) {
      this.exhaustTimer = 0;

      if (showSparks && this.driftTier > 0) {
        for (const side of [-0.75, 0.75]) {
          const wp = new THREE.Vector3(side, 0.25, -0.95).applyMatrix4(this.visualPivot.matrixWorld);
          particles.spawn({
            pos: wp,
            vel: new THREE.Vector3((Math.random() - 0.5) * 4 - this.driftDir * 2.5, 2.5 + Math.random() * 3.5, (Math.random() - 0.5) * 4),
            color: this.driftTier === 3 && Math.random() > 0.5 ? '#fde047' : sparkColor,
            sizeStart: 0.48 + this.driftTier * 0.22,
            sizeEnd: 0.04,
            life: 0.28,
            gravity: -9,
          });
        }
      }

      if (this.boostTimer > 0 || gridRevving) {
        const flameCol = this.boostStrength > 13 ? '#00f5ff' : '#ff7b00';
        for (const sx of [-0.36, 0.36]) {
          const ep = new THREE.Vector3(sx, 0.62, -1.35).applyMatrix4(this.visualPivot.matrixWorld);
          const back = this.getForwardVector().multiplyScalar(gridRevving ? -4 : -9);
          particles.spawn({
            pos: ep,
            vel: back.add(new THREE.Vector3((Math.random() - 0.5) * 2.0, 1.4 + Math.random() * 2, (Math.random() - 0.5) * 2.0)),
            color: Math.random() > 0.4 ? flameCol : '#fff066',
            sizeStart: gridRevving ? 0.55 : 1.05,
            sizeEnd: 0.08,
            life: 0.22,
            gravity: 2,
          });
        }
      } else if (this.isOffroad && !this.isAirborne && this.speed > 10) {
        const dp = new THREE.Vector3((Math.random() - 0.5) * 1.2, 0.2, -0.9).applyMatrix4(this.visualPivot.matrixWorld);
        particles.spawn({
          pos: dp,
          vel: new THREE.Vector3((Math.random() - 0.5) * 3, 2.8, (Math.random() - 0.5) * 3),
          color: '#b5d66b',
          sizeStart: 0.65,
          sizeEnd: 0.1,
          life: 0.32,
          gravity: -10,
        });
      }
    }
  }
}
