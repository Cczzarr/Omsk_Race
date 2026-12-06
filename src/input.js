const state = { w: false, s: false, a: false, d: false, space: false };
const queue = [];
let attached = false, active = false;
const MAP = { KeyW: 'w', KeyS: 's', KeyA: 'a', KeyD: 'd', ArrowUp: 'w', ArrowDown: 's', ArrowLeft: 'a', ArrowRight: 'd', Space: 'space' };
const QTE_CODES = ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Space'];

function onDown(e) {
  if (active && (e.code.startsWith('Arrow') || e.code === 'Space')) e.preventDefault();
  if (MAP[e.code]) state[MAP[e.code]] = true;
  if (active && QTE_CODES.includes(e.code) && !e.repeat) queue.push(e.code);
  if (active && (e.code === 'Escape' || e.code === 'KeyP') && !e.repeat) queue.push('PAUSE');
}
function onUp(e) { if (MAP[e.code]) state[MAP[e.code]] = false; }

export const input = {
  get w() { return state.w; }, get s() { return state.s || state.space; },
  get a() { return state.a; }, get d() { return state.d; },
  setKey(k, v) { state[k] = v; },
  emit(code) { queue.push(code); },
  drain() { const q = queue.splice(0); return q; },
  attach() {
    active = true;
    if (!attached) {
      attached = true;
      window.addEventListener('keydown', onDown);
      window.addEventListener('keyup', onUp);
      window.addEventListener('blur', () => { for (const k in state) state[k] = false; });
    }
  },
  detach() { active = false; for (const k in state) state[k] = false; queue.length = 0; },
};
