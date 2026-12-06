import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { mulberry32 } from './math';

// Геометрия улицы: те же значения, что в world.js.
// Объявлены локально, чтобы не создавать циклический импорт world ↔ citykit.
const ROAD_HALF = 7, SEG = 60;

const lin = (hex) => new THREE.Color(hex).convertSRGBToLinear();
const M4 = (p, r, s) => new THREE.Matrix4().compose(
  new THREE.Vector3(...p),
  new THREE.Quaternion().setFromEuler(new THREE.Euler(...r)),
  new THREE.Vector3(...s)
);

/** Батч: много цветных геометрий → один меш (1 draw call) */
export class Batch {
  constructor() { this.list = []; }
  add(g, hex, p = [0, 0, 0], r = [0, 0, 0], s = [1, 1, 1]) {
    const geo = g.index ? g.toNonIndexed() : g;
    const n = geo.attributes.position.count;
    const col = new Float32Array(n * 3); const c = lin(hex);
    for (let i = 0; i < n; i++) { col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b; }
    geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
    geo.applyMatrix4(M4(p, r, s));
    this.list.push(geo);
  }
  addUV(g, rect, p = [0, 0, 0], r = [0, 0, 0], s = [1, 1, 1]) {
    const geo = g.index ? g.toNonIndexed() : g;
    const uv = geo.attributes.uv; const [u0, v0, u1, v1] = rect;
    for (let i = 0; i < uv.count; i++) uv.setXY(i, u0 + uv.getX(i) * (u1 - u0), v0 + uv.getY(i) * (v1 - v0));
    geo.applyMatrix4(M4(p, r, s));
    this.list.push(geo);
  }
  scaleUV(g, ku, kv) {
    const uv = g.attributes.uv;
    for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * ku, uv.getY(i) * kv);
    return g;
  }
  build(mat, shadows = true) {
    if (!this.list.length) return null;
    const merged = mergeGeometries(this.list, false);
    this.list.forEach((g) => g.dispose()); this.list = [];
    const m = new THREE.Mesh(merged, mat);
    m.castShadow = shadows; m.receiveShadow = shadows;
    return m;
  }
}

const texCache = {};
function canvas(key, w, h, draw) {
  if (texCache[key]) return texCache[key];
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  texCache[key] = t; return t;
}

/** Атлас фасадов: 8 вариантов, балконы, витрины, кондиционеры */
export function makeFacadeAtlas(night) {
  const variants = [
    ['#8a93a0', false], ['#a89684', true], ['#7d8a99', false], ['#b0a490', true],
    ['#6f7d8c', true], ['#9aa3ad', false], ['#8f8577', true], ['#7a8894', false],
  ];
  const draw = (g, mode) => {
    const rnd = mulberry32(4242);
    variants.forEach(([base, bal], i) => {
      const ox = (i % 4) * 256, oy = Math.floor(i / 4) * 512;
      g.fillStyle = mode === 'emissive' ? '#000' : base;
      g.fillRect(ox, oy, 256, 512);
      if (mode !== 'emissive') {
        // цоколь и витрина первого этажа
        g.fillStyle = '#3a3f45'; g.fillRect(ox, oy + 440, 256, 72);
        g.fillStyle = mode === 'night' ? '#ffd98a' : '#9fc4dd';
        g.fillRect(ox + 14, oy + 452, 150, 48);
        g.fillStyle = '#20242c'; g.fillRect(ox + 180, oy + 452, 40, 60);
        // навес
        for (let s = 0; s < 8; s++) { g.fillStyle = s % 2 ? '#d62828' : '#f4f1e8'; g.fillRect(ox + 10 + s * 20, oy + 440, 20, 10); }
      }
      // окна
      for (let r = 0; r < 8; r++) for (let c = 0; c < 4; c++) {
        const x = ox + 18 + c * 58, y = oy + 22 + r * 52;
        const lit = ((r * 7 + c * 13 + i * 31) % 5) < 2;
        if (mode === 'emissive') {
          if (lit) { g.fillStyle = '#ffcf7a'; g.fillRect(x, y, 34, 30); }
          continue;
        }
        g.fillStyle = mode === 'night' ? (lit ? '#ffd98a' : '#141c2a') : '#2c3e50';
        g.fillRect(x, y, 34, 30);
        g.fillStyle = 'rgba(255,255,255,.22)'; g.fillRect(x, y, 34, 6);
        g.fillStyle = base; g.fillRect(x + 15, y, 4, 30);
        if (bal && r % 2 === 1) {
          g.fillStyle = mode === 'night' ? '#2a3038' : '#d9d2c2';
          g.fillRect(x - 6, y + 30, 46, 12);
          g.fillStyle = 'rgba(0,0,0,.35)';
          for (let k = 0; k < 6; k++) g.fillRect(x - 4 + k * 8, y + 30, 2, 12);
        }
        if (rnd() > 0.86) { g.fillStyle = mode === 'night' ? '#3a4048' : '#8d949c'; g.fillRect(x + 36, y + 18, 12, 9); }
      }
      if (mode !== 'emissive') { g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(ox, oy, 256, 8); }
    });
  };
  const map = canvas(`fac_${night}`, 1024, 1024, (g) => draw(g, night ? 'night' : 'day'));
  const emissive = night ? canvas('fac_e', 1024, 1024, (g) => draw(g, 'emissive')) : null;
  return {
    map, emissive,
    rect: (i) => {
      const c = i % 4, r = Math.floor(i / 4);
      return [c / 4, 1 - (r + 1) / 2, (c + 1) / 4, 1 - r / 2];
    },
  };
}

export function makeSignAtlas() {
  const signs = [
    ['ПРОДУКТЫ', '#1f7a3d', '#f6ecd9'], ['ШАУРМА', '#d62828', '#ffe9a8'],
    ['АПТЕКА', '#f4f1e8', '#1f7a3d'], ['СОЮЗПЕЧАТЬ', '#2b6cb0', '#f6ecd9'],
  ];
  const map = canvas('signs', 1024, 256, (g) => {
    signs.forEach(([t, bg, fg], i) => {
      g.fillStyle = bg; g.fillRect(i * 256, 0, 256, 256);
      g.strokeStyle = fg; g.lineWidth = 10; g.strokeRect(i * 256 + 8, 8, 240, 240);
      g.fillStyle = fg; g.font = '900 44px "Russo One", sans-serif';
      g.textAlign = 'center'; g.textBaseline = 'middle';
      g.fillText(t, i * 256 + 128, 128);
    });
  });
  return { map, rect: (i) => [i / 4, 0, (i + 1) / 4, 1] };
}

export function sidewalkTex() {
  const t = canvas('side', 256, 256, (g) => {
    g.fillStyle = '#9aa0a6'; g.fillRect(0, 0, 256, 256);
    const rnd = mulberry32(77);
    for (let i = 0; i < 900; i++) {
      g.fillStyle = `rgba(${40 + rnd() * 60 | 0},${40 + rnd() * 60 | 0},${45 + rnd() * 60 | 0},.18)`;
      g.fillRect(rnd() * 256, rnd() * 256, 2, 2);
    }
    g.strokeStyle = '#6f757c'; g.lineWidth = 3;
    for (let i = 0; i <= 4; i++) {
      g.beginPath(); g.moveTo(i * 64, 0); g.lineTo(i * 64, 256); g.stroke();
      g.beginPath(); g.moveTo(0, i * 64); g.lineTo(256, i * 64); g.stroke();
    }
  });
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}

/* ===== пропсы (всё в цветной батч) ===== */
export const P = {
  roofSlab: (b, w, d, x, y, z) => b.add(new THREE.BoxGeometry(w + 0.4, 0.5, d + 0.4), 0x3a3f45, [x, y, z]),
  ac: (b, x, y, z) => b.add(new THREE.BoxGeometry(1.2, 0.8, 1), 0x8d949c, [x, y, z]),
  tank: (b, x, y, z) => b.add(new THREE.CylinderGeometry(0.7, 0.7, 1.4, 10), 0x6f757c, [x, y, z]),
  antenna: (b, x, y, z) => b.add(new THREE.CylinderGeometry(0.03, 0.03, 2.6, 5), 0x2b2f36, [x, y, z]),
  balcony: (b, x, y, z, ry) => {
    b.add(new THREE.BoxGeometry(2.2, 0.15, 0.9), 0xd9d2c2, [x, y, z], [0, ry, 0]);
    b.add(new THREE.BoxGeometry(2.2, 0.7, 0.08), 0x8d949c, [x, y + 0.4, z - 0.42], [0, ry, 0]);
  },
  kiosk: (b, x, z, ry) => {
    b.add(new THREE.BoxGeometry(2.6, 2.6, 2.2), 0x2b6cb0, [x, 1.3, z], [0, ry, 0]);
    b.add(new THREE.BoxGeometry(3, 0.18, 2.6), 0x23262b, [x, 2.75, z], [0, ry, 0]);
    b.add(new THREE.BoxGeometry(1.8, 1, 0.1), 0x1c2b3a, [x, 1.6, z - 1.12], [0, ry, 0]);
  },
  garageRow: (b, x, z, n, ry) => {
    for (let i = 0; i < n; i++) {
      const gz = z + i * 3.4;
      b.add(new THREE.BoxGeometry(3.2, 2.6, 3.2), 0x8a8577, [x, 1.3, gz], [0, ry, 0]);
      b.add(new THREE.BoxGeometry(3.4, 0.25, 3.4), 0x5a5f66, [x, 2.72, gz], [0, ry, 0]);
      b.add(new THREE.BoxGeometry(0.12, 2, 2.4), 0x4a4f57, [x - 1.62, 1, gz], [0, ry, 0]);
    }
  },
  house: (b, x, z, ry, rnd) => {
    const w = 5 + rnd() * 3, h = 3 + rnd() * 1.5, d = 5 + rnd() * 3;
    const wall = [0xb0a490, 0x9aa3ad, 0xa89684, 0x8f8577][Math.floor(rnd() * 4)];
    b.add(new THREE.BoxGeometry(w, h, d), wall, [x, h / 2, z], [0, ry, 0]);
    b.add(new THREE.ConeGeometry(Math.max(w, d) * 0.72, 2.2, 4), 0x6f4a3a, [x, h + 1.1, z], [0, ry + Math.PI / 4, 0]);
    b.add(new THREE.BoxGeometry(1, 1, 0.12), 0x2c3e50, [x - 1.2, 1.6, z - d / 2 - 0.05], [0, ry, 0]);
    b.add(new THREE.BoxGeometry(1, 1, 0.12), 0x2c3e50, [x + 1.2, 1.6, z - d / 2 - 0.05], [0, ry, 0]);
    // забор
    for (let i = -4; i <= 4; i++) b.add(new THREE.BoxGeometry(0.1, 1.5, 0.1), 0x7a6a4a, [x + i * 1.1, 0.75, z - d / 2 - 2]);
    b.add(new THREE.BoxGeometry(9.4, 0.12, 0.06), 0x7a6a4a, [x, 1.2, z - d / 2 - 2]);
    b.add(new THREE.BoxGeometry(9.4, 0.12, 0.06), 0x7a6a4a, [x, 0.6, z - d / 2 - 2]);
  },
  warehouse: (b, x, z, ry) => {
    b.add(new THREE.BoxGeometry(14, 7, 10), 0x7d8a99, [x, 3.5, z], [0, ry, 0]);
    b.add(new THREE.CylinderGeometry(5, 5, 14, 12, 1, false, 0, Math.PI), 0x5a5f66, [x, 7, z], [0, ry, Math.PI / 2]);
    b.add(new THREE.BoxGeometry(0.15, 4, 5), 0x4a4f57, [x - 7.05, 2, z], [0, ry, 0]);
  },
  birch: (b, x, z, rnd) => {
    const h = 4 + rnd() * 2;
    b.add(new THREE.CylinderGeometry(0.1, 0.14, h, 7), 0xe8e4da, [x, h / 2, z]);
    for (let i = 0; i < 4; i++) b.add(new THREE.BoxGeometry(0.22, 0.06, 0.05), 0x2a2a2a, [x, 0.8 + i * 1.1, z - 0.1]);
    b.add(new THREE.SphereGeometry(1.1, 9, 7), 0x5c8f46, [x, h + 0.6, z], [0, 0, 0], [1, 1.3, 1]);
    b.add(new THREE.SphereGeometry(0.8, 8, 6), 0x6fa054, [x + 0.5, h + 1.2, z + 0.2]);
  },
  poplar: (b, x, z, rnd) => {
    const h = 5 + rnd() * 3;
    b.add(new THREE.CylinderGeometry(0.12, 0.18, h * 0.5, 7), 0x5a4632, [x, h * 0.25, z]);
    b.add(new THREE.ConeGeometry(0.9, h, 8), 0x4c7a3a, [x, h * 0.5 + h / 2 - 0.5, z]);
  },
  tree: (b, x, z, rnd, night) => {
    const s = 0.8 + rnd() * 0.7;
    b.add(new THREE.CylinderGeometry(0.14, 0.2, 1.8, 7), 0x5a4632, [x, 0.9 * s, z], [0, 0, 0], [s, s, s]);
    b.add(new THREE.SphereGeometry(1.3, 10, 8), night ? 0x7a5a28 : 0x4c7a3a, [x, 2.6 * s, z], [0, 0, 0], [s, s * 1.25, s]);
    b.add(new THREE.SphereGeometry(0.9, 9, 7), night ? 0x8a6a30 : 0x5c8f46, [x + 0.5 * s, 3.2 * s, z + 0.2 * s], [0, 0, 0], [s, s, s]);
  },
  bench: (b, x, z, ry) => {
    b.add(new THREE.BoxGeometry(1.8, 0.1, 0.5), 0x8a6a44, [x, 0.55, z], [0, ry, 0]);
    b.add(new THREE.BoxGeometry(1.8, 0.5, 0.08), 0x8a6a44, [x, 0.85, z + 0.24], [0, ry, 0]);
    [-0.7, 0.7].forEach((o) => b.add(new THREE.BoxGeometry(0.1, 0.55, 0.4), 0x3a3f45, [x + o, 0.27, z], [0, ry, 0]));
  },
  bin: (b, x, z) => b.add(new THREE.CylinderGeometry(0.22, 0.26, 0.7, 10), 0x3f5a44, [x, 0.35, z]),
  signPost: (b, x, z, ry) => b.add(new THREE.CylinderGeometry(0.06, 0.06, 3, 6), 0x5a6068, [x, 1.5, z], [0, ry, 0]),
  roadSign: (b, x, z, kind, ry) => {
    b.add(new THREE.CylinderGeometry(0.05, 0.05, 2.6, 6), 0x5a6068, [x, 1.3, z]);
    if (kind === 'speed') {
      b.add(new THREE.CylinderGeometry(0.42, 0.42, 0.06, 16), 0xd62828, [x, 2.5, z], [Math.PI / 2, ry, 0]);
      b.add(new THREE.CylinderGeometry(0.32, 0.32, 0.08, 16), 0xf4f1e8, [x, 2.5, z], [Math.PI / 2, ry, 0]);
    } else if (kind === 'ped') {
      b.add(new THREE.BoxGeometry(0.7, 0.7, 0.06), 0x2b6cb0, [x, 2.5, z], [0, ry, 0]);
      b.add(new THREE.ConeGeometry(0.26, 0.4, 3), 0xf4f1e8, [x, 2.45, z - 0.05], [0, ry, 0]);
    } else {
      b.add(new THREE.BoxGeometry(0.6, 0.6, 0.06), 0xffb703, [x, 2.5, z], [0, ry, Math.PI / 4]);
      b.add(new THREE.BoxGeometry(0.4, 0.4, 0.08), 0xf4f1e8, [x, 2.5, z], [0, ry, Math.PI / 4]);
    }
  },
  mast: (b, x, z, s) => {
    b.add(new THREE.CylinderGeometry(0.09, 0.12, 7.4, 8), 0x3a3f45, [x, 3.7, z]);
    b.add(new THREE.BoxGeometry(2.4, 0.08, 0.08), 0x3a3f45, [x - s * 1.2, 7.2, z]);
    b.add(new THREE.BoxGeometry(0.06, 0.5, 0.06), 0x2b2f36, [x - s * 2.3, 6.95, z]);
  },
  pigeon: (b, x, z, rnd) => {
    const c = rnd() > 0.5 ? 0x8d949c : 0x6f7d8c;
    const ry = rnd() * 6.28;
    b.add(new THREE.SphereGeometry(0.09, 8, 6), c, [x, 0.12, z], [0, ry, 0], [1.3, 1, 1]);
    b.add(new THREE.SphereGeometry(0.05, 7, 5), 0x5a6068, [x + 0.1, 0.2, z]);
    b.add(new THREE.BoxGeometry(0.1, 0.02, 0.06), 0x4a4f57, [x - 0.12, 0.14, z], [0, ry, 0.3]);
  },
  manhole: (b, x, z) => {
    b.add(new THREE.CylinderGeometry(0.42, 0.42, 0.03, 14), 0x2b2f36, [x, 0.015, z]);
    b.add(new THREE.CylinderGeometry(0.34, 0.34, 0.04, 14), 0x3a3f45, [x, 0.02, z]);
  },
  patch: (b, x, z, rnd) => b.add(new THREE.PlaneGeometry(1.6 + rnd() * 2, 1 + rnd() * 1.6), 0x26292e, [x, 0.012, z], [-Math.PI / 2, 0, rnd() * 3]),
  crack: (b, x, z, rnd) => b.add(new THREE.PlaneGeometry(0.08, 2 + rnd() * 3), 0x1c1f23, [x, 0.012, z], [-Math.PI / 2, 0, rnd() * 3]),
  bulb: (b, x, y, z) => b.add(new THREE.SphereGeometry(0.16, 10, 8), 0xfff2c0, [x, y, z]),
  lightPool: (b, x, z, hex) => b.add(new THREE.PlaneGeometry(7, 7), hex, [x, 0.03, z], [-Math.PI / 2, 0, 0]),
};
Object.assign(P, {
  pedestrian: (b, x, z, ry, rnd) => {
    const jacket = [0xc0392b, 0x27ae60, 0x8e44ad, 0xd35400, 0x2980b9, 0xb03a6e][Math.floor(rnd() * 6)];
    b.add(new THREE.BoxGeometry(0.14, 0.55, 0.14), 0x2b3038, [x - 0.09, 0.28, z], [0, ry, 0]);
    b.add(new THREE.BoxGeometry(0.14, 0.55, 0.14), 0x2b3038, [x + 0.09, 0.28, z], [0, ry, 0]);
    b.add(new THREE.CylinderGeometry(0.17, 0.22, 0.6, 9), jacket, [x, 0.85, z], [0, ry, 0]);
    b.add(new THREE.SphereGeometry(0.14, 10, 8), 0xe8b98a, [x, 1.3, z]);
    b.add(new THREE.SphereGeometry(0.145, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2), 0x2a2118, [x, 1.32, z]);
    b.add(new THREE.BoxGeometry(0.09, 0.5, 0.09), jacket, [x - 0.27, 0.85, z], [0, ry, 0]);
    b.add(new THREE.BoxGeometry(0.09, 0.5, 0.09), jacket, [x + 0.27, 0.85, z], [0, ry, 0]);
  },
  parkedCar: (b, x, z, ry, rnd) => {
    const c = [0xc0392b, 0x2980b9, 0x27ae60, 0x7f8c8d, 0xf1c40f, 0x8e44ad][Math.floor(rnd() * 6)];
    b.add(new THREE.BoxGeometry(1.8, 0.9, 3.6), c, [x, 0.75, z], [0, ry, 0]);
    b.add(new THREE.BoxGeometry(1.6, 0.6, 1.8), 0x1c2b3a, [x, 1.5, z + 0.1], [0, ry, 0]);
    [[-0.9, -1.1], [0.9, -1.1], [-0.9, 1.1], [0.9, 1.1]].forEach(([ox, oz]) =>
      b.add(new THREE.BoxGeometry(0.25, 0.5, 0.5), 0x141414, [x + ox, 0.3, z + oz], [0, ry, 0]));
  },
  playground: (b, x, z) => {
    [-1.6, 1.6].forEach((o) => b.add(new THREE.CylinderGeometry(0.07, 0.07, 2.2, 6), 0xd62828, [x + o, 1.1, z]));
    b.add(new THREE.BoxGeometry(3.6, 0.1, 0.1), 0xd62828, [x, 2.2, z]);
    [-0.8, 0.8].forEach((o) => {
      b.add(new THREE.BoxGeometry(0.04, 1.5, 0.04), 0x5a6068, [x + o - 0.2, 1.45, z]);
      b.add(new THREE.BoxGeometry(0.04, 1.5, 0.04), 0x5a6068, [x + o + 0.2, 1.45, z]);
      b.add(new THREE.BoxGeometry(0.5, 0.08, 0.25), 0xffb703, [x + o, 0.7, z]);
    });
    b.add(new THREE.BoxGeometry(0.7, 0.1, 2.2), 0x2b6cb0, [x + 3, 1, z + 1], [0.5, 0, 0]);
    b.add(new THREE.BoxGeometry(0.7, 1.4, 0.1), 0x2b6cb0, [x + 3, 0.7, z - 0.1]);
    b.add(new THREE.BoxGeometry(2.4, 0.25, 2.4), 0x8a6a44, [x - 3, 0.12, z + 1.5]);
    b.add(new THREE.BoxGeometry(2.1, 0.26, 2.1), 0xd9c27a, [x - 3, 0.13, z + 1.5]);
  },
  container: (b, x, z, ry, rnd) => {
    const c = rnd() > 0.5 ? 0x3f5a44 : 0x8a4a2a;
    b.add(new THREE.BoxGeometry(2.4, 2.4, 6), c, [x, 1.2, z], [0, ry, 0]);
    for (let i = -2; i <= 2; i++) b.add(new THREE.BoxGeometry(2.45, 2.2, 0.12), c, [x, 1.2, z + i * 1.2], [0, ry, 0]);
  },
  roadArrow: (b, x, z) => {
    b.add(new THREE.PlaneGeometry(0.35, 2.4), 0xe8e8e2, [x, 0.016, z], [-Math.PI / 2, 0, 0]);
    b.add(new THREE.PlaneGeometry(0.8, 0.8), 0xe8e8e2, [x, 0.016, z - 1.5], [-Math.PI / 2, 0, Math.PI / 4]);
  },
});

export function buildTrafficLight(night) {
  const g = new THREE.Group();
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.09, 3.4, 8), new THREE.MeshStandardMaterial({ color: 0x3a3f45, metalness: 0.5 }));
  pole.position.y = 1.7; pole.castShadow = true; g.add(pole);
  const hood = new THREE.Mesh(new THREE.BoxGeometry(0.5, 1.35, 0.4), new THREE.MeshStandardMaterial({ color: 0x23262b }));
  hood.position.set(0, 3.6, 0); hood.castShadow = true; g.add(hood);
  const mk = (hex, on) => new THREE.MeshStandardMaterial({ color: hex, emissive: hex, emissiveIntensity: on ? (night ? 2.6 : 1.6) : 0.12 });
  const lamps = [
    [0xff2222, false, 4.0], [0xffb703, false, 3.6], [0x70e000, true, 3.2],
  ];
  lamps.forEach(([hex, on, y]) => {
    const l = new THREE.Mesh(new THREE.SphereGeometry(0.14, 10, 8), mk(hex, on));
    l.position.set(0, y, 0.22); g.add(l);
  });
  return g;
}

Object.assign(P, {
  hydrant: (b, x, z) => {
    b.add(new THREE.CylinderGeometry(0.14, 0.18, 0.7, 8), 0xd62828, [x, 0.35, z]);
    b.add(new THREE.SphereGeometry(0.14, 8, 6), 0xd62828, [x, 0.75, z]);
    [-0.16, 0.16].forEach((o) => b.add(new THREE.CylinderGeometry(0.06, 0.06, 0.1, 6), 0x8a1f2b, [x + o, 0.5, z], [0, 0, Math.PI / 2]));
  },
  mailbox: (b, x, z) => {
    b.add(new THREE.BoxGeometry(0.4, 0.6, 0.3), 0x2b6cb0, [x, 0.9, z]);
    b.add(new THREE.BoxGeometry(0.3, 0.05, 0.05), 0x141414, [x, 1.05, z - 0.16]);
    b.add(new THREE.CylinderGeometry(0.05, 0.05, 0.6, 6), 0x3a3f45, [x, 0.3, z]);
  },
  cableBox: (b, x, z) => {
    b.add(new THREE.BoxGeometry(0.7, 1.1, 0.4), 0x8d949c, [x, 0.55, z]);
    b.add(new THREE.BoxGeometry(0.6, 0.9, 0.05), 0x6f757c, [x, 0.55, z - 0.21]);
  },
  bikeRack: (b, x, z) => {
    for (let i = 0; i < 3; i++) b.add(new THREE.TorusGeometry(0.35, 0.03, 6, 12, Math.PI), 0x5a6068, [x + i * 0.7, 0.05, z]);
  },
  bike: (b, x, z, ry, rnd) => {
    const c = [0xd62828, 0x3a86ff, 0x70e000][Math.floor(rnd() * 3)];
    [-0.45, 0.45].forEach((o) => b.add(new THREE.TorusGeometry(0.3, 0.03, 6, 12), 0x141414, [x + o, 0.3, z], [0, ry, 0]));
    b.add(new THREE.BoxGeometry(0.9, 0.05, 0.05), c, [x, 0.5, z], [0, ry, 0.2]);
    b.add(new THREE.BoxGeometry(0.05, 0.5, 0.05), c, [x + 0.35, 0.6, z], [0, ry, -0.2]);
    b.add(new THREE.BoxGeometry(0.05, 0.4, 0.05), c, [x - 0.3, 0.6, z], [0, ry, 0.15]);
    b.add(new THREE.BoxGeometry(0.25, 0.06, 0.12), 0x141414, [x - 0.3, 0.82, z], [0, ry, 0]);
  },
  scooter: (b, x, z, ry) => {
    b.add(new THREE.BoxGeometry(0.15, 0.05, 0.7), 0x2b2f36, [x, 0.12, z], [0, ry, 0]);
    b.add(new THREE.CylinderGeometry(0.025, 0.025, 0.9, 5), 0x5a6068, [x, 0.55, z - 0.3], [0.2, ry, 0]);
    b.add(new THREE.BoxGeometry(0.4, 0.04, 0.04), 0x2b2f36, [x, 0.98, z - 0.38], [0, ry, 0]);
    [-0.32, 0.32].forEach((o) => b.add(new THREE.CylinderGeometry(0.08, 0.08, 0.04, 8), 0x141414, [x, 0.08, z + o], [0, 0, Math.PI / 2]));
  },
  bags: (b, x, z, rnd) => {
    for (let i = 0; i < 3; i++) b.add(new THREE.SphereGeometry(0.28, 7, 6), rnd() > 0.5 ? 0x2b3038 : 0x3f5a44, [x + (rnd() - 0.5) * 0.7, 0.2, z + (rnd() - 0.5) * 0.5], [0, rnd() * 6, 0], [1, 0.75, 1]);
  },
  drain: (b, x, z) => {
    b.add(new THREE.BoxGeometry(0.5, 0.02, 0.35), 0x2b2f36, [x, 0.015, z]);
    for (let i = 0; i < 4; i++) b.add(new THREE.BoxGeometry(0.44, 0.025, 0.03), 0x5a6068, [x, 0.02, z - 0.12 + i * 0.08]);
  },
  tires: (b, x, z, rnd) => {
    for (let i = 0; i < 4; i++) b.add(new THREE.TorusGeometry(0.32, 0.12, 6, 12), 0x141414, [x + (i % 2) * 0.3, 0.14 + Math.floor(i / 2) * 0.26, z], [Math.PI / 2, 0, rnd()]);
  },
  drums: (b, x, z, rnd) => {
    for (let i = 0; i < 3; i++) b.add(new THREE.CylinderGeometry(0.3, 0.3, 0.85, 10), [0x8a4a2a, 0x2b6cb0, 0x3f5a44][i], [x + i * 0.65, 0.42, z + (rnd() - 0.5) * 0.4]);
  },
  pallets: (b, x, z) => {
    for (let i = 0; i < 3; i++) {
      b.add(new THREE.BoxGeometry(1.2, 0.06, 1), 0x8a6a44, [x, 0.06 + i * 0.14, z]);
      [-0.4, 0, 0.4].forEach((o) => b.add(new THREE.BoxGeometry(0.12, 0.08, 1), 0x6b4a3a, [x + o, 0.12 + i * 0.14, z]));
    }
  },
  bricks: (b, x, z) => {
    for (let r = 0; r < 4; r++) for (let c = 0; c < 4 - r; c++)
      b.add(new THREE.BoxGeometry(0.4, 0.18, 0.25), 0x9e3b2c, [x + c * 0.42 + r * 0.2, 0.1 + r * 0.19, z]);
  },
  sand: (b, x, z) => b.add(new THREE.ConeGeometry(1, 0.7, 12), 0xd9c27a, [x, 0.35, z]),
  toilet: (b, x, z) => {
    b.add(new THREE.BoxGeometry(1.1, 2.2, 1.1), 0x2b6cb0, [x, 1.1, z]);
    b.add(new THREE.BoxGeometry(1.2, 0.15, 1.2), 0x23262b, [x, 2.28, z]);
    b.add(new THREE.BoxGeometry(0.6, 1.6, 0.05), 0x1c2b3a, [x, 1, z - 0.56]);
  },
  column: (b, x, z) => {
    b.add(new THREE.CylinderGeometry(0.12, 0.15, 1, 8), 0x2b6cb0, [x, 0.5, z]);
    b.add(new THREE.BoxGeometry(0.3, 0.06, 0.06), 0x2b6cb0, [x + 0.15, 0.95, z], [0, 0, 0.4]);
    b.add(new THREE.CylinderGeometry(0.04, 0.04, 0.2, 6), 0x2b6cb0, [x - 0.12, 0.85, z], [0, 0, Math.PI / 2]);
  },
  clothesline: (b, x, z) => {
    [-2, 2].forEach((o) => b.add(new THREE.CylinderGeometry(0.04, 0.04, 1.8, 5), 0x5a4632, [x + o, 0.9, z]));
    b.add(new THREE.BoxGeometry(4, 0.02, 0.02), 0xd9d2c2, [x, 1.7, z]);
    [0xf4f1e8, 0xd62828, 0x3a86ff, 0xffb703].forEach((c, i) => b.add(new THREE.BoxGeometry(0.5, 0.6, 0.02), c, [x - 1.4 + i * 0.9, 1.4, z]));
  },
  doghouse: (b, x, z) => {
    b.add(new THREE.BoxGeometry(0.9, 0.8, 0.9), 0x8a6a44, [x, 0.4, z]);
    b.add(new THREE.ConeGeometry(0.75, 0.5, 4), 0x6b4a3a, [x, 1.05, z], [0, Math.PI / 4, 0]);
    b.add(new THREE.BoxGeometry(0.35, 0.45, 0.05), 0x141414, [x, 0.3, z - 0.46]);
  },
  greenhouse: (b, x, z) => {
    b.add(new THREE.BoxGeometry(2.4, 1.4, 3.4), 0xbfe3f2, [x, 0.7, z]);
    b.add(new THREE.CylinderGeometry(1.2, 1.2, 3.4, 10, 1, false, 0, Math.PI), 0xbfe3f2, [x, 1.4, z], [Math.PI / 2, 0, 0]);
    [-1.2, 0, 1.2].forEach((o) => b.add(new THREE.BoxGeometry(0.06, 1.5, 0.06), 0x5a6068, [x + o, 0.75, z - 1.7]));
  },
  dish: (b, x, y, z) => {
    b.add(new THREE.SphereGeometry(0.5, 10, 8, 0, Math.PI * 2, 0, Math.PI / 2.4), 0xd9d2c2, [x, y, z], [1.2, 0.4, 0]);
    b.add(new THREE.CylinderGeometry(0.03, 0.03, 0.5, 5), 0x5a6068, [x, y - 0.2, z]);
  },
  clutter: (b, decalB, s, rng) => {
    const x = s * (ROAD_HALF + 1.9);
    const z0 = -SEG / 2;
    if (rng() > 0.4) P.hydrant(b, x, z0 + 8 + rng() * 10);
    if (rng() > 0.5) P.mailbox(b, x, z0 + 24 + rng() * 8);
    if (rng() > 0.5) P.cableBox(b, s * (ROAD_HALF + 2.6), z0 + 40 + rng() * 10);
    if (rng() > 0.55) { P.bikeRack(b, x, z0 + 34); P.bike(b, x + 0.3, z0 + 34, 0, rng); }
    if (rng() > 0.6) P.scooter(b, x, z0 + 18 + rng() * 6, rng() * 3);
    if (rng() > 0.6) P.bags(b, s * (ROAD_HALF + 2.4), z0 + 50 + rng() * 6, rng);
    P.drain(decalB, s * (ROAD_HALF - 0.4), z0 + 15 + rng() * 30);
    P.drain(decalB, s * (ROAD_HALF - 0.4), z0 + 40 + rng() * 15);
    if (rng() > 0.7) P.dish(b, s * (ROAD_HALF + 9), 6 + rng() * 8, z0 + rng() * SEG);
    if (rng() > 0.6) P.column(b, x, z0 + 55);
  },
});
