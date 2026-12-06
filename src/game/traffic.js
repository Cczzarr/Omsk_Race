import * as THREE from 'three';
import { buildCar, makePerson } from './world';
import { Batch, buildTrafficLight } from './citykit';
import { rand, pick, clamp, damp } from './math';

export const LANES = { ours: [1.75, 5.25], oncoming: [-1.75, -5.25] };
const CYCLE = { g: 14, y: 2.5, r: 11 };
const TOTAL = CYCLE.g + CYCLE.y + CYCLE.r;

class Intersection {
  constructor(scene, z, offset, night) {
    this.z = z; this.offset = offset; this.state = 'green'; this.cycle = 0; this.lastPenalty = -1;
    const g = new THREE.Group();
    const tl = buildTrafficLight(night);
    tl.position.set(7.9, 0.22, z + 6.5);
    g.add(tl);
    const tl2 = buildTrafficLight(night);
    tl2.position.set(-7.9, 0.22, z - 6.5); tl2.rotation.y = Math.PI;
    g.add(tl2);
    this.lamps = [];
    [tl, tl2].forEach((t) => t.traverse((o) => {
      if (o.isMesh && o.material && o.material.emissive) this.lamps.push(o);
    }));
    const b = new Batch();
    for (let i = 0; i < 8; i++) b.add(new THREE.PlaneGeometry(0.7, 4.4), 0xe8e8e2, [-6 + i * 1.72, 0.02, z], [-Math.PI / 2, 0, 0]);
    b.add(new THREE.PlaneGeometry(6.4, 0.4), 0xe8e8e2, [3.4, 0.02, z + 7], [-Math.PI / 2, 0, 0]);
    b.add(new THREE.PlaneGeometry(6.4, 0.4), 0xe8e8e2, [-3.4, 0.02, z - 7], [-Math.PI / 2, 0, 0]);
    const m = b.build(new THREE.MeshBasicMaterial({ vertexColors: true }), false);
    if (m) g.add(m);
    this.crossers = [];
    for (let i = 0; i < 2; i++) {
      const p = makePerson(z * 7 + i * 31);
      p.visible = false; scene.add(p);
      this.crossers.push({ mesh: p, t: Math.random(), side: i ? 1 : -1, off: (i - 0.5) * 1.6 });
    }
    const wait = new Batch();
    wait.add(new THREE.BoxGeometry(0.3, 1.5, 0.3), 0x8e44ad, [8.6, 0.75, z + 8]);
    wait.add(new THREE.SphereGeometry(0.14, 8, 6), 0xe8b98a, [8.6, 1.62, z + 8]);
    wait.add(new THREE.BoxGeometry(0.3, 1.4, 0.3), 0x27ae60, [-8.6, 0.7, z - 8]);
    wait.add(new THREE.SphereGeometry(0.14, 8, 6), 0xe8b98a, [-8.6, 1.52, z - 8]);
    const wm = wait.build(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.85 }), false);
    if (wm) g.add(wm);
    scene.add(g);
    this.group = g;
  }
  update(t, dt) {
    const ph = (t + this.offset) % TOTAL;
    this.cycle = Math.floor((t + this.offset) / TOTAL);
    this.state = ph < CYCLE.g ? 'green' : ph < CYCLE.g + CYCLE.y ? 'yellow' : 'red';
    for (const l of this.lamps) {
      const e = l.material.emissive;
      const isR = e.r > 0.5 && e.g < 0.3, isY = e.r > 0.5 && e.g > 0.3, isG = e.g > 0.5 && e.r < 0.5;
      const on = (isR && this.state === 'red') || (isY && this.state === 'yellow') || (isG && this.state === 'green');
      l.material.emissiveIntensity = on ? 2.4 : 0.1;
    }
    for (const c of this.crossers) {
      const active = this.state === 'red';
      c.mesh.visible = active;
      if (!active) { c.t = 0; continue; }
      c.t += dt / 7;
      if (c.t > 1) c.t = 0;
      const x = c.side * (8.5 - 17 * c.t);
      c.mesh.position.set(x, 0.22, this.z + c.off);
      c.mesh.rotation.y = c.side > 0 ? -Math.PI / 2 : Math.PI / 2;
      const a = c.mesh.userData.anim, sw = Math.sin(performance.now() / 90 + a.phase) * 0.55;
      a.legL.rotation.x = sw; a.legR.rotation.x = -sw;
      a.armL.rotation.x = -sw * 0.7; a.armR.rotation.x = sw * 0.7;
    }
  }
}

export class Traffic {
  constructor(scene, level, diff, audio) {
    this.scene = scene; this.level = level; this.diff = diff; this.audio = audio;
    this.t = 0; this.honkT = 0;
    this.intersections = (level.signals || []).map((z, i) => new Intersection(scene, z, i * 9.3, level.night));
    this.cars = [];
    for (let i = 0; i < 26; i++) {
      const truck = i % 7 === 6;
      const mesh = buildCar(level.night, truck);
      mesh.visible = false; scene.add(mesh);
      this.cars.push({
        mesh, active: false, dir: -1, lane: 1.75, laneFrom: 1.75, laneT: 1,
        f: 0, v: 0, v0: 10, halfL: mesh.userData.halfL, halfW: mesh.userData.halfW,
        cooldown: 0, wait: 0, truck, lcCooldown: rand(0, 6), yawS: 0, busLeader: false,
      });
    }
    this.closures = [];
    this.spawnT = 0;
  }
  setClosures(zones) { this.closures = zones; }

  // полоса с учётом фазы перестроения: до середины манёвра машина ещё в старой
  logicLane(c) { return c.laneT < 0.5 ? c.laneFrom : c.lane; }

  spawn(dir, busF) {
    const slot = this.cars.find((c) => !c.active); if (!slot) return;
    const lanes = dir === -1 ? LANES.ours : LANES.oncoming;
    const lane = pick(lanes);
    const f = dir === -1 ? busF + rand(70, 230) : busF - rand(90, 250);
    if (this.cars.some((c) => c.active && c.dir === dir && this.logicLane(c) === lane && Math.abs(c.f - f) < 26)) return;
    slot.active = true; slot.dir = dir; slot.lane = lane; slot.laneFrom = lane; slot.laneT = 1;
    slot.f = f; slot.v0 = slot.truck ? rand(6, 8) : (dir === -1 ? rand(8, 13) : rand(12, 18));
    slot.v = slot.v0 * rand(0.7, 1);
    slot.wait = 0; slot.cooldown = 0; slot.lcCooldown = rand(2, 8); slot.yawS = 0; slot.busLeader = false;
    slot.mesh.visible = true;
    slot.mesh.rotation.y = dir === 1 ? Math.PI : 0;
  }

  update(dt, bus) {
    this.t += dt;
    for (const it of this.intersections) it.update(this.t, dt);
    const d = this.diff;
    const rush = this.level.rush || 1;
    const target = Math.round(7 * this.level.traffic * d.traffic * rush);
    this.spawnT -= dt;
    if (this.spawnT <= 0) {
      this.spawnT = 0.5;
      const ours = this.cars.filter((c) => c.active && c.dir === -1).length;
      const onc = this.cars.filter((c) => c.active && c.dir === 1).length;
      if (ours < target) this.spawn(-1, -bus.z);
      if (onc < Math.max(3, Math.round(target * d.oncoming * 1.6))) this.spawn(1, bus.z);
    }

    const busLaneO = LANES.ours.find((l) => Math.abs(bus.x - l) < 1.6);
    const busLaneN = LANES.oncoming.find((l) => Math.abs(bus.x - l) < 1.6);
    const busStopped = bus.v < 0.5;
    let honk = false;

    for (const c of this.cars) {
      if (!c.active) continue;
      const myBusLane = c.dir === -1 ? busLaneO : busLaneN;
      const busF = c.dir === -1 ? -bus.z : bus.z;
      const myLane = this.logicLane(c);

      // лидер в моей полосе (только завершившие манёвр считаются полностью)
      let gap = 1e9, leadV = c.v0;
      for (const o of this.cars) {
        if (!o.active || o === c || o.dir !== c.dir) continue;
        if (this.logicLane(o) !== myLane) continue;
        const g = (o.f - o.halfL) - (c.f + c.halfL);
        if (g > 0.2 && g < gap) { gap = g; leadV = o.v; }
      }
      // физический сосед впереди (любая полоса) — страховка от пересечений
      let physGap = 1e9, physV = c.v0;
      for (const o of this.cars) {
        if (!o.active || o === c || o.dir !== c.dir) continue;
        if (Math.abs(o.mesh.position.x - c.mesh.position.x) > 1.7) continue;
        const g = (o.f - o.halfL) - (c.f + c.halfL);
        if (g > -0.5 && g < physGap) { physGap = g; physV = o.v; }
      }
      // АВТОБУС — лидер всегда, когда стоит/едет в моей полосе (в т.ч. на посадке)
      c.busLeader = false;
      if (myBusLane !== undefined) {
        const g = (busF - 2.3) - (c.f + c.halfL);
        if (g > 0.2 && g < gap) { gap = g; leadV = bus.v; c.busLeader = true; }
        if (g > -0.5 && g < physGap) { physGap = g; physV = bus.v; }
      }
      // светофор как виртуальный лидер
      let sig = null;
      for (const it of this.intersections) {
        const lineF = c.dir === -1 ? -(it.z + 7) : (it.z - 7);
        const g = lineF - (c.f + c.halfL);
        if (g > -1 && g < 70) { sig = { it, g }; break; }
      }
      let closed = null;
      for (const z of this.closures) {
        if (c.dir !== -1 || myLane !== z.lane) continue;
        const g = -z.z1 - (c.f + c.halfL);
        if (g > -1 && g < 55) { closed = { g, z }; break; }
      }

      // IDM
      const A = 2.2, B = 2.5, T = 1.1, s0 = 2.4;
      const dv = c.v - leadV;
      const sStar = s0 + Math.max(0, c.v * T + (c.v * dv) / (2 * Math.sqrt(A * B)));
      let acc = A * (1 - Math.pow(c.v / c.v0, 4) - Math.pow(sStar / Math.max(gap, 0.1), 2));
      if (sig && sig.it.state !== 'green') {
        const canStop = sig.g > c.v * 1.1 || sig.it.state === 'red';
        if (canStop) acc = Math.min(acc, -(c.v * c.v) / (2 * Math.max(sig.g - 0.8, 0.4)));
      }
      if (closed) {
        const other = LANES.ours.find((l) => l !== myLane);
        const free = !this.cars.some((o) => o.active && o.dir === -1 && this.logicLane(o) === other && Math.abs(o.f - c.f) < 16);
        if (free && c.laneT >= 1) { c.laneFrom = c.lane; c.lane = other; c.laneT = 0; }
        else acc = Math.min(acc, -(c.v * c.v) / (2 * Math.max(closed.g - 1, 0.4)));
      }
      // аварийное торможение по физическому соседу (без телепортов)
      if (physGap < 3.0) acc = Math.min(acc, -(c.v * c.v) / (2 * Math.max(physGap - 0.6, 0.3)), physV - c.v - 4);
      // догоняем, но не обгоняем лидера телепортом: только скорость
      if (gap < 0.8) acc = Math.min(acc, leadV - c.v - 3);

      // перестроения: запрещено обгонять стоящий автобус (ждём, пока поедет)
      c.lcCooldown -= dt;
      const patientQueue = c.busLeader && busStopped;
      if (c.laneT >= 1 && c.lcCooldown <= 0 && !patientQueue && c.v < c.v0 * 0.55 && gap < 12 && !closed) {
        const lanes = c.dir === -1 ? LANES.ours : LANES.oncoming;
        const other = lanes.find((l) => l !== myLane);
        const free = !this.cars.some((o) => o.active && o.dir === c.dir && this.logicLane(o) === other && Math.abs(o.f - c.f) < 18);
        if (free) { c.laneFrom = c.lane; c.lane = other; c.laneT = 0; c.lcCooldown = 8; }
        else c.lcCooldown = 2;
      }

      acc = clamp(acc, -9, A);
      c.v = Math.max(0, c.v + acc * dt);
      c.f += c.v * dt;   // f только растёт — заднего хода нет вообще
      if (c.laneT < 1) c.laneT = Math.min(1, c.laneT + dt / 1.4);

      const prevX = c.mesh.position.x;
      const x = c.laneFrom + (c.lane - c.laneFrom) * (c.laneT * c.laneT * (3 - 2 * c.laneT));
      c.mesh.position.set(x, 0, c.dir === -1 ? -c.f : c.f);

      const vxW = (x - prevX) / Math.max(dt, 1e-4);
      const targetYaw = clamp(Math.atan2(vxW, Math.max(c.v, 1.5)), -0.4, 0.4) * (c.dir === -1 ? -1 : 1);
      c.yawS = damp(c.yawS, targetYaw, 8, dt);
      c.mesh.rotation.y = (c.dir === 1 ? Math.PI : 0) + c.yawS;

      c.cooldown -= dt;
      if (c.v < 0.4 && c.busLeader && gap < 14) {
        c.wait += dt;
        if (c.wait > 2.5) { c.wait = -rand(2, 5); honk = true; }
      } else c.wait = Math.max(0, c.wait - dt);

      if (c.dir === -1) {
        if (c.f < busF - 70 || c.f > busF + 320) { c.active = false; c.mesh.visible = false; }
      } else if (c.f > busF + 60 || c.f < busF - 320) { c.active = false; c.mesh.visible = false; }
    }
    this.honkT -= dt;
    if (honk && this.honkT <= 0) { this.honkT = 1.6; this.audio.horn(); }
    return { busLaneO, busLaneN };
  }

  nextSignal(busZ) {
    let best = null;
    for (const it of this.intersections) {
      const dist = busZ - it.z;
      if (dist > -6 && dist < 150 && (!best || dist < best.dist)) best = { state: it.state, dist: Math.round(dist), it };
    }
    return best;
  }
  checkRedRun(prevZ, newZ) {
    for (const it of this.intersections) {
      const line = it.z + 7;
      if (prevZ > line && newZ <= line && it.state === 'red' && it.lastPenalty !== it.cycle) {
        it.lastPenalty = it.cycle;
        return it;
      }
    }
    return null;
  }
  collide(bus) {
    for (const c of this.cars) {
      if (!c.active || c.cooldown > 0) continue;
      const dz = c.mesh.position.z - bus.z;
      const hitX = Math.abs(c.mesh.position.x - bus.x) < (c.halfW + 1.15) * 0.85;
      const hitZ = Math.abs(dz) < (c.halfL + 2.3) * 0.85;
      if (hitX && hitZ) { c.cooldown = this.diff.cooldown; return { car: c, rel: c.dir === 1 ? bus.v + c.v : Math.abs(bus.v - c.v) }; }
    }
    return null;
  }
}
