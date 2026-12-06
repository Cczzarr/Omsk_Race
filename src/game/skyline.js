import * as THREE from 'three';
import { Batch } from './citykit';
import { mulberry32 } from './math';

/** Дальний силуэт Омска: два слоя + узнаваемые доминанты. fog:false, 2 draw call. */
export function buildSkyline(level) {
  const cfg = level.sky;
  const horizon = new THREE.Color(cfg.horizon);
  const top = new THREE.Color(cfg.top);
  const farC = horizon.clone().lerp(top, 0.62).multiplyScalar(level.night ? 0.55 : 0.82);
  const midC = horizon.clone().lerp(top, 0.38).multiplyScalar(level.night ? 0.42 : 0.66);
  const accent = level.night ? 0x8a3a4a : 0x9a4a52;
  const rnd = mulberry32(level.id * 991);
  const far = new Batch(), mid = new Batch();
  const hex = (c) => '#' + c.getHexString();

  // дальний слой: сплошная застройка по горизонту
  for (let x = -300; x <= 300; x += 16 + rnd() * 14) {
    const h = 18 + rnd() * 55, w = 10 + rnd() * 16;
    far.add(new THREE.BoxGeometry(w, h, 12), hex(farC), [x, h / 2 - 2, -250 - rnd() * 70]);
    if (rnd() > 0.75) far.add(new THREE.CylinderGeometry(0.4, 0.4, 10, 5), hex(farC), [x, h + 3, -250 - rnd() * 70]);
  }
  // боковые крылья, чтобы горизонт не обрывался при поворотах
  [-1, 1].forEach((s) => {
    for (let i = 0; i < 8; i++) {
      const h = 14 + rnd() * 40;
      far.add(new THREE.BoxGeometry(14, h, 14), hex(farC), [s * (170 + i * 22), h / 2 - 2, -90 - i * 22]);
    }
  });

  // средний слой
  for (let x = -240; x <= 240; x += 22 + rnd() * 18) {
    const h = 10 + rnd() * 32, w = 12 + rnd() * 14;
    mid.add(new THREE.BoxGeometry(w, h, 12), hex(midC), [x, h / 2 - 1, -160 - rnd() * 40]);
  }

  // доминанты Омска
  // Успенский собор
  const cx = -70;
  mid.add(new THREE.BoxGeometry(20, 14, 14), hex(midC), [cx, 7, -170]);
  mid.add(new THREE.CylinderGeometry(4, 4.4, 6, 12), hex(midC), [cx, 17, -170]);
  mid.add(new THREE.SphereGeometry(4.2, 12, 10), level.night ? '#6a5a2a' : '#b08a3a', [cx, 22, -170], [0, 0, 0], [1, 1.3, 1]);
  [[-7, -7], [7, -7], [-7, 7], [7, 7]].forEach(([ox, oz]) => {
    mid.add(new THREE.SphereGeometry(2, 10, 8), level.night ? '#6a5a2a' : '#b08a3a', [cx + ox, 16, -170 + oz], [0, 0, 0], [1, 1.3, 1]);
  });
  // Юбилейный мост
  const bx = 60;
  mid.add(new THREE.BoxGeometry(70, 2, 6), hex(midC), [bx, 14, -180]);
  [-16, 16].forEach((o) => {
    mid.add(new THREE.BoxGeometry(2.4, 30, 2.4), '#' + new THREE.Color(accent).getHexString(), [bx + o - 2, 15, -180], [0, 0, 0.12]);
    mid.add(new THREE.BoxGeometry(2.4, 30, 2.4), '#' + new THREE.Color(accent).getHexString(), [bx + o + 2, 15, -180], [0, 0, -0.12]);
  });
  // цирк
  mid.add(new THREE.CylinderGeometry(11, 11, 8, 18), hex(midC), [140, 4, -165]);
  mid.add(new THREE.SphereGeometry(11, 16, 10), hex(midC), [140, 8, -165], [0, 0, 0], [1, 0.45, 1]);
  // телебашня
  mid.add(new THREE.CylinderGeometry(0.8, 2.6, 60, 8), hex(midC), [-150, 30, -190]);
  mid.add(new THREE.CylinderGeometry(0.15, 0.5, 18, 6), hex(midC), [-150, 68, -190]);
  mid.add(new THREE.SphereGeometry(2.2, 10, 8), hex(midC), [-150, 46, -190]);
  // стройкраны: город растёт
  [190, -210].forEach((kx) => {
    mid.add(new THREE.BoxGeometry(1.2, 40, 1.2), hex(midC), [kx, 20, -175]);
    mid.add(new THREE.BoxGeometry(34, 1, 1), hex(midC), [kx + 10, 40, -175]);
    mid.add(new THREE.BoxGeometry(0.3, 12, 0.3), hex(midC), [kx + 22, 34, -175]);
  });

  const mat = new THREE.MeshBasicMaterial({ vertexColors: true, fog: false });
  const g = new THREE.Group();
  const fm = far.build(mat, false); const mm = mid.build(mat, false);
  if (fm) { fm.castShadow = false; fm.receiveShadow = false; fm.frustumCulled = false; g.add(fm); }
  if (mm) { mm.castShadow = false; mm.receiveShadow = false; mm.frustumCulled = false; g.add(mm); }
  return g;
}
