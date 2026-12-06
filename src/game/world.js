import * as THREE from 'three';
import { softDot, cloudTex, textTex } from './textures';
import { rand, pick, mulberry32 } from './math';
import { buildLandmark } from './landmarks';
import { Batch, makeFacadeAtlas, makeSignAtlas, sidewalkTex, P, buildTrafficLight } from './citykit';

export const ROAD_HALF = 7, SEG = 60, SEGS = 8;
const geoCache = {};
const geo = (k, make) => (geoCache[k] ||= make());

export function makeSky(cfg) {
  const mat = new THREE.ShaderMaterial({
    side: THREE.BackSide, fog: false, depthWrite: false,
    uniforms: {
      uTop: { value: new THREE.Color(cfg.top) }, uHor: { value: new THREE.Color(cfg.horizon) },
      uSun: { value: new THREE.Color(cfg.sun) }, uSunDir: { value: new THREE.Vector3(...cfg.sunDir).normalize() },
      uNight: { value: cfg.night ? 1 : 0 },
    },
    vertexShader: `varying vec3 vDir; void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
    fragmentShader: `
      uniform vec3 uTop,uHor,uSun,uSunDir; uniform float uNight; varying vec3 vDir;
      float hash(vec3 p){ return fract(sin(dot(p,vec3(12.9898,78.233,45.164)))*43758.5453); }
      void main(){
        vec3 d = normalize(vDir);
        float h = clamp(d.y, 0.0, 1.0);
        vec3 col = mix(uHor, uTop, smoothstep(0.0, 0.55, h));
        float s = max(dot(d, uSunDir), 0.0);
        col += uSun * (pow(s, 900.0) * 2.2 + pow(s, 10.0) * 0.35);
        if(uNight > 0.5){
          vec3 g = floor(d * 260.0);
          col += vec3(step(0.9975, hash(g)) * smoothstep(0.12, 0.4, d.y)) * 0.8;
        }
        gl_FragColor = vec4(col, 1.0);
      }`,
  });
  return new THREE.Mesh(geo('sky', () => new THREE.SphereGeometry(420, 24, 16)), mat);
}

export function makeRoadMaterial(cfg) {
  const uniforms = THREE.UniformsUtils.merge([THREE.UniformsLib.fog, {
    uRoad: { value: new THREE.Color(cfg.road) }, uStripe: { value: new THREE.Color(cfg.stripe) },
  }]);
  return new THREE.ShaderMaterial({
    fog: true, uniforms,
    vertexShader: `
      #include <fog_pars_vertex>
      varying vec3 vW;
      void main(){
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vW = wp.xyz;
        vec4 mvPosition = viewMatrix * wp;
        gl_Position = projectionMatrix * mvPosition;
        #include <fog_vertex>
      }`,
    fragmentShader: `
      #include <fog_pars_fragment>
      uniform vec3 uRoad, uStripe; varying vec3 vW;
      float hash(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
      float dash(float x, float cx, float off){ return step(abs(x - cx), 0.09) * step(mod(vW.z + off, 8.0), 4.6); }
      void main(){
        float x = vW.x;
        float grain = hash(floor(vW.xz * 3.0)) * 0.10;
        float blotch = hash(floor(vW.xz * 0.12)) * 0.07;
        vec3 col = uRoad * (0.92 + grain + blotch);
        float wear = step(abs(x - 1.75), 0.55) + step(abs(x - 5.25), 0.55)
                   + step(abs(x + 1.75), 0.55) + step(abs(x + 5.25), 0.55);
        col *= 1.0 - wear * 0.05;
        float m = dash(x, 0.0, 0.0) + dash(x, 3.5, 4.0) + dash(x, -3.5, 4.0) + step(abs(abs(x) - 6.65), 0.11);
        col = mix(col, uStripe, clamp(m, 0.0, 1.0) * 0.92);
        gl_FragColor = vec4(col, 1.0);
        #include <fog_fragment>
      }`,
  });
}

export function makePerson(seed) {
  const g = new THREE.Group();
  const rnd = mulberry32(seed);
  const jacket = new THREE.MeshStandardMaterial({ color: new THREE.Color().setHSL(rnd(), 0.45, 0.42), roughness: 0.85 });
  const pants = new THREE.MeshStandardMaterial({ color: 0x2b3038, roughness: 0.9 });
  const skin = new THREE.MeshStandardMaterial({ color: 0xe8b98a, roughness: 0.7 });
  const legL = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.5, 0.14), pants); legL.position.set(-0.09, 0.25, 0);
  const legR = legL.clone(); legR.position.x = 0.09;
  const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.21, 0.55, 10), jacket); torso.position.y = 0.78;
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.13, 12, 10), skin); head.position.y = 1.18;
  const hair = new THREE.Mesh(new THREE.SphereGeometry(0.135, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0x2a2118 })); hair.position.y = 1.2;
  const armL = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.45, 0.09), jacket); armL.position.set(-0.25, 0.8, 0);
  const armR = armL.clone(); armR.position.x = 0.25;
  g.add(legL, legR, torso, head, hair, armL, armR);
  g.traverse((o) => { if (o.isMesh) o.castShadow = true; });
  g.scale.setScalar(1.25);
  g.userData.anim = { legL, legR, armL, armR, phase: rnd() * 6 };
  return g;
}

export function buildChunk(cfg, rng) {
  const g = new THREE.Group();
  const night = cfg.night;
  const atlas = makeFacadeAtlas(night);
  const signs = makeSignAtlas();

  const road = new THREE.Mesh(geo('road', () => new THREE.PlaneGeometry(ROAD_HALF * 2, SEG)), makeRoadMaterial(cfg));
  road.rotation.x = -Math.PI / 2; road.receiveShadow = true; g.add(road);

  const props = new Batch(), atlasB = new Batch(), signB = new Batch(),
        bulbB = new Batch(), glowB = new Batch(), decalB = new Batch(), sideB = new Batch();

  [-1, 1].forEach((s) => {
    const sw = sideB.scaleUV(new THREE.BoxGeometry(3, 0.22, SEG), 1.5, 30);
    sideB.add(sw, 0xffffff, [s * (ROAD_HALF + 1.5), 0.11, 0]);
    props.add(new THREE.BoxGeometry(0.25, 0.3, SEG), 0xb8b2a4, [s * (ROAD_HALF + 0.12), 0.15, 0]);
  });

  [-1, 1].forEach((s, i) => {
    const x = s * (ROAD_HALF + 1.1), z = i * 30 - 15;
    props.add(new THREE.CylinderGeometry(0.09, 0.12, 7, 8), 0x3a3f45, [x, 3.5, z]);
    props.add(new THREE.BoxGeometry(1.6, 0.08, 0.08), 0x3a3f45, [x - s * 0.8, 6.9, z]);
    P.bulb(bulbB, x - s * 1.5, 6.85, z);
    if (night) P.lightPool(glowB, x - s * 1.5, z, 0xffd98a);
    if (cfg.id === 1) P.mast(props, s * (ROAD_HALF + 1.4), z + 15, s);
  });

  for (let i = 0; i < 3; i++) P.manhole(decalB, pick([1.75, 5.25, -1.75, -5.25]) + (rng() - 0.5), -SEG / 2 + rng() * SEG);
  for (let i = 0; i < 4; i++) P.patch(decalB, (rng() - 0.5) * 12, -SEG / 2 + rng() * SEG, rng);
  for (let i = 0; i < 5; i++) P.crack(decalB, (rng() - 0.5) * 13, -SEG / 2 + rng() * SEG, rng);

  const zones = night ? ['garage', 'industrial', 'block', 'garage', 'cross'] : ['block', 'block', 'private', 'garage', 'cross'];
  const zone = zones[Math.floor(rng() * zones.length)];

  const tower = (s, x, z, w, h, d) => {
    atlasB.addUV(new THREE.BoxGeometry(w, h, d), atlas.rect(Math.floor(rng() * 8)), [x, h / 2, z]);
    P.roofSlab(props, w, d, x, h / 2 + 0.25, z);
    P.ac(props, x + w * 0.2, h / 2 + 0.9, z + d * 0.15);
    if (rng() > 0.5) P.antenna(props, x - w * 0.25, h / 2 + 1.6, z - d * 0.2);
    if (rng() > 0.4) P.tank(props, x, h / 2 + 1, z - d * 0.25);
    if (rng() > 0.6) P.dish(props, x - s * (d / 2 + 0.2), h * 0.7, z);
    for (let b = 1; b < Math.floor(h / 3); b += 2)
      P.balcony(props, x - s * (d / 2 + 0.45), 1.5 + b * 3, z + (rng() - 0.5) * w * 0.5, s > 0 ? -Math.PI / 2 : Math.PI / 2);
  };

  [-1, 1].forEach((s) => {
    const faceRy = s > 0 ? -Math.PI / 2 : Math.PI / 2;
    if (zone === 'block' || zone === 'cross') {
      // плотная уличная стена: 5 фасадов подряд
      let zc = -SEG / 2 + 4;
      for (let i = 0; i < 5; i++) {
        const w = 8 + rng() * 5, h = 10 + rng() * 14, d = 8 + rng() * 4;
        tower(s, s * (ROAD_HALF + 7 + d / 2), zc + w / 2, d, h, w);
        zc += w + 1.2;
        if (i === 2) {
          const kx = s * (ROAD_HALF + 3.6), kz = zc;
          P.kiosk(props, kx, kz, faceRy);
          signB.addUV(new THREE.PlaneGeometry(2.2, 1.1), signs.rect(Math.floor(rng() * 4)), [kx - s * 1.15, 2.2, kz], [0, faceRy, 0]);
          if (night) P.lightPool(glowB, kx - s * 1.6, kz, 0xffb066);
        }
      }
      // второй и третий ряды — город в глубину
      for (let i = 0; i < 3; i++) tower(s, s * (ROAD_HALF + 22 + rng() * 6), -SEG / 2 + 8 + i * 20 + rng() * 6, 10 + rng() * 8, 20 + rng() * 26, 10 + rng() * 6);
      for (let i = 0; i < 2; i++) tower(s, s * (ROAD_HALF + 38 + rng() * 8), -SEG / 2 + 14 + i * 30 + rng() * 8, 12 + rng() * 10, 30 + rng() * 34, 12 + rng() * 8);
      P.bench(props, s * (ROAD_HALF + 2.4), -SEG / 2 + 12, faceRy);
      P.bin(props, s * (ROAD_HALF + 2.4), -SEG / 2 + 14);
      P.roadSign(props, s * (ROAD_HALF + 0.9), -SEG / 2 + 4, rng() > 0.5 ? 'speed' : 'main', faceRy);
      for (let i = 0; i < 4; i++) P.tree(props, s * (ROAD_HALF + 3.2 + rng()), -SEG / 2 + rng() * SEG, rng, night);
      P.pedestrian(props, s * (ROAD_HALF + 1.8), -SEG / 2 + 20, faceRy + (rng() - 0.5), rng);
      if (rng() > 0.4) P.pedestrian(props, s * (ROAD_HALF + 2.2), -SEG / 2 + 40, faceRy + (rng() - 0.5), rng);
    } else if (zone === 'private') {
      for (let i = 0; i < 3; i++) P.house(props, s * (ROAD_HALF + 9 + rng() * 3), -SEG / 2 + 8 + i * 18 + rng() * 4, faceRy, rng);
      for (let i = 0; i < 5; i++) P.birch(props, s * (ROAD_HALF + 3.4 + rng() * 1.5), -SEG / 2 + rng() * SEG, rng);
      for (let i = 0; i < 2; i++) tower(s, s * (ROAD_HALF + 26 + rng() * 6), -SEG / 2 + 10 + i * 30, 10, 16 + rng() * 14, 10);
      P.bin(props, s * (ROAD_HALF + 2.2), -SEG / 2 + 20);
      P.playground(props, s * (ROAD_HALF + 6), -SEG / 2 + 30);
      P.parkedCar(props, s * (ROAD_HALF + 4.5), -SEG / 2 + 12, faceRy, rng);
      P.pedestrian(props, s * (ROAD_HALF + 1.9), -SEG / 2 + 26, faceRy, rng);
    } else if (zone === 'garage') {
      P.garageRow(props, s * (ROAD_HALF + 8), -SEG / 2 + 6, 6, faceRy);
      P.garageRow(props, s * (ROAD_HALF + 13), -SEG / 2 + 12, 5, faceRy);
      for (let i = 0; i < 4; i++) P.poplar(props, s * (ROAD_HALF + 3.4 + rng()), -SEG / 2 + rng() * SEG, rng);
      for (let i = 0; i < 2; i++) tower(s, s * (ROAD_HALF + 26 + rng() * 6), -SEG / 2 + 12 + i * 28, 12, 18 + rng() * 20, 12);
      P.roadSign(props, s * (ROAD_HALF + 0.9), -SEG / 2 + 10, 'speed', faceRy);
      P.container(props, s * (ROAD_HALF + 4.6), -SEG / 2 + 40, faceRy, rng);
      P.parkedCar(props, s * (ROAD_HALF + 4.4), -SEG / 2 + 20, faceRy, rng);
      P.parkedCar(props, s * (ROAD_HALF + 4.4), -SEG / 2 + 25, faceRy, rng);
    } else {
      P.warehouse(props, s * (ROAD_HALF + 12), -SEG / 2 + 14, faceRy);
      P.warehouse(props, s * (ROAD_HALF + 12), -SEG / 2 + 40, faceRy);
      for (let i = 0; i < 3; i++) P.poplar(props, s * (ROAD_HALF + 3.4), -SEG / 2 + 8 + i * 20, rng);
      for (let i = 0; i < 3; i++) tower(s, s * (ROAD_HALF + 30 + rng() * 8), -SEG / 2 + 6 + i * 20, 14, 22 + rng() * 26, 12);
      signB.addUV(new THREE.PlaneGeometry(6, 2.4), signs.rect(3), [s * (ROAD_HALF + 4), 5, -SEG / 2 + 28], [0, faceRy, 0]);
      P.signPost(props, s * (ROAD_HALF + 4), -SEG / 2 + 28, faceRy);
      P.container(props, s * (ROAD_HALF + 5), -SEG / 2 + 52, faceRy, rng);
    }
    for (let i = 0; i < 2; i++) P.pigeon(props, s * (ROAD_HALF + 1.6 + rng()), -SEG / 2 + rng() * SEG, rng);
    P.clutter(props, decalB, s, rng);
  });

  if (zone === 'cross') {
    const table = new THREE.Mesh(new THREE.BoxGeometry(ROAD_HALF * 2, 0.24, 4.6), new THREE.MeshStandardMaterial({ color: cfg.road, roughness: 1 }));
    table.position.y = 0.12; table.receiveShadow = true; g.add(table);
    const zm = new THREE.MeshBasicMaterial({ color: 0xe8e8e2 });
    for (let i = 0; i < 8; i++) {
      const st = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 4.2), zm);
      st.rotation.x = -Math.PI / 2; st.position.set(-6 + i * 1.72, 0.25, 0); g.add(st);
    }
    P.roadArrow(decalB, 1.75, 9); P.roadArrow(decalB, 5.25, 9);
    P.pedestrian(props, ROAD_HALF + 1.8, 2.5, -Math.PI / 2, rng);
    P.pedestrian(props, -ROAD_HALF - 1.8, -2.5, Math.PI / 2, rng);
  }

  const propsMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.85 });
  const atlasMat = new THREE.MeshStandardMaterial({
    map: atlas.map, emissiveMap: atlas.emissive, emissive: 0xffffff,
    emissiveIntensity: night ? 0.85 : 0, roughness: 0.9,
  });
  const signMat = new THREE.MeshBasicMaterial({ map: signs.map });
  const bulbMat = new THREE.MeshStandardMaterial({ color: 0xfff2c0, emissive: 0xffd98a, emissiveIntensity: night ? 2.4 : 0.15 });
  const glowMat = new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, opacity: 0.32, blending: THREE.AdditiveBlending, depthWrite: false });
  const decalMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, polygonOffset: true, polygonOffsetFactor: -2 });
  const sideMat = new THREE.MeshStandardMaterial({ map: sidewalkTex(), roughness: 0.95 });

  const pm = props.build(propsMat); if (pm) g.add(pm);
  const am = atlasB.build(atlasMat); if (am) g.add(am);
  const sm = signB.build(signMat, false); if (sm) g.add(sm);
  const bm = bulbB.build(bulbMat, false); if (bm) g.add(bm);
  const gm = glowB.build(glowMat, false); if (gm) g.add(gm);
  const dm = decalB.build(decalMat, false); if (dm) g.add(dm);
  const sdm = sideB.build(sideMat); if (sdm) g.add(sdm);

  if (cfg.id === 1) {
    const wireMat = new THREE.LineBasicMaterial({ color: 0x22262c });
    [-3.5, 3.5].forEach((x) => {
      const pts = [new THREE.Vector3(x, 6.6, -SEG / 2), new THREE.Vector3(x, 6.6, SEG / 2)];
      g.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), wireMat));
    });
  }
  return g;
}

export function buildStop(cfg, name) {
  const g = new THREE.Group();
  const frame = new THREE.MeshStandardMaterial({ color: 0x2b6cb0, roughness: 0.5, metalness: 0.4 });
  const glass = new THREE.MeshStandardMaterial({ color: 0x9fc4dd, transparent: true, opacity: 0.35, roughness: 0.1, metalness: 0.6 });
  const roof = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.15, 1.8), frame); roof.position.y = 2.6; roof.castShadow = true; g.add(roof);
  const back = new THREE.Mesh(new THREE.BoxGeometry(4.4, 2.2, 0.08), glass); back.position.set(0, 1.4, 0.85); g.add(back);
  [-2.1, 2.1].forEach((x) => { const p = new THREE.Mesh(new THREE.BoxGeometry(0.12, 2.6, 0.12), frame); p.position.set(x, 1.3, 0.8); g.add(p); });
  const bench = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.12, 0.5), new THREE.MeshStandardMaterial({ color: 0x8a6a44 })); bench.position.set(0, 0.75, 0.5); g.add(bench);
  const ad = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 1.7), new THREE.MeshBasicMaterial({ map: textTex('ad_' + name, 'ПАЗик — наш выбор!', { w: 384, h: 540, bg: '#fb8500', fg: '#20242c', border: '#20242c', font: '900 52px Rubik' }) }));
  ad.position.set(-1.5, 1.5, 0.78); ad.rotation.y = Math.PI; g.add(ad);
  const bin = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.26, 0.7, 10), new THREE.MeshStandardMaterial({ color: 0x3f5a44 })); bin.position.set(2.5, 0.35, 0.4); g.add(bin);
  const sign = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 0.5), new THREE.MeshBasicMaterial({ map: textTex('stop_' + name, name, { w: 512, h: 170, bg: '#2b6cb0', fg: '#fff', border: '#ffb703', font: '700 56px Rubik' }) }));
  sign.position.set(0, 2.95, 0); sign.rotation.y = Math.PI; g.add(sign);
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 3.2, 8), frame); pole.position.set(2.6, 1.6, -0.6); g.add(pole);
  const flag = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 0.7), new THREE.MeshBasicMaterial({ map: textTex('busflag', 'А', { w: 128, h: 128, bg: '#ffb703', fg: '#20242c', border: '#20242c', font: '900 84px "Russo One"' }) }));
  flag.position.set(2.6, 3.3, -0.6); flag.rotation.y = Math.PI; g.add(flag);
  const zm = new THREE.MeshBasicMaterial({ color: 0xe8e8e2 });
  for (let i = 0; i < 7; i++) {
    const stripe = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 3.4), zm);
    stripe.rotation.x = -Math.PI / 2; stripe.position.set(-5.4 + i * 1.8, 0.02, -8);
    g.add(stripe);
  }
  // голуби у павильона
  const pb = new Batch(); const rnd = mulberry32(name.length * 31);
  for (let i = 0; i < 4; i++) P.pigeon(pb, -1.5 + rnd() * 3.5, -1.6 - rnd() * 1.5, rnd);
  const pm = pb.build(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.9 }), false);
  if (pm) g.add(pm);
  return g;
}

export function buildCar(night, van = false) {
  const g = new THREE.Group();
  const depth = van ? 4.2 : 3.4;
  const colors = [0xc0392b, 0x2980b9, 0x27ae60, 0x8e44ad, 0xd35400, 0x7f8c8d, 0xf1c40f];
  const paint = van ? 0xe8e4da : colors[Math.floor(Math.random() * colors.length)];
  const body = new Batch(), glassB = new Batch(), lightB = new Batch();
  body.add(new THREE.BoxGeometry(1.8, van ? 1.7 : 1.0, depth), paint, [0, van ? 1.2 : 0.8, 0]);
  body.add(new THREE.BoxGeometry(1.84, 0.2, 0.15), 0x23262b, [0, 0.45, -depth / 2]);
  body.add(new THREE.BoxGeometry(1.84, 0.2, 0.15), 0x23262b, [0, 0.45, depth / 2]);
  [-0.95, 0.95].forEach((x) => body.add(new THREE.BoxGeometry(0.06, 0.14, 0.1), 0x23262b, [x, 1.25, -depth / 2 + 0.5]));
  [[-0.9, -1.1], [0.9, -1.1], [-0.9, 1.1], [0.9, 1.1]].forEach(([x, z]) =>
    body.add(new THREE.CylinderGeometry(0.34, 0.34, 0.25, 12), 0x141414, [x, 0.34, z], [0, 0, Math.PI / 2]));
  if (van) glassB.add(new THREE.BoxGeometry(1.82, 0.5, 1.0), 0x1c2b3a, [0, 1.7, -1.4]);
  else glassB.add(new THREE.BoxGeometry(1.6, 0.65, 1.8), 0x1c2b3a, [0, 1.6, 0.1]);
  [-0.6, 0.6].forEach((x) => {
    lightB.add(new THREE.BoxGeometry(0.28, 0.16, 0.06), 0xfff2c0, [x, 0.8, -depth / 2 - 0.02]);
    lightB.add(new THREE.BoxGeometry(0.28, 0.16, 0.06), 0x7a1010, [x, 0.8, depth / 2 + 0.02]);
  });
  const bm = body.build(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.4, metalness: 0.3 }));
  const gm = glassB.build(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.15, metalness: 0.8 }));
  const lm = lightB.build(new THREE.MeshStandardMaterial({ vertexColors: true, emissive: 0xffffff, emissiveIntensity: night ? 1.6 : 0.4 }), false);
  g.add(bm, gm, lm);
  if (night) [-0.6, 0.6].forEach((x) => {
    const hg = new THREE.Sprite(new THREE.SpriteMaterial({ map: softDot(), color: 0xffe9a0, transparent: true, opacity: 0.5, depthWrite: false, blending: THREE.AdditiveBlending }));
    hg.scale.set(1, 1, 1); hg.position.set(x, 0.8, -depth / 2 - 0.1); g.add(hg);
  });
  g.userData.halfW = 0.95; g.userData.halfL = van ? 2.15 : 1.75;
  return g;
}

export function buildPothole() {
  const m = new THREE.Mesh(new THREE.CircleGeometry(0.95, 18), new THREE.MeshBasicMaterial({ color: 0x101215 }));
  m.rotation.x = -Math.PI / 2; m.position.y = 0.02; m.scale.x = 1.3;
  return m;
}
export function buildCone() {
  const g = new THREE.Group();
  const c = new THREE.Mesh(new THREE.ConeGeometry(0.26, 0.72, 12), new THREE.MeshStandardMaterial({ color: 0xff6a00, roughness: 0.6 }));
  c.position.y = 0.36; c.castShadow = true; g.add(c);
  const band = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.22, 0.12, 12), new THREE.MeshStandardMaterial({ color: 0xffffff }));
  band.position.y = 0.4; g.add(band);
  g.userData.halfW = 0.3; g.userData.halfL = 0.3;
  return g;
}

export class Particles {
  constructor(scene, count = 220) {
    this.count = count;
    this.pos = new Float32Array(count * 3);
    this.col = new Float32Array(count * 3);
    this.size = new Float32Array(count);
    this.life = new Float32Array(count);
    this.vel = new Float32Array(count * 3);
    this.grav = new Float32Array(count);
    this.drag = new Float32Array(count);
    this.maxLife = new Float32Array(count);
    this.cursor = 0;
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(this.pos, 3));
    geo.setAttribute('aColor', new THREE.BufferAttribute(this.col, 3));
    geo.setAttribute('aSize', new THREE.BufferAttribute(this.size, 1));
    geo.setAttribute('aLife', new THREE.BufferAttribute(this.life, 1));
    const mat = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      uniforms: { uMap: { value: softDot() } },
      vertexShader: `
        attribute vec3 aColor; attribute float aSize; attribute float aLife;
        varying vec3 vC; varying float vL;
        void main(){
          vC = aColor; vL = aLife;
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = aSize * (240.0 / max(1.0, -mv.z));
          gl_Position = projectionMatrix * mv;
        }`,
      fragmentShader: `
        uniform sampler2D uMap; varying vec3 vC; varying float vL;
        void main(){
          vec4 t = texture2D(uMap, gl_PointCoord);
          gl_FragColor = vec4(vC, t.a * vL);
        }`,
    });
    this.points = new THREE.Points(geo, mat);
    this.points.frustumCulled = false;
    scene.add(this.points);
  }
  spawn(x, y, z, vx, vy, vz, color, size, life, grav = 0, drag = 0) {
    const i = this.cursor; this.cursor = (this.cursor + 1) % this.count;
    this.pos.set([x, y, z], i * 3);
    this.vel.set([vx, vy, vz], i * 3);
    this.col.set(color, i * 3);
    this.size[i] = size; this.life[i] = 1; this.maxLife[i] = life;
    this.grav[i] = grav; this.drag[i] = drag;
  }
  burst(x, y, z, n, color, speed = 4, size = 0.5, life = 0.6, grav = -9) {
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2, b = Math.random() * Math.PI - Math.PI / 2;
      const s = speed * (0.4 + Math.random() * 0.6);
      this.spawn(x, y, z, Math.cos(a) * Math.cos(b) * s, Math.sin(b) * s + 2, Math.sin(a) * Math.cos(b) * s, color, size * (0.6 + Math.random() * 0.8), life * (0.6 + Math.random() * 0.8), grav, 1.5);
    }
  }
  update(dt) {
    for (let i = 0; i < this.count; i++) {
      if (this.life[i] <= 0) continue;
      this.life[i] -= dt / this.maxLife[i];
      if (this.life[i] <= 0) { this.life[i] = 0; this.size[i] = 0; continue; }
      const j = i * 3;
      this.vel[j + 1] += this.grav[i] * dt;
      const dr = 1 - this.drag[i] * dt;
      this.vel[j] *= dr; this.vel[j + 1] *= dr; this.vel[j + 2] *= dr;
      this.pos[j] += this.vel[j] * dt; this.pos[j + 1] += this.vel[j + 1] * dt; this.pos[j + 2] += this.vel[j + 2] * dt;
    }
    const g = this.points.geometry;
    g.attributes.position.needsUpdate = true;
    g.attributes.aLife.needsUpdate = true;
    g.attributes.aSize.needsUpdate = true;
    g.attributes.aColor.needsUpdate = true;
  }
}

export function makeClouds(scene, night) {
  const tex = cloudTex();
  const clouds = [];
  for (let i = 0; i < 7; i++) {
    const m = new THREE.SpriteMaterial({ map: tex, transparent: true, opacity: night ? 0.28 : 0.75, depthWrite: false, color: night ? 0xffb08a : 0xffffff });
    const s = new THREE.Sprite(m);
    s.scale.set(60 + Math.random() * 50, 24 + Math.random() * 16, 1);
    s.position.set(rand(-160, 160), 55 + Math.random() * 40, -rand(60, 320));
    scene.add(s); clouds.push(s);
  }
  return clouds;
}

export function placeLandmarks(scene, level) {
  return level.landmarks.map((lm) => {
    const g = buildLandmark(lm.key, level.night);
    const x = lm.side === 0 ? 0 : lm.side * (ROAD_HALF + 13);
    g.position.set(x, 0, lm.z);
      if (lm.side !== 0) g.rotation.y = lm.side > 0 ? Math.PI / 2 : -Math.PI / 2;
    scene.add(g);
    const label = new THREE.Sprite(new THREE.SpriteMaterial({
      map: textTex('lbl_' + lm.key, `${lm.emoji} ${lm.name}`, { w: 768, h: 160, bg: '#f6ecd9', fg: '#20242c', border: '#fb8500', font: '700 62px Rubik' }),
      transparent: true, depthWrite: false,
    }));
    label.scale.set(9, 1.9, 1);
    label.position.set(x, (g.userData.labelY || 8) + 2, lm.z);
    scene.add(label);
    return { ...lm, group: g, label, found: false };
  });
}
