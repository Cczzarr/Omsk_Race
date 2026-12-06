import * as THREE from 'three';
import { routeSignTex, textTex, softDot } from './textures';

export function createBus(route, night) {
  const g = new THREE.Group();
  const amber = new THREE.MeshStandardMaterial({ color: 0xf5a300, roughness: 0.45, metalness: 0.15 });
  const white = new THREE.MeshStandardMaterial({ color: 0xf4f1e8, roughness: 0.5 });
  const dark = new THREE.MeshStandardMaterial({ color: 0x23262b, roughness: 0.8 });
  const glass = new THREE.MeshStandardMaterial({ color: 0x2a3d52, roughness: 0.1, metalness: 0.6, transparent: true, opacity: 0.55 });

  const lower = new THREE.Mesh(new THREE.BoxGeometry(2.3, 1.15, 4.6), amber);
  lower.position.y = 1.0; lower.castShadow = true; g.add(lower);
  const upper = new THREE.Mesh(new THREE.BoxGeometry(2.3, 1.05, 4.6), white);
  upper.position.y = 2.1; upper.castShadow = true; g.add(upper);
  const band = new THREE.Mesh(new THREE.BoxGeometry(2.34, 0.72, 4.3), glass);
  band.position.y = 2.12; g.add(band);
  for (let i = 0; i < 5; i++) {
    const p = new THREE.Mesh(new THREE.BoxGeometry(2.36, 0.76, 0.09), white);
    p.position.set(0, 2.12, -1.7 + i * 0.85); g.add(p);
  }
  const skirt = new THREE.Mesh(new THREE.BoxGeometry(2.32, 0.28, 4.62), dark);
  skirt.position.y = 0.42; g.add(skirt);
  const roof = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.12, 4.3), white);
  roof.position.y = 2.68; g.add(roof);
  const hatch = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.1, 0.7), dark);
  hatch.position.set(0, 2.76, -0.6); g.add(hatch);
  const vent = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.14, 1.1), dark);
  vent.position.set(0, 2.78, 0.9); g.add(vent);

  // салон: пол, сиденья, водитель (всё строго внутри кузова |z| < 2.3)
  const floor = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.08, 4.3), new THREE.MeshStandardMaterial({ color: 0x4a4038 }));
  floor.position.y = 1.05; g.add(floor);
  const seatMat = new THREE.MeshStandardMaterial({ color: 0x35506b, roughness: 0.85 });
  for (let r = 0; r < 4; r++) [-0.6, 0.6].forEach((x) => {
    const seat = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.5, 0.5), seatMat);
    seat.position.set(x, 1.35, -1.05 + r * 0.82); g.add(seat);
    const back = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.55, 0.12), seatMat);
    back.position.set(x, 1.7, -0.77 + r * 0.82); g.add(back);
  });
  const dash = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.35, 0.5), dark);
  dash.position.set(0, 1.5, -2.0); g.add(dash);
  const wheelR = new THREE.Mesh(new THREE.TorusGeometry(0.19, 0.03, 8, 18), dark);
  wheelR.position.set(-0.55, 1.62, -1.8); wheelR.rotation.x = -0.9; g.add(wheelR);
  const driver = new THREE.Group();
  const dTorso = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.22, 0.55, 10), new THREE.MeshStandardMaterial({ color: 0x2b6cb0 }));
  dTorso.position.y = 1.55; driver.add(dTorso);
  const dHead = new THREE.Mesh(new THREE.SphereGeometry(0.13, 12, 10), new THREE.MeshStandardMaterial({ color: 0xe8b98a }));
  dHead.position.y = 1.95; driver.add(dHead);
  driver.position.set(-0.55, 0, -1.45); g.add(driver);

  // заднее стекло — чтобы салон читался сзади
  const rearGlass = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.6, 0.05), glass);
  rearGlass.position.set(0, 2.12, 2.31); g.add(rearGlass);

  // головы пассажиров (внутри, видны через боковые окна и заднее стекло)
  const heads = [];
  const jacketColors = [0xc0392b, 0x27ae60, 0x8e44ad, 0xd35400, 0x2980b9, 0x7f8c8d, 0xb03a6e, 0x1e8449];
  for (let i = 0; i < 8; i++) {
    const h = new THREE.Group();
    const sh = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.35, 0.28), new THREE.MeshStandardMaterial({ color: jacketColors[i] }));
    sh.position.y = 1.74; h.add(sh);
    const hd = new THREE.Mesh(new THREE.SphereGeometry(0.12, 12, 10), new THREE.MeshStandardMaterial({ color: 0xe8b98a }));
    hd.position.y = 2.02; h.add(hd);
    const side = i % 2 ? 0.6 : -0.6;
    h.position.set(side, 0, -1.05 + Math.floor(i / 2) * 0.82);
    h.visible = false; g.add(h); heads.push(h);
  }
  g.userData.heads = heads;

  if (night) {
    const cabin = new THREE.PointLight(0xffe0b0, 3, 4, 1.6);
    cabin.position.set(0, 2.3, 0); g.add(cabin);
  }

  const shield = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.85, 0.06), glass);
  shield.position.set(0, 2.05, -2.31); g.add(shield);
  // дворники
  [-0.5, 0.4].forEach((x) => {
    const w = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.5, 0.03), dark);
    w.position.set(x, 1.85, -2.36); w.rotation.z = 0.5; g.add(w);
  });
  // решётка
  const grille = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.3, 0.06), dark);
  grille.position.set(0, 1.25, -2.32); g.add(grille);
  for (let i = 0; i < 3; i++) {
    const slat = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.03, 0.07), new THREE.MeshStandardMaterial({ color: 0x9aa0a8, metalness: 0.7 }));
    slat.position.set(0, 1.16 + i * 0.09, -2.33); g.add(slat);
  }
  const sign = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 0.4), new THREE.MeshBasicMaterial({ map: routeSignTex(route) }));
  sign.position.set(0, 2.55, -2.32); sign.rotation.y = Math.PI; g.add(sign);
  const sideSign = new THREE.Mesh(new THREE.PlaneGeometry(0.8, 0.3), new THREE.MeshBasicMaterial({ map: routeSignTex(route) }));
  sideSign.position.set(1.17, 2.45, -1.6); sideSign.rotation.y = Math.PI / 2; g.add(sideSign);
  const plate = new THREE.Mesh(new THREE.PlaneGeometry(0.6, 0.16),
    new THREE.MeshBasicMaterial({ map: textTex('plate', 'ОМ 1716', { w: 256, h: 64, bg: '#fff', fg: '#111', font: '700 40px Rubik', border: '#333' }) }));
  plate.position.set(0, 0.62, -2.35); plate.rotation.y = Math.PI; g.add(plate);

  const bumperF = new THREE.Mesh(new THREE.BoxGeometry(2.34, 0.24, 0.2), dark);
  bumperF.position.set(0, 0.5, -2.34); g.add(bumperF);
  const bumperR = bumperF.clone(); bumperR.position.z = 2.34; g.add(bumperR);
  // брызговики
  [[-1.12, 1.75], [1.12, 1.75]].forEach(([x, z]) => {
    const f = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.3, 0.04), dark);
    f.position.set(x, 0.3, z); g.add(f);
  });

  const door = new THREE.Group();
  const dmat = new THREE.MeshStandardMaterial({ color: 0xd9d4c6, roughness: 0.5 });
  const d1 = new THREE.Mesh(new THREE.BoxGeometry(0.05, 1.7, 0.5), dmat);
  const d2 = d1.clone();
  d1.position.set(0, 1.35, -0.26); d2.position.set(0, 1.35, 0.26);
  door.add(d1, d2); door.position.set(1.16, 0, -1.35); g.add(door);
  g.userData.door = { group: door, d1, d2, open: 0 };

  const headMat = new THREE.MeshStandardMaterial({ color: 0xfff6cc, emissive: 0xffe9a0, emissiveIntensity: night ? 2.2 : 0.5 });
  const tailMat = new THREE.MeshStandardMaterial({ color: 0x7a1010, emissive: 0xff2222, emissiveIntensity: night ? 1.2 : 0.4 });
  const glowTex = softDot();
  [-0.75, 0.75].forEach((x) => {
    const h = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.06, 14), headMat);
    h.rotation.x = Math.PI / 2; h.position.set(x, 0.95, -2.32); g.add(h);
    const t = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.3, 0.05), tailMat);
    t.position.set(x, 1.0, 2.32); g.add(t);
    if (night) {
      const hg = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: 0xffe9a0, transparent: true, opacity: 0.7, depthWrite: false, blending: THREE.AdditiveBlending }));
      hg.scale.set(1.4, 1.4, 1); hg.position.set(x, 0.95, -2.4); g.add(hg);
      const tg = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: 0xff3333, transparent: true, opacity: 0.5, depthWrite: false, blending: THREE.AdditiveBlending }));
      tg.scale.set(0.9, 0.9, 1); tg.position.set(x, 1.0, 2.4); g.add(tg);
    }
  });
  g.userData.tailMat = tailMat;

  const lights = [];
  // объёмные конусы света от фар
  const coneMat = new THREE.MeshBasicMaterial({
    color: 0xffe9a0, transparent: true, opacity: 0.055,
    blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide,
  });
  [-0.75, 0.75].forEach((x) => {
    const cone = new THREE.Mesh(new THREE.ConeGeometry(2.4, 14, 12, 1, true), coneMat);
    cone.rotation.x = Math.PI / 2;
    cone.position.set(x, 0.9, -9.3);
    g.add(cone);
  });
  g.userData.headlights = lights;

  [-1.28, 1.28].forEach((x) => {
    const arm = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.04, 0.04), dark);
    arm.position.set(x, 2.3, -2.15); g.add(arm);
    const m = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.3, 0.16), dark);
    m.position.set(x + Math.sign(x) * 0.14, 2.25, -2.15); g.add(m);
  });

  const wheelGeo = new THREE.CylinderGeometry(0.42, 0.42, 0.3, 18);
  const wheelMat = new THREE.MeshStandardMaterial({ color: 0x141414, roughness: 0.9 });
  const hubGeo = new THREE.CylinderGeometry(0.18, 0.18, 0.32, 12);
  const hubMat = new THREE.MeshStandardMaterial({ color: 0x9aa0a8, metalness: 0.7, roughness: 0.3 });
  const wheels = [], frontPivots = [];
  [[-1.12, -1.5, true], [1.12, -1.5, true], [-1.12, 1.5, false], [1.12, 1.5, false]].forEach(([x, z, front]) => {
    const pivot = new THREE.Group(); pivot.position.set(x, 0.42, z);
    const w = new THREE.Mesh(wheelGeo, wheelMat); w.rotation.z = Math.PI / 2; w.castShadow = true;
    const hub = new THREE.Mesh(hubGeo, hubMat); hub.rotation.z = Math.PI / 2;
    pivot.add(w, hub); g.add(pivot);
    wheels.push(w); if (front) frontPivots.push(pivot);
  });
  g.userData.wheels = wheels; g.userData.frontPivots = frontPivots;

  const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.3, 8), dark);
  pipe.rotation.x = Math.PI / 2; pipe.position.set(-0.85, 0.32, 2.4); g.add(pipe);
  g.userData.exhaust = new THREE.Vector3(-0.85, 0.35, 2.5);
  g.userData.halfW = 1.15; g.userData.halfL = 2.3;
  return g;
}
