import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { useGameStore, LEVELS, DIFFS, FARE } from '../store';
import { audio } from '../audio';
import { input } from '../input';
import { clamp, damp, moveTowards, rand, pick, mulberry32, Spring } from './math';
import { createBus } from './bus';
import { softDot } from './textures';
import { buildSkyline } from './skyline';
import { makeSky, buildChunk, buildStop, buildPothole, buildCone, makePerson, Particles, makeClouds, placeLandmarks, ROAD_HALF, SEG, SEGS } from './world';
import { Traffic, LANES } from './traffic';

const ARROWS = ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'];

export class Engine {
  constructor(container, levelId) {
    const st = useGameStore.getState();
    this.level = LEVELS.find((l) => l.id === levelId);
    this.diff = DIFFS[st.settings.diff];
    this.quality = st.settings.quality;
    this.container = container;
    this.disposed = false; this.finished = false;
    this.state = 'countdown'; this.countT = 3.4;
    this.timeScale = 1; this.trauma = 0; this.runTime = 0;
    this.speed = 0; this.dist = 0; this.x = 3.5; this.vx = 0; this.steer = 0;
    this.rollS = new Spring(70, 12); this.pitchS = new Spring(60, 11); this.bobS = new Spring(90, 10);
    this.hudT = 0; this.curbT = 0;
    this.qte = null; this.boardingStop = null; this.phase = null; this.boardT = 0; this.boarded = 0; this.totalPax = 0;
    this.exhaustT = 0;

    const w = container.clientWidth || 800, h = container.clientHeight || 600;
    this.renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    this.applyQuality();
    this.renderer.setSize(w, h);
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = this.level.night ? 1.05 : 1.1;
    this.renderer.shadowMap.enabled = this.quality !== 'low';
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(this.renderer.domElement);

    this.scene = new THREE.Scene();
    this.scene.fog = new THREE.FogExp2(this.level.sky.fog, this.level.sky.fogD);
    const pmrem = new THREE.PMREMGenerator(this.renderer);
    this.scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    this.scene.environmentIntensity = this.level.night ? 0.22 : 0.45;
    pmrem.dispose();

    this.camera = new THREE.PerspectiveCamera(62, w / h, 0.1, 500);
    this.camPos = new THREE.Vector3(this.x, 5, 10);
    this.camLook = new THREE.Vector3(this.x, 1.5, -8);

    this.scene.add(makeSky(this.level.sky));
    this.scene.add(new THREE.HemisphereLight(this.level.night ? 0x8a6a9a : 0xbfd9ff, this.level.night ? 0x2a2030 : 0x5a6a4a, this.level.night ? 0.55 : 0.95));
    this.sun = new THREE.DirectionalLight(this.level.sky.sun, this.level.night ? 1.5 : 1.6);
    this.sun.castShadow = this.quality !== 'low';
    const sm = this.quality === 'high' ? 2048 : 1024;
    this.sun.shadow.mapSize.set(sm, sm);
    Object.assign(this.sun.shadow.camera, { left: -45, right: 45, top: 45, bottom: -45, near: 1, far: 140 });
    this.sun.shadow.bias = -0.0006;
    this.scene.add(this.sun, this.sun.target);

    const ground = new THREE.Mesh(new THREE.PlaneGeometry(600, 900), new THREE.MeshStandardMaterial({ color: this.level.ground, roughness: 1 }));
    ground.rotation.x = -Math.PI / 2; ground.position.y = -0.05; ground.receiveShadow = true;
    this.scene.add(ground); this.ground = ground;

    const rng = mulberry32(this.level.id * 1337);
    this.chunks = [];
    for (let i = 0; i < SEGS; i++) {
      const c = buildChunk(this.level, rng);
      c.position.z = 30 - i * SEG;
      this.scene.add(c); this.chunks.push(c);
    }
    this.clouds = makeClouds(this.scene, this.level.night);
    this.skyline = buildSkyline(this.level);
    this.scene.add(this.skyline);
    this.landmarks = placeLandmarks(this.scene, this.level);

    this.stops = this.level.stops.map((s, si) => {
      const g = buildStop(this.level, s.name);
      g.position.set(ROAD_HALF + 2.2, 0.22, s.z);
      g.rotation.y = -Math.PI / 2;
      this.scene.add(g);
      const count = 2 + ((si * 7 + this.level.id) % 3);
      const people = [];
      for (let i = 0; i < count; i++) {
        const p = makePerson(si * 100 + i * 13 + 5);
        p.position.set(ROAD_HALF + 1.3, 0.22, s.z - 1.2 + i * 0.9);
        p.rotation.y = -Math.PI / 2;
        this.scene.add(p);
        people.push({ mesh: p, state: 'wait', delay: 0.3 + i * 0.5 });
      }
      return { ...s, group: g, people, served: false, missed: false };
    });

    // подсказки стажёру: полосы торможения перед остановками
    this.hintMeshes = [];
    if (this.diff.hints >= 2) {
      const hm = new THREE.MeshBasicMaterial({ color: 0xffb703, transparent: true, opacity: 0.55 });
      for (const s of this.stops) {
        [30, 23, 17].forEach((off, i) => {
          const bar = new THREE.Mesh(new THREE.PlaneGeometry(6.2, 0.5 - i * 0.1), hm);
          bar.rotation.x = -Math.PI / 2;
          bar.position.set(3.4, 0.018, s.z + off);
          this.scene.add(bar); this.hintMeshes.push(bar);
        });
      }
    }

    // ямы и конусы:密度 зависит от сложности
    this.hazards = [];
    const hzRng = mulberry32(this.level.id * 777);
    for (let z = -140; z > -this.level.length + 80; z -= (90 + hzRng() * 90) / this.diff.hazardDensity) {
      if (this.stops.some((s) => Math.abs(s.z - z) < 30)) continue;
      const p = buildPothole();
      p.position.set(pick([1.75, 5.25]) + (hzRng() - 0.5), 0.02, z);
      this.scene.add(p);
      const h = { mesh: p, z, x: p.position.x, done: false, type: 'pothole', warned: false, marker: null };
      if (this.diff.hints >= 2) {
        const mk = new THREE.Sprite(new THREE.SpriteMaterial({ map: softDot(), color: 0xffb703, transparent: true, opacity: 0.8, depthWrite: false, blending: THREE.AdditiveBlending }));
        mk.scale.set(1.6, 1.6, 1); mk.position.set(p.position.x, 1.1, z);
        mk.visible = false; this.scene.add(mk); h.marker = mk;
      }
      this.hazards.push(h);
    }
    for (let k = 0; k < this.diff.cones; k++) {
      const cz = -300 - k * 600 - hzRng() * 200;
      for (let i = 0; i < 4; i++) {
        const c = buildCone();
        c.position.set(5.9 - i * 0.7, 0, cz - i * 3);
        this.scene.add(c);
        this.hazards.push({ mesh: c, z: c.position.z, x: c.position.x, done: false, type: 'cone', fly: null });
      }
    }

    this.bus = createBus(this.level.route, this.level.night);
    this.bus.position.set(this.x, 0, 0);
    this.scene.add(this.bus);
    this.particles = new Particles(this.scene, this.quality === 'low' ? 120 : 240);

    this.traffic = new Traffic(this.scene, this.level, this.diff, audio);
    // ремзоны из конусов = закрытая правая полоса → пробки-бутылочные горлышки
    const coneZs = this.hazards.filter((h) => h.type === 'cone').map((h) => h.z).sort((a, b) => a - b);
    const zones = [];
    for (const z of coneZs) {
      const last = zones[zones.length - 1];
      if (last && z - last.z1 < 14) last.z1 = z;
      else zones.push({ z0: z, z1: z, lane: 5.25 });
    }
    this.traffic.setClosures(zones.map((z) => ({ z0: z.z0 - 8, z1: z.z1 + 8, lane: z.lane })));
    this.spawnT = 0;

    this._onResize = () => {
      const W = container.clientWidth, H = container.clientHeight;
      if (!W || !H) return;
      this.camera.aspect = W / H; this.camera.updateProjectionMatrix();
      this.renderer.setSize(W, H);
    };
    this._ro = new ResizeObserver(this._onResize); this._ro.observe(container);
    this._onVis = () => { if (document.hidden && useGameStore.getState().screen === 'game') useGameStore.getState().setPaused(true); };
    document.addEventListener('visibilitychange', this._onVis);

    audio.startEngine();
    this.last = performance.now();
    this._loop = this._loop.bind(this);
    this._raf = requestAnimationFrame(this._loop);
  }

  applyQuality() {
    const pr = this.quality === 'low' ? 1 : this.quality === 'medium' ? Math.min(devicePixelRatio, 1.5) : Math.min(devicePixelRatio, 2);
    this.renderer.setPixelRatio(pr);
  }
  setQuality(q) {
    this.quality = q; this.applyQuality();
    this.renderer.shadowMap.enabled = q !== 'low';
    this.sun.castShadow = q !== 'low';
    this.scene.traverse((o) => { if (o.material) o.material.needsUpdate = true; });
    this._onResize();
  }

  startQTE(kind, keys, perKey, pax = 0) {
    this.qte = { kind, keys, i: 0, tLeft: perKey / 1000, perKey: perKey / 1000, seq: Date.now(), pax };
    useGameStore.getState().setQTE({ kind, keys, index: 0, perKeyMs: perKey, seqId: this.qte.seq, feedback: null, pax });
    if (kind === 'hazard') audio.tone(980, 0.1, 'square', 0.16);
    if (kind === 'payment') audio.tone(760, 0.1, 'triangle', 0.16);
  }
  qteKey(code) {
    const q = this.qte; if (!q) return;
    const ok = code === q.keys[q.i];
    const store = useGameStore.getState();
    if (q.kind === 'payment') {
      const fare = ok ? q.pax * FARE : Math.floor(q.pax * FARE * 0.4);
      store.addScore(fare);
      store.addPassengers(q.pax);
      if (ok) {
        store.toast('success', `💰 Оплата принята: ${q.pax} × ${FARE} = +${fare} ₽`);
        audio.coin(); audio.good();
        this.particles.burst(this.bus.position.x + 1.3, 1.7, this.bus.position.z - 1.3, 12, [1, 0.85, 0.2], 3, 0.45, 0.6, -4);
      } else {
        store.toast('danger', `🐇 Не успел! Часть уехала зайцами: +${fare} ₽`);
        audio.bad();
      }
    } else if (q.kind === 'hazard') {
      if (ok) {
        store.addScore(20);
        store.toast('success', '🕳️ Увернулся от ямы! +20 ₽');
        audio.good();
        this.bobS.impulse(2.2); this.rollS.impulse(code === 'ArrowLeft' ? -1.5 : 1.5);
      } else this.potholeHit();
    }
    store.qteFeedback(q.i, ok);
    this.advanceQTE();
  }
  advanceQTE() {
    const q = this.qte;
    q.i++;
    if (q.i >= q.keys.length) {
      const kind = q.kind;
      this.qte = null;
      useGameStore.getState().setQTE(null);
      if (kind === 'payment') this.finishBoarding();
      else this.timeScale = 1;
    } else {
      q.tLeft = q.perKey;
      useGameStore.getState().setQTE({ kind: q.kind, keys: q.keys, index: q.i, perKeyMs: q.perKey * 1000, seqId: q.seq, feedback: null, pax: q.pax });
    }
  }
  potholeHit() {
    const dmg = Math.round(12 * this.diff.dmg);
    useGameStore.getState().damage(dmg, 'pothole');
    useGameStore.getState().toast('danger', `💥 Яма! −${dmg} состояния`);
    audio.thud(false);
    this.trauma = Math.min(1, this.trauma + 0.5);
    this.bobS.impulse(-3.5); this.pitchS.impulse(-2);
    this.speed *= 0.8;
    this.particles.burst(this.bus.position.x, 0.3, this.bus.position.z - 1.5, 10, [0.4, 0.35, 0.3], 3, 0.5, 0.5, -8);
  }

  beginBoarding(stop) {
    this.state = 'boarding'; this.boardingStop = stop; this.phase = 'walking';
    this.boardT = 0; this.boarded = 0;
    this.speed = 0; this.vx = 0;
    audio.door();
    useGameStore.getState().toast('info', `🚏 «${stop.name}» — двери открыты, пассажиры заходят`);
  }
  finishBoarding() {
    const stop = this.boardingStop;
    stop.served = true;
    this.phase = null;
    const st = useGameStore.getState();
    st.addScore(40);
    useGameStore.setState((p) => ({ stopsServed: p.stopsServed + 1 }));
    st.toast('success', '✅ Остановка обслужена · +40 ₽');
    audio.door();
    this.boardingStop = null;
    if (stop === this.stops[this.stops.length - 1]) {
      this.state = 'finished'; this.finished = true;
      setTimeout(() => { if (!this.disposed) useGameStore.getState().finish(true); }, 800);
    } else this.state = 'driving';
  }
  showHead() {
    const heads = this.bus.userData.heads;
    if (this.totalPax < heads.length) heads[this.totalPax].visible = true;
    this.totalPax++;
  }

  spawnCar(forceLane = null, forceZ = null) {
    const slot = this.cars.find((c) => !c.active); if (!slot) return;
    const d = this.diff;
    const oncoming = forceLane !== null ? forceLane < 0 : Math.random() < d.oncoming;
    const lane = forceLane !== null ? forceLane : (oncoming ? pick([-1.75, -5.25]) : pick([1.75, 5.25]));
    const z = forceZ !== null ? forceZ : (oncoming ? -this.dist - rand(150, 240) : -this.dist - rand(80, 180));
    if (this.cars.some((c) => c.active && c.lane === lane && Math.abs(c.mesh.position.z - z) < 24)) return;
    slot.active = true; slot.dir = oncoming ? 1 : -1; slot.lane = lane;
    slot.speed = oncoming ? rand(d.oncMin, d.oncMax) : rand(d.carMin, d.carMax);
    slot.cooldown = 0;
    slot.mesh.visible = true;
    slot.mesh.position.set(lane, 0, z);
    slot.mesh.rotation.y = oncoming ? Math.PI : 0;
  }

  _loop() {
    if (this.disposed) return;
    this._raf = requestAnimationFrame(this._loop);
    const now = performance.now();
    const rawDt = Math.min(0.05, (now - this.last) / 1000);
    this.last = now;
    const store = useGameStore.getState();
    if (store.paused || store.screen !== 'game') { this.renderer.render(this.scene, this.camera); return; }
    if (store.settings.quality !== this.quality) this.setQuality(store.settings.quality);

    for (const code of input.drain()) {
      if (code === 'PAUSE') { store.togglePause(); continue; }
      if (this.qte) this.qteKey(code);
    }

    if (this.state === 'countdown') {
      this.countT -= rawDt;
      const c = Math.ceil(this.countT);
      if (c !== store.countdown && c >= 0) { store.setCountdown(c); audio.beep(c === 0); }
      if (this.countT <= 0) {
        this.state = 'driving'; store.setCountdown(0);
        store.toast('info', `🚌 Поехали! №${this.level.route} · ${this.diff.name}: ${this.diff.tag} · касса ×${this.diff.scoreMul}`);
      }
    }

    this.timeScale = damp(this.timeScale, this.qte?.kind === 'hazard' ? 0.45 : 1, 8, rawDt);
    const dt = rawDt * this.timeScale;
    const driving = this.state === 'driving';
    if (driving || this.state === 'boarding') this.runTime += rawDt;

    // === физика: параметры зависят от сложности ===
    const d = this.diff;
    const top = this.level.topSpeed * d.topMul;
    let accel = 0, throttle = 0;
    if (driving) {
      if (input.w) { accel = 5.2 * (1 - this.speed / (top + 3)); throttle = 1; }
      else if (input.s) { accel = -10; if (this.speed > 9 && Math.random() < 0.06) audio.squeal(); }
      else accel = -(0.55 + 0.0014 * this.speed * this.speed);
      this.speed = clamp(this.speed + accel * dt, 0, top);

      let steerIn = 0;
      if (input.a) steerIn -= 1;
      if (input.d) steerIn += 1;
      const maxSteer = THREE.MathUtils.degToRad(d.steerDeg) / (1 + this.speed * 0.02);
      this.steer = moveTowards(this.steer, steerIn * maxSteer, (steerIn ? d.steerRate : d.steerRate + 1) * dt);
      const desiredVx = Math.tan(this.steer) * this.speed * 0.75;
      const prevVx = this.vx;
      this.vx = damp(this.vx, desiredVx, d.grip, dt);
      this.x += this.vx * dt;
      const latAcc = (this.vx - prevVx) / Math.max(dt, 1e-4);

      const lim = ROAD_HALF - 0.7;
      if (Math.abs(this.x) > lim) {
        this.x = Math.sign(this.x) * lim;
        this.vx *= -0.25;
        this.curbT -= dt;
        if (this.curbT <= 0) {
          this.curbT = 0.5;
          useGameStore.getState().damage(d.curbDmg, 'curb');
          audio.thud(false);
          this.trauma = Math.min(1, this.trauma + 0.18);
          this.particles.burst(this.x + Math.sign(this.x), 0.3, this.bus.position.z, 5, [1, 0.8, 0.3], 3, 0.35, 0.4, -9);
        }
        this.speed *= 0.995;
      }
      this.dist += this.speed * dt;
      this.rollS.update(clamp(-latAcc * 0.018 - this.steer * this.speed * 0.005, -0.14, 0.14), dt);
      this.pitchS.update(clamp(-accel * 0.011, -0.08, 0.08), dt);
    } else {
      this.speed = damp(this.speed, 0, 6, dt);
      this.vx = damp(this.vx, 0, 6, dt);
      this.rollS.update(0, dt); this.pitchS.update(0, dt);
    }
    this.bobS.update(Math.sin(this.dist * 1.7) * 0.012 * (this.speed / top), dt);

    const busZ = -this.dist;
    this.bus.position.set(this.x, this.bobS.x, busZ);
    this.bus.rotation.y = -Math.atan2(this.vx, this.speed + 3) * 0.85;
    this.bus.rotation.z = this.rollS.x;
    this.bus.rotation.x = this.pitchS.x;
    this.bus.userData.wheels.forEach((w) => { w.rotation.x -= this.speed * dt / 0.42; });
    this.bus.userData.frontPivots.forEach((p) => { p.rotation.y = -this.steer * 1.15; });
    this.bus.userData.tailMat.emissiveIntensity = (input.s && driving ? 2.6 : this.level.night ? 1.2 : 0.4);

    const door = this.bus.userData.door;
    door.open = damp(door.open, this.state === 'boarding' ? 1 : 0, 6, rawDt);
    door.d1.position.z = -0.26 - door.open * 0.42;
    door.d2.position.z = 0.26 + door.open * 0.42;

    this.exhaustT -= dt;
    if (this.exhaustT <= 0 && this.quality !== 'low') {
      this.exhaustT = throttle ? 0.06 : 0.22;
      const e = this.bus.userData.exhaust;
      this.particles.spawn(this.x + e.x, e.y, busZ + e.z, rand(-0.2, 0.2), rand(0.5, 1), rand(0.8, 1.6), [0.35, 0.35, 0.38], throttle ? 0.55 : 0.35, 0.9, 0.6, 1.2);
    }

    // === посадка ===
    if (this.state === 'boarding' && this.boardingStop) {
      this.boardT += rawDt;
      const stop = this.boardingStop;
      const doorPos = new THREE.Vector3(this.x + 1.16, 0.22, busZ - 1.35);
      let allIn = true;
      for (const p of stop.people) {
        if (p.state === 'in') continue;
        allIn = false;
        const a = p.mesh.userData.anim;
        if (this.boardT < p.delay) { p.mesh.position.y = 0.22 + Math.sin(now / 400 + a.phase) * 0.015; continue; }
        p.state = 'walk';
        const dir = doorPos.clone().sub(p.mesh.position); dir.y = 0;
        const dist = dir.length();
        if (dist < 0.3) {
          p.state = 'in'; p.mesh.visible = false;
          this.boarded++; this.showHead();
          audio.tone(480 + this.boarded * 70, 0.06, 'triangle', 0.08);
        } else {
          dir.normalize();
          p.mesh.position.addScaledVector(dir, 1.8 * rawDt);
          p.mesh.rotation.y = Math.atan2(dir.x, dir.z);
          const sw = Math.sin(now / 90 + a.phase) * 0.55;
          a.legL.rotation.x = sw; a.legR.rotation.x = -sw;
          a.armL.rotation.x = -sw * 0.7; a.armR.rotation.x = sw * 0.7;
        }
      }
      if (allIn && !this.qte && this.phase === 'walking') {
        this.phase = 'payment';
        this.startQTE('payment', ['Space'], d.qteMs, stop.people.length);
      }
    }

    // === мир ===
    for (const c of this.chunks) if (c.position.z - SEG / 2 > busZ + 70) c.position.z -= SEGS * SEG;
    this.ground.position.z = busZ - 200;
    this.skyline.position.set(this.x * 0.15, 0, busZ);
    for (const cl of this.clouds) {
      cl.position.x += rawDt * 1.2;
      if (cl.position.x > 200) cl.position.x = -200;
      if (cl.position.z > busZ + 60) cl.position.z = busZ - rand(150, 340);
    }
    this.sun.position.set(this.x + 30, 45, busZ + 20);
    this.sun.target.position.set(this.x, 0, busZ - 10);

    for (const lm of this.landmarks) {
      const dd = Math.abs(lm.z - busZ);
      lm.group.visible = dd < 280;
      lm.label.visible = dd < 120;
      if (!lm.found && dd < 24) {
        lm.found = true;
        useGameStore.getState().landmarkFound(lm.name, lm.emoji);
        this.particles.burst(lm.group.position.x, 4, lm.z, 12, [0.3, 0.6, 1], 4, 0.5, 0.8, -2);
      }
    }
    for (const s of this.stops) {
      const dd = Math.abs(s.z - busZ);
      s.group.visible = dd < 200;
      for (const p of s.people) p.mesh.visible = dd < 160 && p.state !== 'in';
    }

    // === остановки ===
    let prompt = null;
    for (const s of this.stops) {
      const distTo = busZ - s.z;
      if (!s.served && !s.missed) {
        if (d.hints >= 1 && distTo > 0 && distTo < d.hintDist) prompt = { name: s.name, dist: Math.round(distTo), inZone: distTo < d.boardIn, slow: this.speed < d.boardSpeed, right: this.x > d.boardX };        if (distTo < d.boardIn && distTo > d.boardOut && this.speed < d.boardSpeed && this.x > d.boardX && driving && !this.qte) {
          this.beginBoarding(s); prompt = null;
        } else if (distTo < d.boardOut - 4) {
          s.missed = true;
          const st = useGameStore.getState();
          st.addScore(-d.missPenalty);
          st.toast('danger', `😠 «${s.name}» пропущена · −${d.missPenalty} ₽`);
          audio.bad();
          useGameStore.setState((p) => ({ stopsMissed: p.stopsMissed + 1 }));
        }
      }
      if (!s.served && Math.abs(distTo) < 130) {
        for (const p of s.people) if (p.state === 'wait') {
          const a = p.mesh.userData.anim;
          p.mesh.position.y = 0.22 + Math.sin(now / 450 + a.phase) * 0.015;
        }
      }
    }
    if (this.state === 'boarding') prompt = { name: this.boardingStop?.name || '', boarding: true, phase: this.phase };
    if (JSON.stringify(prompt) !== JSON.stringify(store.stopPrompt)) store.setStopPrompt(prompt);

    if (!this.finished && this.dist >= this.level.length) {
      this.finished = true;
      useGameStore.getState().finish(true);
    }

    // === трафик: IDM, пробки, светофоры ===
    const prevBusZ = busZ + this.speed * dt;
    this.traffic.update(dt, { z: busZ, x: this.x, v: this.speed, driving });
    const ran = this.traffic.checkRedRun(prevBusZ, busZ);
    if (ran && driving) {
      useGameStore.getState().addScore(-50);
      useGameStore.getState().toast('danger', '🚦 Проезд на красный! −50 ₽');
      useGameStore.getState().damage(Math.round(4 * d.dmg), 'red');
      audio.bad();
      this.trauma = Math.min(1, this.trauma + 0.25);
    }
    const hit = this.traffic.collide({ z: busZ, x: this.x, v: this.speed });
    if (hit && driving) {
      const dmg = Math.round(clamp(hit.rel * 1.9, 10, 42) * d.dmg);
      useGameStore.getState().damage(dmg, 'car');
      useGameStore.getState().toast('danger', `💥 Столкновение! −${dmg}`);
      audio.thud(true);
      this.trauma = Math.min(1, this.trauma + 0.7);
      this.speed *= 0.35;
      this.vx = Math.sign(this.x - hit.car.mesh.position.x) * 4;
      this.particles.burst((this.x + hit.car.mesh.position.x) / 2, 1, busZ - 2, 16, [1, 0.6, 0.15], 6, 0.5, 0.6, -10);
    }

    // === ямы / конусы / маркеры подсказок ===
    for (const h of this.hazards) {
      if (h.done) continue;
      const dz = h.z - busZ;
      if (h.marker) h.marker.visible = dz > 0 && dz < 60;
      if (d.hints >= 2 && !h.warned && h.type === 'pothole' && dz > 20 && dz < 45) {
        h.warned = true;
        useGameStore.getState().toast('info', '⚠️ Яма впереди — держи руль или успей QTE');
      }
      if (h.fly) {
        h.fly.t += dt;
        h.mesh.position.x += h.fly.vx * dt;
        h.mesh.position.y = Math.max(0, h.fly.vy * h.fly.t - 4.9 * h.fly.t * h.fly.t);
        h.mesh.position.z += h.fly.vz * dt;
        h.mesh.rotation.x += dt * 8; h.mesh.rotation.z += dt * 6;
        if (h.fly.t > 1.4) { h.done = true; h.mesh.visible = false; }
        continue;
      }
      h.mesh.visible = Math.abs(dz) < 220;
      if (dz > 3 || dz < -4 || Math.abs(h.x - this.x) > 1.4) continue;
      if (h.type === 'pothole') {
        if (dz < 1.5 && dz > -2 && !this.qte && driving) {
          h.done = true;
          if (h.marker) h.marker.visible = false;
          this.startQTE('hazard', [pick(ARROWS)], d.hazardMs);
        }
      } else if (Math.abs(dz) < 1.6 && driving) {
        h.fly = { t: 0, vx: rand(-3, 3), vy: rand(3, 5), vz: rand(2, 5) };
        useGameStore.getState().damage(Math.round(5 * d.dmg), 'cone');
        audio.thud(false);
        this.trauma = Math.min(1, this.trauma + 0.2);
      }
    }

    // === QTE таймер ===
    if (this.qte) {
      this.qte.tLeft -= rawDt;
      if (this.qte.tLeft <= 0) {
        if (this.qte.kind === 'hazard') this.potholeHit();
        else if (this.qte.kind === 'payment') {
          const fare = Math.floor(this.qte.pax * FARE * 0.4);
          useGameStore.getState().addScore(fare);
          useGameStore.getState().addPassengers(this.qte.pax);
          useGameStore.getState().toast('danger', `🐇 Замешкался! Зайцы: +${fare} ₽`);
          audio.bad();
        }
        useGameStore.getState().qteFeedback(this.qte.i, false);
        this.advanceQTE();
      }
    }

    this.particles.update(dt);
    audio.updateEngine(this.speed, throttle, rawDt);
    this.trauma = Math.max(0, this.trauma - rawDt * 1.5);
    const shake = useGameStore.getState().settings.shake ? this.trauma * this.trauma : 0;
    const t = now / 1000;

    const boarding = this.state === 'boarding';
    const targetPos = boarding
      ? new THREE.Vector3(this.x + 5.2, 2.8, busZ + 4.5)
      : new THREE.Vector3(this.x + this.vx * 0.12, 4.7 + this.speed * 0.03, busZ + 8.6 + this.speed * 0.07);
    const targetLook = boarding
      ? new THREE.Vector3(this.x + 1, 1.5, busZ - 1)
      : new THREE.Vector3(this.x + this.vx * 0.25, 1.6, busZ - 7 - this.speed * 0.18);
    this.camPos.x = damp(this.camPos.x, targetPos.x, 4.5, rawDt);
    this.camPos.y = damp(this.camPos.y, targetPos.y, 4.5, rawDt);
    this.camPos.z = damp(this.camPos.z, targetPos.z, 5.5, rawDt);
    this.camLook.x = damp(this.camLook.x, targetLook.x, 6, rawDt);
    this.camLook.y = damp(this.camLook.y, targetLook.y, 6, rawDt);
    this.camLook.z = damp(this.camLook.z, targetLook.z, 7, rawDt);
    this.camera.position.set(
      this.camPos.x + shake * Math.sin(t * 47) * 0.35,
      this.camPos.y + shake * Math.sin(t * 61 + 2) * 0.3,
      this.camPos.z + shake * Math.sin(t * 53 + 4) * 0.2
    );
    this.camera.lookAt(this.camLook);
    this.camera.rotation.z += shake * Math.sin(t * 39) * 0.02;
    const fov = 62 + this.speed * 0.35;
    if (Math.abs(this.camera.fov - fov) > 0.1) { this.camera.fov = fov; this.camera.updateProjectionMatrix(); }

    this.hudT -= rawDt;
    if (this.hudT <= 0) {
      this.hudT = 0.1;
      const sig = d.hints >= 1 ? this.traffic.nextSignal(busZ) : null;
      useGameStore.getState().setHUD({ speed: this.speed, dist: this.dist, signal: sig ? { state: sig.state, dist: sig.dist } : null });
      useGameStore.setState({ time: this.runTime });
    }

    this.renderer.render(this.scene, this.camera);
  }

  dispose() {
    this.disposed = true;
    cancelAnimationFrame(this._raf);
    this._ro.disconnect();
    document.removeEventListener('visibilitychange', this._onVis);
    audio.stopEngine();
    this.renderer.dispose();
    if (this.renderer.domElement.parentElement) this.renderer.domElement.parentElement.removeChild(this.renderer.domElement);
  }
}
