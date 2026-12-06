import * as THREE from 'three';
import { P } from './citykit';
import { mulberry32 } from './math';

/** Мелочёвка: всё сливается в 1–2 батча на объект */
export const M = {
  paving: (b, x, z, w, d, c = 0xb9b2a2) => {
    b.add(new THREE.BoxGeometry(w, 0.12, d), c, [x, 0.06, z]);
    b.add(new THREE.BoxGeometry(w + 0.5, 0.14, 0.3), 0x8d8578, [x, 0.07, z - d / 2]);
    b.add(new THREE.BoxGeometry(w + 0.5, 0.14, 0.3), 0x8d8578, [x, 0.07, z + d / 2]);
    b.add(new THREE.BoxGeometry(0.3, 0.14, d), 0x8d8578, [x - w / 2, 0.07, z]);
    b.add(new THREE.BoxGeometry(0.3, 0.14, d), 0x8d8578, [x + w / 2, 0.07, z]);
  },
  steps: (b, x, z, w, n) => {
    for (let i = 0; i < n; i++) b.add(new THREE.BoxGeometry(w, 0.16, 0.5), 0xa8a091, [x, 0.08 + i * 0.16, z + i * 0.45]);
  },
  flowers: (b, x, z, w, d, rnd) => {
    b.add(new THREE.BoxGeometry(w, 0.22, d), 0x4a3a2a, [x, 0.11, z]);
    b.add(new THREE.BoxGeometry(w + 0.2, 0.1, d + 0.2), 0x8d8578, [x, 0.05, z]);
    const cols = [0xd62828, 0xffb703, 0xff4d9d, 0xf4f1e8, 0x8e44ad];
    for (let i = 0; i < 14; i++) {
      const fx = x + (rnd() - 0.5) * (w - 0.3), fz = z + (rnd() - 0.5) * (d - 0.3);
      b.add(new THREE.CylinderGeometry(0.02, 0.02, 0.22, 4), 0x3f5a44, [fx, 0.32, fz]);
      b.add(new THREE.SphereGeometry(0.07, 6, 5), cols[Math.floor(rnd() * cols.length)], [fx, 0.45, fz]);
    }
    b.add(new THREE.BoxGeometry(w - 0.2, 0.12, d - 0.2), 0x4c7a3a, [x, 0.24, z]);
  },
  hedge: (b, x, z, len, ry = 0) => {
    b.add(new THREE.BoxGeometry(len, 0.7, 0.6), 0x3f5a44, [x, 0.35, z], [0, ry, 0]);
    b.add(new THREE.BoxGeometry(len - 0.2, 0.2, 0.5), 0x4c7a3a, [x, 0.75, z], [0, ry, 0]);
  },
  planter: (b, x, z, rnd) => {
    b.add(new THREE.BoxGeometry(1.2, 0.6, 1.2), 0x8d8578, [x, 0.3, z]);
    b.add(new THREE.BoxGeometry(1, 0.1, 1), 0x4a3a2a, [x, 0.6, z]);
    b.add(new THREE.SphereGeometry(0.5, 8, 6), 0x4c7a3a, [x, 0.9, z]);
    for (let i = 0; i < 5; i++) b.add(new THREE.SphereGeometry(0.07, 6, 5), [0xd62828, 0xffb703, 0xff4d9d][i % 3], [x + (rnd() - 0.5) * 0.8, 1.2, z + (rnd() - 0.5) * 0.8]);
  },
  lampVintage: (b, lb, x, z) => {
    b.add(new THREE.CylinderGeometry(0.07, 0.11, 3.6, 8), 0x2b2f36, [x, 1.8, z]);
    b.add(new THREE.SphereGeometry(0.12, 8, 6), 0x2b2f36, [x, 3.65, z]);
    b.add(new THREE.BoxGeometry(0.9, 0.06, 0.06), 0x2b2f36, [x, 3.5, z]);
    [-0.42, 0.42].forEach((o) => {
      b.add(new THREE.ConeGeometry(0.16, 0.22, 6), 0x2b2f36, [x + o, 3.42, z]);
      lb.add(new THREE.SphereGeometry(0.11, 8, 6), 0xffe9a0, [x + o, 3.3, z]);
    });
  },
  bollardChain: (b, x0, z0, x1, z1, n) => {
    for (let i = 0; i <= n; i++) {
      const t = i / n, x = x0 + (x1 - x0) * t, z = z0 + (z1 - z0) * t;
      b.add(new THREE.CylinderGeometry(0.07, 0.09, 0.7, 8), 0x2b2f36, [x, 0.35, z]);
      b.add(new THREE.SphereGeometry(0.09, 8, 6), 0x3a3f45, [x, 0.72, z]);
      if (i < n) {
        const nx = x0 + (x1 - x0) * ((i + 1) / n), nz = z0 + (z1 - z0) * ((i + 1) / n);
        const mx = (x + nx) / 2, mz = (z + nz) / 2;
        const len = Math.hypot(nx - x, nz - z);
        const ry = Math.atan2(nx - x, nz - z);
        b.add(new THREE.CylinderGeometry(0.02, 0.02, len, 4), 0x3a3f45, [mx, 0.55, mz], [Math.PI / 2, 0, ry + Math.PI / 2]);
      }
    }
  },
  railing: (b, x0, x1, z, ry = 0) => {
    const len = Math.abs(x1 - x0);
    b.add(new THREE.BoxGeometry(len, 0.07, 0.07), 0x5a6068, [(x0 + x1) / 2, 1.0, z], [0, ry, 0]);
    b.add(new THREE.BoxGeometry(len, 0.05, 0.05), 0x5a6068, [(x0 + x1) / 2, 0.6, z], [0, ry, 0]);
    for (let x = x0; x <= x1; x += 1.4) b.add(new THREE.BoxGeometry(0.07, 1.05, 0.07), 0x5a6068, [x, 0.52, z], [0, ry, 0]);
  },
  stele: (b, lb, x, z, ry) => {
    b.add(new THREE.BoxGeometry(1.1, 2.2, 0.35), 0x6f6a60, [x, 1.1, z], [0, ry, 0]);
    b.add(new THREE.BoxGeometry(1.3, 0.25, 0.55), 0x8d8578, [x, 0.12, z], [0, ry, 0]);
    lb.add(new THREE.PlaneGeometry(0.85, 1.5), 0xf6ecd9, [x - Math.sin(ry) * 0.19, 1.25, z - Math.cos(ry) * 0.19], [0, ry, 0]);
  },
  cannon: (b, x, z, ry) => {
    b.add(new THREE.BoxGeometry(0.7, 0.5, 1.6), 0x5a4632, [x, 0.55, z], [0, ry, 0]);
    [-0.45, 0.45].forEach((o) => b.add(new THREE.CylinderGeometry(0.42, 0.42, 0.12, 12), 0x3a3f45, [x + o, 0.42, z + 0.3], [0, 0, Math.PI / 2]));
    b.add(new THREE.CylinderGeometry(0.14, 0.22, 1.9, 10), 0x4a4f57, [x, 0.95, z - 0.5], [Math.PI / 2 - 0.18, ry, 0]);
    for (let i = 0; i < 3; i++) b.add(new THREE.SphereGeometry(0.14, 8, 6), 0x2b2f36, [x + 0.9 + (i % 2) * 0.24, 0.14 + Math.floor(i / 2) * 0.24, z + 0.6]);
  },
  flagPole: (b, x, z) => {
    b.add(new THREE.CylinderGeometry(0.05, 0.07, 6, 8), 0xd9d2c2, [x, 3, z]);
    b.add(new THREE.SphereGeometry(0.09, 8, 6), 0xe8b83a, [x, 6.05, z]);
    [0xf4f1e8, 0x2b6cb0, 0xd62828].forEach((c, i) => b.add(new THREE.BoxGeometry(1.5, 0.3, 0.03), c, [x + 0.78, 5.6 - i * 0.3, z]));
  },
  fountain: (b, lb, x, z) => {
    b.add(new THREE.CylinderGeometry(2.6, 2.8, 0.7, 20), 0x8d8578, [x, 0.35, z]);
    lb.add(new THREE.CylinderGeometry(2.35, 2.35, 0.1, 20), 0x3a86ff, [x, 0.68, z]);
    b.add(new THREE.CylinderGeometry(0.35, 0.5, 1.2, 12), 0x8d8578, [x, 1.2, z]);
    lb.add(new THREE.ConeGeometry(0.28, 1.6, 10), 0xbfe3f2, [x, 2.4, z]);
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      lb.add(new THREE.SphereGeometry(0.09, 6, 5), 0xbfe3f2, [x + Math.cos(a) * 0.8, 2.6 + Math.sin(i) * 0.2, z + Math.sin(a) * 0.8]);
    }
  },
  boat: (b, x, z, ry) => {
    b.add(new THREE.BoxGeometry(1.6, 0.7, 4.4), 0x2b6cb0, [x, 0.35, z], [0, ry, 0]);
    b.add(new THREE.ConeGeometry(0.8, 1.4, 4), 0x2b6cb0, [x, 0.35, z - 2.6], [Math.PI / 2, ry + Math.PI / 4, 0]);
    b.add(new THREE.BoxGeometry(1.2, 0.8, 1.6), 0xf4f1e8, [x, 1.05, z + 0.6], [0, ry, 0]);
    b.add(new THREE.CylinderGeometry(0.04, 0.04, 2, 6), 0x5a4632, [x, 2, z + 0.6]);
    b.add(new THREE.BoxGeometry(0.5, 0.3, 0.05), 0xd62828, [x + 0.25, 2.8, z + 0.6]);
  },
  lifeRing: (b, x, z) => {
    b.add(new THREE.CylinderGeometry(0.05, 0.05, 1.2, 6), 0x5a4632, [x, 0.6, z]);
    b.add(new THREE.TorusGeometry(0.3, 0.09, 8, 16), 0xd62828, [x, 1.05, z]);
    [0, 1, 2, 3].forEach((i) => b.add(new THREE.BoxGeometry(0.12, 0.12, 0.1), 0xf4f1e8, [x + Math.cos(i * 1.57) * 0.3, 1.05 + Math.sin(i * 1.57) * 0.3, z]));
  },
  crates: (b, x, z, rnd) => {
    for (let i = 0; i < 3; i++) b.add(new THREE.BoxGeometry(0.7, 0.7, 0.7), 0x8a6a44, [x + (rnd() - 0.5) * 1.4, 0.35 + (i === 2 ? 0.7 : 0), z + (rnd() - 0.5) * 1.2], [0, rnd(), 0]);
    b.add(new THREE.CylinderGeometry(0.32, 0.32, 0.85, 10), 0x5a5f66, [x + 1.1, 0.42, z]);
    b.add(new THREE.CylinderGeometry(0.32, 0.32, 0.85, 10), 0x8a4a2a, [x + 1.1, 0.42, z + 0.75]);
  },
  balloonBunch: (b, lb, x, z, rnd) => {
    b.add(new THREE.CylinderGeometry(0.03, 0.03, 1.4, 5), 0x5a4632, [x, 0.7, z]);
    const cols = [0xd62828, 0xffb703, 0x3a86ff, 0x70e000, 0xff4d9d];
    for (let i = 0; i < 5; i++) {
      const ox = (rnd() - 0.5) * 0.7, oz = (rnd() - 0.5) * 0.7, oy = 1.7 + rnd() * 0.6;
      b.add(new THREE.CylinderGeometry(0.008, 0.008, oy - 1.2, 3), 0xd9d2c2, [x + ox / 2, (oy + 1.2) / 2, z + oz / 2], [0, 0, ox * 0.3]);
      lb.add(new THREE.SphereGeometry(0.22, 10, 8), cols[i], [x + ox, oy, z + oz], [0, 0, 0], [1, 1.2, 1]);
    }
  },
  garland: (b, lb, x0, x1, z, y) => {
    [x0, x1].forEach((x) => b.add(new THREE.CylinderGeometry(0.05, 0.07, y, 6), 0x5a4632, [x, y / 2, z]));
    const cols = [0xd62828, 0xffb703, 0x3a86ff, 0x70e000, 0xff4d9d, 0xf4f1e8];
    const n = 12;
    for (let i = 0; i <= n; i++) {
      const t = i / n, x = x0 + (x1 - x0) * t;
      const sag = Math.sin(t * Math.PI) * 0.5;
      lb.add(new THREE.ConeGeometry(0.16, 0.34, 3), cols[i % cols.length], [x, y - sag - 0.2, z], [Math.PI, 0, 0]);
    }
  },
  posterStand: (b, lb, x, z, ry) => {
    b.add(new THREE.BoxGeometry(1.3, 2, 0.18), 0x2b2f36, [x, 1.1, z], [0, ry, 0]);
    b.add(new THREE.BoxGeometry(1.5, 0.15, 0.4), 0x2b2f36, [x, 0.08, z], [0, ry, 0]);
    lb.add(new THREE.PlaneGeometry(1.1, 1.6), 0xf6ecd9, [x - Math.sin(ry) * 0.1, 1.15, z - Math.cos(ry) * 0.1], [0, ry, 0]);
    lb.add(new THREE.PlaneGeometry(1.1, 0.35), 0xd62828, [x - Math.sin(ry) * 0.11, 1.8, z - Math.cos(ry) * 0.11], [0, ry, 0]);
  },
  cart: (b, lb, x, z, ry) => {
    b.add(new THREE.BoxGeometry(1.3, 0.9, 0.8), 0xf4f1e8, [x, 0.85, z], [0, ry, 0]);
    b.add(new THREE.BoxGeometry(1.35, 0.12, 0.85), 0xd62828, [x, 1.35, z], [0, ry, 0]);
    [-0.5, 0.5].forEach((o) => b.add(new THREE.CylinderGeometry(0.22, 0.22, 0.08, 10), 0x2b2f36, [x + o, 0.22, z], [0, 0, Math.PI / 2]));
    b.add(new THREE.CylinderGeometry(0.03, 0.03, 1.6, 6), 0x5a6068, [x, 2.1, z]);
    lb.add(new THREE.ConeGeometry(1.1, 0.5, 10), 0xffb703, [x, 2.9, z]);
  },
  toolbox: (b, x, z) => {
    b.add(new THREE.BoxGeometry(0.6, 0.3, 0.3), 0xd62828, [x, 0.15, z]);
    b.add(new THREE.BoxGeometry(0.3, 0.06, 0.05), 0x2b2f36, [x, 0.33, z]);
    b.add(new THREE.BoxGeometry(0.35, 0.05, 0.08), 0x8d949c, [x + 0.5, 0.03, z + 0.2], [0, 0.5, 0]);
    b.add(new THREE.BoxGeometry(0.3, 0.05, 0.08), 0x8d949c, [x + 0.4, 0.03, z - 0.25], [0, -0.4, 0]);
  },
  pipes: (b, x, z) => {
    for (let i = 0; i < 3; i++) b.add(new THREE.CylinderGeometry(0.16, 0.16, 2.2, 10), 0x6f757c, [x, 0.16 + (i === 2 ? 0.3 : 0), z + (i - 1) * 0.33], [0, 0, Math.PI / 2]);
  },
  manholeCover: (b, x, z) => b.add(new THREE.CylinderGeometry(0.45, 0.45, 0.06, 14), 0x3a3f45, [x, 0.3, z], [0.35, 0.4, 0.2]),
  dirt: (b, x, z) => b.add(new THREE.ConeGeometry(0.7, 0.5, 10), 0x6b4a3a, [x, 0.25, z]),
  shovel: (b, x, z) => {
    b.add(new THREE.CylinderGeometry(0.025, 0.025, 1.3, 5), 0x8a6a44, [x, 0.6, z], [0, 0, 0.5]);
    b.add(new THREE.BoxGeometry(0.2, 0.28, 0.04), 0x8d949c, [x - 0.32, 0.12, z], [0, 0, 0.5]);
  },
  barrierTape: (b, lb, x0, x1, z) => {
    [x0, x1].forEach((x) => {
      b.add(new THREE.CylinderGeometry(0.04, 0.06, 0.9, 6), 0xd62828, [x, 0.45, z]);
      b.add(new THREE.ConeGeometry(0.14, 0.2, 8), 0xff6a00, [x, 0.95, z]);
    });
    lb.add(new THREE.BoxGeometry(Math.abs(x1 - x0), 0.08, 0.02), 0xffb703, [(x0 + x1) / 2, 0.8, z]);
  },
  van: (b, x, z, ry) => {
    b.add(new THREE.BoxGeometry(1.9, 1.8, 4.4), 0xe8e4da, [x, 1.2, z], [0, ry, 0]);
    b.add(new THREE.BoxGeometry(1.9, 0.9, 1.2), 0xe8e4da, [x, 0.85, z - 2.6], [0, ry, 0]);
    b.add(new THREE.BoxGeometry(1.8, 0.5, 0.1), 0x1c2b3a, [x, 1.3, z - 3.15], [0, ry, 0]);
    [[-0.9, -1.4], [0.9, -1.4], [-0.9, 1.4], [0.9, 1.4]].forEach(([ox, oz]) => b.add(new THREE.CylinderGeometry(0.34, 0.34, 0.25, 10), 0x141414, [x + ox, 0.34, z + oz], [0, 0, Math.PI / 2]));
    b.add(new THREE.BoxGeometry(1.92, 0.3, 4.4), 0x2b6cb0, [x, 0.62, z], [0, ry, 0]);
  },
  fisher: (b, x, z, ry, rnd) => {
    P.pedestrian(b, x, z, ry, rnd);
    b.add(new THREE.CylinderGeometry(0.015, 0.03, 2.6, 5), 0x5a4632, [x + 0.3, 1.6, z - 0.6], [0.9, ry, 0]);
  },
  wreath: (b, x, z) => {
    b.add(new THREE.TorusGeometry(0.4, 0.12, 8, 16), 0x3f5a44, [x, 0.45, z], [0.4, 0, 0]);
    b.add(new THREE.BoxGeometry(0.12, 0.5, 0.03), 0xd62828, [x, 0.3, z - 0.3], [0.4, 0, 0.3]);
    b.add(new THREE.BoxGeometry(0.12, 0.5, 0.03), 0xd62828, [x, 0.3, z - 0.3], [0.4, 0, -0.3]);
    for (let i = 0; i < 6; i++) b.add(new THREE.SphereGeometry(0.06, 6, 5), 0xd62828, [x + Math.cos(i) * 0.4, 0.45 + Math.sin(i) * 0.35, z - 0.1]);
  },
  eternalFlame: (b, lb, x, z) => {
    b.add(new THREE.CylinderGeometry(0.7, 0.9, 0.35, 5), 0x8d8578, [x, 0.17, z]);
    b.add(new THREE.ConeGeometry(0.35, 0.5, 5), 0xe8b83a, [x, 0.5, z]);
    lb.add(new THREE.ConeGeometry(0.22, 0.8, 8), 0xff6a00, [x, 0.95, z]);
    lb.add(new THREE.ConeGeometry(0.12, 0.55, 8), 0xffe9a0, [x, 0.85, z]);
  },
  granitePlates: (b, lb, x, z, ry, n) => {
    for (let i = 0; i < n; i++) {
      const ox = x + (i - (n - 1) / 2) * 1.1;
      b.add(new THREE.BoxGeometry(1, 0.7, 0.2), 0x2b2f36, [ox, 0.35, z], [0, ry, 0]);
      lb.add(new THREE.PlaneGeometry(0.8, 0.45), 0xd9c27a, [ox - Math.sin(ry) * 0.11, 0.4, z - Math.cos(ry) * 0.11], [0, ry, 0]);
    }
  },
  photoPerson: (b, x, z, ry, rnd) => {
    P.pedestrian(b, x, z, ry, rnd);
    b.add(new THREE.BoxGeometry(0.08, 0.35, 0.08), 0x2b3038, [x + 0.2, 1.35, z - 0.15], [-0.9, ry, 0]);
    b.add(new THREE.BoxGeometry(0.09, 0.16, 0.03), 0x141414, [x + 0.2, 1.5, z - 0.3]);
  },
  kid: (b, x, z, rnd) => {
    const c = [0xffb703, 0xff4d9d, 0x70e000][Math.floor(rnd() * 3)];
    b.add(new THREE.BoxGeometry(0.1, 0.3, 0.1), 0x2b3038, [x - 0.06, 0.15, z]);
    b.add(new THREE.BoxGeometry(0.1, 0.3, 0.1), 0x2b3038, [x + 0.06, 0.15, z]);
    b.add(new THREE.CylinderGeometry(0.11, 0.14, 0.35, 8), c, [x, 0.48, z]);
    b.add(new THREE.SphereGeometry(0.1, 8, 6), 0xe8b98a, [x, 0.75, z]);
  },
  worker: (b, x, z, rnd) => {
    P.pedestrian(b, x, z, rnd() * 6, rnd);
    b.add(new THREE.SphereGeometry(0.15, 8, 6, 0, Math.PI * 2, 0, Math.PI / 2), 0xff6a00, [x, 1.32, z]);
  },
  seagulls: (b, n, x, z, rnd) => {
    for (let i = 0; i < n; i++) {
      const gx = x + (rnd() - 0.5) * 6, gz = z + (rnd() - 0.5) * 4, gy = 2 + rnd() * 3;
      b.add(new THREE.SphereGeometry(0.09, 6, 5), 0xf4f1e8, [gx, gy, gz], [0, rnd() * 6, 0], [1.4, 0.8, 0.8]);
      b.add(new THREE.BoxGeometry(0.5, 0.02, 0.12), 0xd9d2c2, [gx, gy + 0.05, gz], [0, rnd() * 6, 0.3]);
    }
  },
  buoys: (b, lb, x, z, n) => {
    for (let i = 0; i < n; i++) lb.add(new THREE.SphereGeometry(0.22, 8, 6), i % 2 ? 0x70e000 : 0xd62828, [x + i * 3, 0.15, z + Math.sin(i) * 1.5]);
  },
  navLights: (lb, x, y, z) => {
    lb.add(new THREE.SphereGeometry(0.16, 8, 6), 0xff2222, [x - 1.6, y, z]);
    lb.add(new THREE.SphereGeometry(0.16, 8, 6), 0x70e000, [x + 1.6, y, z]);
  },
  ladder: (b, x, z, ry) => {
    [-0.25, 0.25].forEach((o) => b.add(new THREE.BoxGeometry(0.06, 3.4, 0.06), 0x8d949c, [x + o, 1.6, z], [0.25, ry, 0]));
    for (let i = 0; i < 7; i++) b.add(new THREE.BoxGeometry(0.5, 0.05, 0.05), 0x8d949c, [x, 0.3 + i * 0.45, z - 0.1 - i * 0.11], [0.25, ry, 0]);
  },
  buckets: (b, x, z, rnd) => {
    for (let i = 0; i < 3; i++) b.add(new THREE.CylinderGeometry(0.14, 0.11, 0.24, 8), [0xd62828, 0x3a86ff, 0x70e000][i], [x + i * 0.3, 0.12, z + (rnd() - 0.5) * 0.3]);
  },
  pigeons: (b, n, x, z, rnd) => { for (let i = 0; i < n; i++) P.pigeon(b, x + (rnd() - 0.5) * 4, z + (rnd() - 0.5) * 3, rnd); },
};
