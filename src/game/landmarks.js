import * as THREE from 'three';
import { textTex } from './textures';
import { Batch, P } from './citykit';
import { M } from './micro';
import { mulberry32 } from './math';

const Mstd = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.7, ...o });
const box = (w, h, d, m) => { const x = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); x.castShadow = true; return x; };
const cyl = (rt, rb, h, m, seg = 16) => { const x = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), m); x.castShadow = true; return x; };
const sph = (r, m, seg = 18) => { const x = new THREE.Mesh(new THREE.SphereGeometry(r, seg, seg), m); x.castShadow = true; return x; };

const microMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.85 });
const lightMat = new THREE.MeshBasicMaterial({ vertexColors: true });

function onionDome(r, gold) {
  const g = new THREE.Group();
  const body = sph(r, gold); body.scale.y = 1.25; g.add(body);
  const tip = cyl(0.02, r * 0.28, r * 0.9, gold, 8); tip.position.y = r * 1.5; g.add(tip);
  const crossM = Mstd(0xffd76a, { emissive: 0x664400, emissiveIntensity: 0.4, metalness: 0.8, roughness: 0.25 });
  const c1 = box(0.05, r * 0.7, 0.05, crossM); c1.position.y = r * 2.1; g.add(c1);
  const c2 = box(r * 0.4, 0.05, 0.05, crossM); c2.position.y = r * 2.2; g.add(c2);
  return g;
}

/** добавляет микробатчи в группу */
function dress(g, mb, lb) {
  const m = mb.build(microMat); if (m) g.add(m);
  const l = lb.build(lightMat, false); if (l) { l.castShadow = false; g.add(l); }
}

const builders = {
  cathedral(night) {
    const g = new THREE.Group();
    const white = Mstd(0xf3efe4), gold = Mstd(0xe8b83a, { metalness: 0.85, roughness: 0.25, emissive: 0x553300, emissiveIntensity: night ? 0.5 : 0.15 });
    const base = box(12, 7, 12, white); base.position.y = 3.5; g.add(base);
    const wing1 = box(16, 4.5, 7, white); wing1.position.y = 2.25; g.add(wing1);
    const wing2 = box(7, 4.5, 16, white); wing2.position.y = 2.25; g.add(wing2);
    const drum = cyl(3, 3.2, 3.4, white, 20); drum.position.y = 8.6; g.add(drum);
    const main = onionDome(3.1, gold); main.position.y = 11.4; g.add(main);
    [[-4.6, -4.6], [4.6, -4.6], [-4.6, 4.6], [4.6, 4.6]].forEach(([x, z]) => {
      const d = cyl(1.2, 1.3, 2.2, white, 14); d.position.set(x, 7.6, z); g.add(d);
      const o = onionDome(1.3, gold); o.position.set(x, 9.2, z); g.add(o);
    });
    const winM = Mstd(0x2a3a52, { emissive: 0xffcf7a, emissiveIntensity: night ? 1.4 : 0 });
    for (let i = -2; i <= 2; i++) { const w = box(0.9, 2.4, 0.1, winM); w.position.set(i * 2.2, 3.4, -6.06); g.add(w); }
    const plaza = cyl(11, 11, 0.2, Mstd(0xb9b2a2), 24); plaza.position.y = 0.1; g.add(plaza);

    const mb = new Batch(), lb = new Batch(), rnd = mulberry32(11);
    M.paving(mb, 0, -13, 20, 8);
    M.steps(mb, 0, -8.6, 8, 3);
    M.flowers(mb, -7, -12, 4, 2, rnd); M.flowers(mb, 7, -12, 4, 2, rnd);
    M.hedge(mb, -10, -10, 6, Math.PI / 2); M.hedge(mb, 10, -10, 6, Math.PI / 2);
    M.lampVintage(mb, lb, -6, -15); M.lampVintage(mb, lb, 6, -15);
    M.bollardChain(mb, -9, -17, 9, -17, 8);
    M.stele(mb, lb, -3.5, -16, 0);
    P.bench(mb, -8, -14, 0); P.bench(mb, 8, -14, 0); P.bin(mb, 9.2, -14);
    M.planter(mb, -2.5, -9.5, rnd); M.planter(mb, 2.5, -9.5, rnd);
    M.pigeons(mb, 10, 0, -13, rnd);
    M.photoPerson(mb, 3, -13.5, Math.PI, rnd); M.photoPerson(mb, -4, -12, 0.4, rnd);
    P.pedestrian(mb, 1.5, -14.5, Math.PI, rnd); P.pedestrian(mb, -1.5, -15, Math.PI, rnd);
    P.tree(mb, -12, -6, rnd, night); P.tree(mb, 12, -6, rnd, night);
    M.cart(mb, lb, 10.5, -12, -Math.PI / 2);
    dress(g, mb, lb);
    g.userData.labelY = 16; return g;
  },
  fortress(night) {
    const g = new THREE.Group();
    const brick = Mstd(0x9e3b2c), white = Mstd(0xf0ead8), roof = Mstd(0x3f5a44);
    const wallL = box(6, 5, 2.4, brick); wallL.position.set(-5, 2.5, 0); g.add(wallL);
    const wallR = wallL.clone(); wallR.position.x = 5; g.add(wallR);
    const top = box(16, 1.6, 2.6, brick); top.position.y = 5.8; g.add(top);
    const arch = box(4.4, 4.4, 2.5, Mstd(0x1c1712)); arch.position.y = 2.2; g.add(arch);
    const archTop = cyl(2.2, 2.2, 2.5, Mstd(0x1c1712), 20); archTop.rotation.x = Math.PI / 2; archTop.position.y = 4.4; g.add(archTop);
    const trim = box(16.4, 0.5, 2.8, white); trim.position.y = 6.8; g.add(trim);
    [-8, 8].forEach((x) => {
      const t = box(3, 7.5, 3, brick); t.position.set(x, 3.75, 0); g.add(t);
      const r = cyl(0.1, 2.3, 2.6, roof, 4); r.position.set(x, 8.8, 0); r.rotation.y = Math.PI / 4; g.add(r);
    });
    const flag = box(1.4, 0.8, 0.05, Mstd(0xd62828)); flag.position.set(0, 8.2, 0); g.add(flag);
    const pole = cyl(0.05, 0.05, 2, white); pole.position.set(-0.7, 7.6, 0); g.add(pole);

    const mb = new Batch(), lb = new Batch(), rnd = mulberry32(22);
    M.paving(mb, 0, -8, 22, 10, 0x8d8578);
    M.cannon(mb, -6, -6, 0.3); M.cannon(mb, 6, -6, -0.3);
    M.flagPole(mb, -10, -4); M.flagPole(mb, 10, -4);
    M.lampVintage(mb, lb, -4, -11); M.lampVintage(mb, lb, 4, -11);
    M.stele(mb, lb, 0, -12, 0);
    M.bollardChain(mb, -10, -13, 10, -13, 10);
    P.bench(mb, -8, -10, 0); P.bench(mb, 8, -10, 0); P.bin(mb, 9, -10);
    M.pigeons(mb, 8, 0, -8, rnd);
    M.photoPerson(mb, 2, -9, Math.PI, rnd); P.pedestrian(mb, -2.5, -9.5, Math.PI, rnd);
    M.kid(mb, -1.5, -8.5, rnd);
    M.posterStand(mb, lb, 11, -8, -Math.PI / 2);
    P.tree(mb, -13, -2, rnd, night); P.tree(mb, 13, -2, rnd, night);
    dress(g, mb, lb);
    g.userData.labelY = 10.5; return g;
  },
  lyuba(night) {
    const g = new THREE.Group();
    const bronze = Mstd(0x6e5a3a, { metalness: 0.75, roughness: 0.4 });
    const ped = cyl(1.6, 1.8, 0.5, Mstd(0x8d8578), 18); ped.position.y = 0.25; g.add(ped);
    const bench = box(2.6, 0.18, 0.8, bronze); bench.position.y = 1.0; g.add(bench);
    const back = box(2.6, 0.7, 0.12, bronze); back.position.set(0, 1.5, 0.4); g.add(back);
    [-1.1, 1.1].forEach((x) => { const leg = box(0.12, 0.6, 0.7, bronze); leg.position.set(x, 0.7, 0); g.add(leg); });
    const torso = cyl(0.28, 0.4, 1.0, bronze, 12); torso.position.set(-0.3, 1.65, 0); g.add(torso);
    const head = sph(0.24, bronze); head.position.set(-0.3, 2.35, 0); g.add(head);
    const legs = box(0.7, 0.22, 0.3, bronze); legs.position.set(0.15, 1.15, -0.15); g.add(legs);
    const umbrella = cyl(0.02, 0.85, 0.5, bronze, 12); umbrella.position.set(0.55, 2.75, 0); g.add(umbrella);
    const stick = cyl(0.03, 0.03, 1.4, bronze); stick.position.set(0.55, 2.0, 0); g.add(stick);

    const mb = new Batch(), lb = new Batch(), rnd = mulberry32(33);
    M.paving(mb, 0, -4, 10, 8);
    M.flowers(mb, -3.5, -3, 2.5, 1.6, rnd); M.flowers(mb, 3.5, -3, 2.5, 1.6, rnd);
    M.hedge(mb, 0, 2.5, 8, 0);
    M.lampVintage(mb, lb, -4, -6); M.lampVintage(mb, lb, 4, -6);
    M.bollardChain(mb, -4.5, -7.5, 4.5, -7.5, 6);
    M.pigeons(mb, 8, 0, -4, rnd);
    M.photoPerson(mb, 1.8, -4.5, Math.PI, rnd); M.photoPerson(mb, -2.2, -3.5, 0.6, rnd);
    M.kid(mb, 0.5, -5.5, rnd);
    P.bench(mb, -4, -1.5, Math.PI / 2); P.bin(mb, 4.4, -1.5);
    M.cart(mb, lb, 5, -5, -Math.PI / 2);
    M.balloonBunch(mb, lb, -5, -5, rnd);
    P.tree(mb, -6, 1, rnd, night); P.tree(mb, 6, 1, rnd, night);
    dress(g, mb, lb);
    g.userData.labelY = 4.2; return g;
  },
  stepanych(night) {
    const g = new THREE.Group();
    const bronze = Mstd(0x5f6e5a, { metalness: 0.7, roughness: 0.45 });
    const ring = cyl(1.1, 1.1, 0.16, Mstd(0x3a3f45), 22); ring.position.y = 0.08; g.add(ring);
    const hole = cyl(0.85, 0.85, 0.18, Mstd(0x0c0e10), 22); hole.position.y = 0.1; g.add(hole);
    const torso = cyl(0.34, 0.42, 0.9, bronze, 12); torso.position.y = 0.6; g.add(torso);
    const head = sph(0.26, bronze); head.position.y = 1.25; g.add(head);
    const cap = sph(0.28, Mstd(0xd97b29, { metalness: 0.4 })); cap.scale.y = 0.55; cap.position.y = 1.42; g.add(cap);
    const arm = cyl(0.09, 0.09, 0.8, bronze); arm.rotation.z = -0.9; arm.position.set(0.5, 1.0, 0); g.add(arm);
    const wrench = box(0.12, 0.7, 0.08, Mstd(0x8a8f96, { metalness: 0.9, roughness: 0.3 })); wrench.position.set(0.85, 1.35, 0); g.add(wrench);

    const mb = new Batch(), lb = new Batch(), rnd = mulberry32(44);
    M.manholeCover(mb, 1.4, 0.4);
    M.toolbox(mb, -1.6, -0.6); M.pipes(mb, -2.6, 1.2); M.dirt(mb, 2.2, 1.4); M.shovel(mb, 2.6, 1.0);
    M.barrierTape(mb, lb, -2.2, 2.2, -1.8);
    M.van(mb, 0, 4.5, 0);
    M.worker(mb, -1.2, 1.8, rnd); M.worker(mb, 1.6, -1.2, rnd);
    M.pigeons(mb, 4, 0, -3, rnd);
    M.photoPerson(mb, 0.5, -3.5, Math.PI, rnd);
    P.bin(mb, 3.4, -2.5);
    M.posterStand(mb, lb, -3.6, -2.5, Math.PI / 2);
    dress(g, mb, lb);
    g.userData.labelY = 2.6; return g;
  },
  theatre(night) {
    const g = new THREE.Group();
    const stone = Mstd(0xcfc6b4);
    const body = box(22, 8, 10, stone); body.position.y = 4; g.add(body);
    const glassM = Mstd(0x24344c, { emissive: 0xffd98a, emissiveIntensity: night ? 1.1 : 0.05, metalness: 0.6, roughness: 0.2 });
    const front = box(18, 6.4, 0.3, glassM); front.position.set(0, 3.8, -5.1); g.add(front);
    for (let i = -4; i <= 4; i++) { const c = box(0.5, 7, 0.6, stone); c.position.set(i * 2.2, 3.5, -5.3); g.add(c); }
    const roofline = box(23, 0.8, 11, Mstd(0x8f8676)); roofline.position.y = 8.4; g.add(roofline);
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(8, 1.4), new THREE.MeshBasicMaterial({ map: textTex('theatre', 'ДРАМА', { bg: '#20242c', fg: '#ffb703', border: '#ffb703', font: '900 72px "Russo One"' }) }));
    sign.position.set(0, 7.4, -5.45); sign.rotation.y = Math.PI; g.add(sign);

    const mb = new Batch(), lb = new Batch(), rnd = mulberry32(55);
    M.paving(mb, 0, -11, 26, 10);
    M.fountain(mb, lb, 0, -12);
    M.flowers(mb, -9, -10, 4, 2, rnd); M.flowers(mb, 9, -10, 4, 2, rnd);
    M.lampVintage(mb, lb, -7, -15); M.lampVintage(mb, lb, 7, -15);
    M.posterStand(mb, lb, -12, -8, Math.PI / 2); M.posterStand(mb, lb, 12, -8, -Math.PI / 2);
    M.garland(mb, lb, -10, 10, -6.2, 6.5);
    P.bench(mb, -6, -14, 0); P.bench(mb, 6, -14, 0); P.bin(mb, 7.2, -14);
    M.planter(mb, -3, -7, rnd); M.planter(mb, 3, -7, rnd);
    M.pigeons(mb, 12, 0, -9, rnd);
    M.photoPerson(mb, 4, -10, Math.PI, rnd); P.pedestrian(mb, -4, -10.5, Math.PI, rnd);
    P.pedestrian(mb, -3, -11, Math.PI, rnd); M.kid(mb, -2.4, -10.6, rnd);
    // красная дорожка к входу
    mb.add(new THREE.BoxGeometry(3, 0.05, 5), 0x8a1f2b, [0, 0.14, -7.5]);
    M.cart(mb, lb, 13, -12, -Math.PI / 2);
    P.tree(mb, -14, -4, rnd, night); P.tree(mb, 14, -4, rnd, night);
    dress(g, mb, lb);
    g.userData.labelY = 10.5; return g;
  },
  river(night) {
    const g = new THREE.Group();
    const white = Mstd(0xefe9da);
    const body = box(14, 5, 8, white); body.position.y = 2.5; g.add(body);
    for (let i = -3; i <= 3; i++) { const c = cyl(0.3, 0.3, 4.4, white, 10); c.position.set(i * 1.9, 2.2, -4.3); g.add(c); }
    const tower = box(3, 6, 3, white); tower.position.y = 8; g.add(tower);
    const spire = cyl(0.05, 0.9, 7, Mstd(0xd8d2c2), 10); spire.position.y = 14.5; g.add(spire);
    const star = sph(0.35, Mstd(0xe8b83a, { emissive: 0xaa6600, emissiveIntensity: night ? 1.5 : 0.3, metalness: 0.8 })); star.position.y = 18.2; g.add(star);
    const winM = Mstd(0x2a3a52, { emissive: 0xffcf7a, emissiveIntensity: night ? 1.2 : 0 });
    for (let i = -2; i <= 2; i++) { const w = box(1.2, 2, 0.1, winM); w.position.set(i * 2.4, 2.6, -4.06); g.add(w); }

    const mb = new Batch(), lb = new Batch(), rnd = mulberry32(66);
    M.paving(mb, 0, -8, 20, 6);
    // причал и вода
    mb.add(new THREE.BoxGeometry(20, 0.3, 6), 0x8a6a44, [0, 0.15, -13]);
    for (let i = -4; i <= 4; i++) mb.add(new THREE.BoxGeometry(0.12, 0.32, 6), 0x6b4a3a, [i * 2.2, 0.16, -13]);
    lb.add(new THREE.BoxGeometry(30, 0.1, 14), 0x2a5f8a, [0, 0.02, -21]);
    M.boat(mb, -5, -19, 0.2); M.boat(mb, 6, -20, -0.3);
    [-8, -3, 3, 8].forEach((x) => { mb.add(new THREE.CylinderGeometry(0.22, 0.28, 0.6, 10), 0x2b2f36, [x, 0.4, -11]); });
    M.lifeRing(mb, -6.5, -10.5); M.lifeRing(mb, 6.5, -10.5);
    M.crates(mb, 8, -8, rnd); M.crates(mb, -8.5, -7.5, rnd);
    M.railing(mb, -10, 10, -10.2);
    M.lampVintage(mb, lb, -5, -8); M.lampVintage(mb, lb, 5, -8);
    M.seagulls(mb, 6, 0, -18, rnd);
    M.fisher(mb, 2, -12.5, Math.PI, rnd); M.fisher(mb, -2.5, -12.5, Math.PI, rnd);
    P.bench(mb, -4, -6.5, 0); P.bench(mb, 4, -6.5, 0); P.bin(mb, 5.2, -6.5);
    M.pigeons(mb, 6, 0, -7, rnd);
    M.flagPole(mb, 9.5, -5);
    dress(g, mb, lb);
    g.userData.labelY = 19.5; return g;
  },
  sphere(night) {
    const g = new THREE.Group();
    const ped = cyl(1.6, 2.2, 2.4, Mstd(0x8d8578), 18); ped.position.y = 1.2; g.add(ped);
    const ball = sph(2.4, Mstd(0xe8b83a, { metalness: 0.9, roughness: 0.2, emissive: 0x664400, emissiveIntensity: night ? 0.7 : 0.2 }));
    ball.position.y = 4.8; g.add(ball);
    const water = new THREE.Mesh(new THREE.PlaneGeometry(26, 14), Mstd(0x2a5f8a, { metalness: 0.7, roughness: 0.15 }));
    water.rotation.x = -Math.PI / 2; water.position.set(6, 0.05, 6); g.add(water);

    const mb = new Batch(), lb = new Batch(), rnd = mulberry32(77);
    M.paving(mb, 0, -6, 16, 8);
    M.railing(mb, -8, 8, -9.5);
    M.steps(mb, 0, -10.5, 6, 3);
    M.flowers(mb, -6, -5, 3, 1.6, rnd); M.flowers(mb, 6, -5, 3, 1.6, rnd);
    M.lampVintage(mb, lb, -4, -8); M.lampVintage(mb, lb, 4, -8);
    P.bench(mb, -3, -7.5, 0); P.bench(mb, 3, -7.5, 0); P.bin(mb, 4.2, -7.5);
    M.balloonBunch(mb, lb, -6.5, -7.5, rnd);
    M.cart(mb, lb, 7, -7, -Math.PI / 2);
    M.pigeons(mb, 8, 0, -6, rnd);
    M.photoPerson(mb, 1.5, -6, Math.PI, rnd); M.photoPerson(mb, -1.8, -5.5, 0.3, rnd);
    M.kid(mb, 0.6, -7, rnd);
    M.buoys(mb, lb, -6, 4, 4);
    M.seagulls(mb, 4, 4, 4, rnd);
    dress(g, mb, lb);
    g.userData.labelY = 8.5; return g;
  },
  circus(night) {
    const g = new THREE.Group();
    const body = cyl(9, 9, 6, Mstd(0xd9cfc0), 26); body.position.y = 3; g.add(body);
    const dome = sph(9, Mstd(0x3f7fbf, { metalness: 0.4, roughness: 0.4 })); dome.scale.y = 0.45; dome.position.y = 6; g.add(dome);
    const ring = cyl(9.3, 9.3, 0.8, Mstd(0xd62828), 26); ring.position.y = 6; g.add(ring);
    const entrance = box(6, 4, 3, Mstd(0xf0ead8)); entrance.position.set(0, 2, -9); g.add(entrance);
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(5, 1.2), new THREE.MeshBasicMaterial({ map: textTex('circus', 'ЦИРК', { bg: '#d62828', fg: '#fff', border: '#ffb703', font: '900 72px "Russo One"' }) }));
    sign.position.set(0, 4.6, -10.6); sign.rotation.y = Math.PI; g.add(sign);
    const glow = Mstd(0xffd98a, { emissive: 0xffcf7a, emissiveIntensity: night ? 1.6 : 0 });
    for (let i = 0; i < 10; i++) { const a = (i / 10) * Math.PI * 2; const l = sph(0.18, glow); l.position.set(Math.cos(a) * 9.35, 6, Math.sin(a) * 9.35); g.add(l); }

    const mb = new Batch(), lb = new Batch(), rnd = mulberry32(88);
    M.paving(mb, 0, -14, 22, 8);
    M.garland(mb, lb, -10, 10, -12, 5);
    M.garland(mb, lb, -8, 8, -16, 4.2);
    M.posterStand(mb, lb, -6, -13, 0); M.posterStand(mb, lb, 6, -13, 0);
    M.balloonBunch(mb, lb, -3, -15, rnd); M.balloonBunch(mb, lb, 4, -16, rnd);
    M.cart(mb, lb, 8.5, -14, -Math.PI / 2); M.cart(mb, lb, -8.5, -14, Math.PI / 2);
    M.flowers(mb, -10, -10, 3, 1.6, rnd); M.flowers(mb, 10, -10, 3, 1.6, rnd);
    M.lampVintage(mb, lb, -5, -17); M.lampVintage(mb, lb, 5, -17);
    P.bench(mb, -7, -16, 0); P.bench(mb, 7, -16, 0); P.bin(mb, 8.2, -16);
    M.pigeons(mb, 10, 0, -14, rnd);
    M.photoPerson(mb, 2, -13, Math.PI, rnd); P.pedestrian(mb, -2, -13.5, Math.PI, rnd);
    M.kid(mb, -1.2, -12.6, rnd); M.kid(mb, 1.2, -14.5, rnd);
    M.planter(mb, -2.5, -11, rnd); M.planter(mb, 2.5, -11, rnd);
    dress(g, mb, lb);
    g.userData.labelY = 11.5; return g;
  },
  billboard(night) {
    const g = new THREE.Group();
    const pole = cyl(0.3, 0.35, 8, Mstd(0x5a6068), 10); pole.position.y = 4; g.add(pole);
    const panel = new THREE.Mesh(new THREE.PlaneGeometry(12, 5), new THREE.MeshBasicMaterial({ map: textTex('garden', 'ОМСК — ГОРОД-САД', { w: 1024, h: 420, bg: '#1f7a3d', fg: '#f6ecd9', border: '#ffb703', font: '900 110px "Russo One"' }) }));
    panel.position.y = 10; panel.rotation.y = Math.PI; g.add(panel);
    const frame = box(12.4, 5.4, 0.3, Mstd(0x2b2f36)); frame.position.set(0, 10, 0.2); g.add(frame);

    const mb = new Batch(), lb = new Batch(), rnd = mulberry32(99);
    M.ladder(mb, 4, 1.2, 0);
    M.buckets(mb, 3, 2.2, rnd);
    M.van(mb, -4, 4, 0.4);
    M.flowers(mb, 0, -3, 8, 2, rnd);
    M.hedge(mb, 0, -4.6, 10, 0);
    P.bench(mb, -5, -3, 0); P.bin(mb, -3.8, -3);
    M.pigeons(mb, 5, 0, -2, rnd);
    M.worker(mb, 2.5, 1.5, rnd);
    M.planter(mb, 6, -2.5, rnd);
    dress(g, mb, lb);
    g.userData.labelY = 14; return g;
  },
  bridge(night) {
    const g = new THREE.Group();
    const red = Mstd(0xd62828, { emissive: 0x550000, emissiveIntensity: night ? 0.6 : 0.1, metalness: 0.3, roughness: 0.5 });
    const deck = box(60, 1.2, 8, Mstd(0x4a4f57)); deck.position.y = 12; g.add(deck);
    const rail = box(60, 0.8, 0.3, red); rail.position.set(0, 13, -4); g.add(rail);
    const rail2 = rail.clone(); rail2.position.z = 4; g.add(rail2);
    [-9.5, 9.5].forEach((x) => {
      const legA = box(1.4, 26, 1.4, red); legA.position.set(x - 1.6, 13, 0); legA.rotation.z = 0.12; g.add(legA);
      const legB = box(1.4, 26, 1.4, red); legB.position.set(x + 1.6, 13, 0); legB.rotation.z = -0.12; g.add(legB);
      const top = box(4.6, 1.4, 1.6, red); top.position.set(x, 25.5, 0); g.add(top);
      const cableMat = new THREE.LineBasicMaterial({ color: 0xff5a5a });
      for (let i = 1; i <= 6; i++) {
        [-1, 1].forEach((dir) => {
          const pts = [new THREE.Vector3(x, 25, 0), new THREE.Vector3(x + dir * i * 4.4, 12.6, 0)];
          g.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), cableMat));
        });
      }
    });
    if (night) {
      const lampM = Mstd(0xffe9a0, { emissive: 0xffd98a, emissiveIntensity: 2 });
      for (let i = -5; i <= 5; i++) { const l = sph(0.22, lampM); l.position.set(i * 5.5, 13.6, -4); g.add(l); }
    }

    const mb = new Batch(), lb = new Batch(), rnd = mulberry32(111);
    lb.add(new THREE.BoxGeometry(70, 0.1, 26), 0x2a5f8a, [0, 0.02, 0]);
    [-14, 14].forEach((x) => mb.add(new THREE.BoxGeometry(3, 12, 6), 0x8d8578, [x, 6, 0]));
    M.railing(mb, -30, -12, -8); M.railing(mb, 12, 30, -8);
    M.railing(mb, -30, -12, 8); M.railing(mb, 12, 30, 8);
    M.lampVintage(mb, lb, -16, -7); M.lampVintage(mb, lb, 16, -7);
    M.lampVintage(mb, lb, -16, 7); M.lampVintage(mb, lb, 16, 7);
    P.bench(mb, -20, -6.5, 0); P.bench(mb, 20, -6.5, 0);
    M.fisher(mb, -24, -7, Math.PI, rnd); M.fisher(mb, 24, 7, 0, rnd);
    M.boat(mb, -4, 6, 0.1);
    M.buoys(mb, lb, -12, 10, 5);
    M.seagulls(mb, 6, 0, 0, rnd);
    M.stele(mb, lb, -18, -6, 0);
    M.navLights(lb, -9.5, 26.4, 0); M.navLights(lb, 9.5, 26.4, 0);
    M.pigeons(mb, 6, -16, -6, rnd);
    dress(g, mb, lb);
    g.userData.labelY = 28; return g;
  },
  obelisk(night) {
    const g = new THREE.Group();
    const base = box(5, 1.4, 5, Mstd(0x8d8578)); base.position.y = 0.7; g.add(base);
    const col = cyl(0.7, 1.1, 14, Mstd(0xd9d2c2), 4); col.position.y = 8.4; col.rotation.y = Math.PI / 4; g.add(col);
    const star = sph(0.8, Mstd(0xe8b83a, { emissive: 0xaa6600, emissiveIntensity: night ? 1.6 : 0.3, metalness: 0.85, roughness: 0.2 })); star.position.y = 16; g.add(star);
    const plaque = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 1.6), new THREE.MeshBasicMaterial({ map: textTex('obelisk', 'ТРУДОВАЯ ДОБЛЕСТЬ', { w: 768, h: 360, bg: '#3a3f45', fg: '#ffd76a', border: '#e8b83a', font: '900 78px "Russo One"' }) }));
    plaque.position.set(0, 2.6, -1.2); plaque.rotation.y = Math.PI; g.add(plaque);

    const mb = new Batch(), lb = new Batch(), rnd = mulberry32(122);
    M.paving(mb, 0, -7, 16, 10, 0x6f6a60);
    M.eternalFlame(mb, lb, 0, -5);
    M.wreath(mb, -1.4, -4.4); M.wreath(mb, 1.4, -4.4);
    M.granitePlates(mb, lb, 0, -8.5, 0, 5);
    M.flowers(mb, -5, -6, 3, 1.6, rnd); M.flowers(mb, 5, -6, 3, 1.6, rnd);
    M.bollardChain(mb, -7, -10.5, 7, -10.5, 8);
    M.lampVintage(mb, lb, -6, -9); M.lampVintage(mb, lb, 6, -9);
    M.flagPole(mb, -8, -3); M.flagPole(mb, 8, -3);
    P.bench(mb, -6, -11.5, 0); P.bench(mb, 6, -11.5, 0);
    M.pigeons(mb, 6, 0, -8, rnd);
    P.pedestrian(mb, -2, -9, Math.PI, rnd); P.pedestrian(mb, 2, -9.5, Math.PI, rnd);
    M.photoPerson(mb, 0.5, -10, Math.PI, rnd);
    P.tree(mb, -10, -1, rnd, night); P.tree(mb, 10, -1, rnd, night);
    dress(g, mb, lb);
    g.userData.labelY = 18; return g;
  },
};

export function buildLandmark(key, night) {
  const g = builders[key](night);
  g.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  return g;
}
