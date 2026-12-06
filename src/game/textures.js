import * as THREE from 'three';

const cache = new Map();
function canvasTex(key, w, h, draw) {
  if (cache.has(key)) return cache.get(key);
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  cache.set(key, t); return t;
}

export function windowsTex(facade, night, seed) {
  return canvasTex(`win_${facade}_${night}_${seed}`, 128, 256, (g, w, h) => {
    g.fillStyle = facade; g.fillRect(0, 0, w, h);
    const cols = 5, rows = 11;
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
      const lit = night && ((r * 7 + c * 13 + seed * 31) % 5 < 2);
      g.fillStyle = lit ? '#ffd98a' : (night ? '#141c2a' : '#2c3e50');
      g.fillRect(10 + c * 23, 10 + r * 22, 15, 14);
      if (!night) { g.fillStyle = 'rgba(255,255,255,.25)'; g.fillRect(10 + c * 23, 10 + r * 22, 15, 4); }
    }
  });
}
export function windowsEmissive(seed) {
  return canvasTex(`winE_${seed}`, 128, 256, (g, w, h) => {
    g.fillStyle = '#000'; g.fillRect(0, 0, w, h);
    for (let r = 0; r < 11; r++) for (let c = 0; c < 5; c++) {
      if ((r * 7 + c * 13 + seed * 31) % 5 < 2) { g.fillStyle = '#ffcf7a'; g.fillRect(10 + c * 23, 10 + r * 22, 15, 14); }
    }
  });
}
export function textTex(key, text, { w = 512, h = 128, bg = '#f6ecd9', fg = '#20242c', font = '900 64px Rubik, sans-serif', border = '#fb8500' } = {}) {
  return canvasTex(`txt_${key}`, w, h, (g) => {
    g.fillStyle = bg; g.fillRect(0, 0, w, h);
    g.strokeStyle = border; g.lineWidth = 10; g.strokeRect(5, 5, w - 10, h - 10);
    g.fillStyle = fg; g.font = font; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText(text, w / 2, h / 2 + 4);
  });
}
export function routeSignTex(route) {
  return canvasTex(`route_${route}`, 256, 96, (g, w, h) => {
    g.fillStyle = '#1a1a1a'; g.fillRect(0, 0, w, h);
    g.fillStyle = '#ffb703'; g.font = '900 58px "Russo One", sans-serif';
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText(String(route), w / 2, h / 2 + 2);
  });
}
export function softDot() {
  return canvasTex('dot', 64, 64, (g) => {
    const gr = g.createRadialGradient(32, 32, 2, 32, 32, 30);
    gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = gr; g.fillRect(0, 0, 64, 64);
  });
}
export function cloudTex() {
  return canvasTex('cloud', 256, 128, (g) => {
    g.clearRect(0, 0, 256, 128);
    const blob = (x, y, r) => { const gr = g.createRadialGradient(x, y, r * 0.2, x, y, r); gr.addColorStop(0, 'rgba(255,255,255,.85)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); };
    blob(80, 74, 46); blob(130, 62, 52); blob(180, 76, 42); blob(110, 84, 40);
  });
}
