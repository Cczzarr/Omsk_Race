// Глобальный ввод (A/D/W/S/стрелки)
export const input = { w: false, s: false, a: false, d: false };

const map = {
  KeyW: 'w', KeyS: 's', KeyA: 'a', KeyD: 'd',
  ArrowUp: 'w', ArrowDown: 's', ArrowLeft: 'a', ArrowRight: 'd',
};

export function setupInput() {
  window.addEventListener('keydown', (e) => {
    if (map[e.code]) input[map[e.code]] = true;
  });
  window.addEventListener('keyup', (e) => {
    if (map[e.code]) input[map[e.code]] = false;
  });
}
