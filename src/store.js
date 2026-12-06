import { create } from 'zustand';
import { audio } from './audio';

const SAVE_KEY = 'pazik_omsk_v4';
const load = () => { try { return JSON.parse(localStorage.getItem(SAVE_KEY)) || {}; } catch { return {}; } };
const saved = load();

export const FARE = 35;

export const LEVELS = [
  {
    id: 1, route: 69, name: 'Левый берег — Соборная', desc: 'Дневной Омск. Шесть достопримечательностей, пять остановок, встречка лихая.',
    length: 1560, topSpeed: 24, traffic: 0.8, night: false,
    sky: { top: 0x2f6fb5, horizon: 0xbfe3f2, sun: 0xfff4d6, sunDir: [0.35, 0.62, -0.4], fog: 0xcfe4ee, fogD: 0.0075 },
    ground: 0x6f8f5a, road: 0x3c4046, stripe: 0xf2f2ee,
    stops: [
      { z: -250, name: 'Ул. Ленина' }, { z: -600, name: 'Театральная' }, { z: -950, name: 'Крепость' },
      { z: -1280, name: 'Набережная' }, { z: -1520, name: 'Соборная (конечная)' },
    ],
      signals: [-420, -820, -1180], rush: 1.0,
    landmarks: [
      { z: -170, side: 1, key: 'lyuba', name: 'Любочка', emoji: '☂️' },
      { z: -400, side: -1, key: 'stepanych', name: 'Слесарь Степаныч', emoji: '🔧' },
      { z: -680, side: -1, key: 'theatre', name: 'Драмтеатр', emoji: '🎭' },
      { z: -920, side: 1, key: 'river', name: 'Речной вокзал', emoji: '⚓' },
      { z: -1130, side: -1, key: 'fortress', name: 'Омская крепость', emoji: '🏰' },
      { z: -1400, side: 1, key: 'cathedral', name: 'Успенский собор', emoji: '⛪' },
    ],
    stars: [350, 650, 950],
  },
  {
    id: 2, route: 307, name: 'М-51 — Юбилейный мост', desc: 'Закат, скорость выше, трафик гуще. Пролети под красными пилонами моста.',
    length: 2060, topSpeed: 33, traffic: 1.35, night: true,
    sky: { top: 0x2b1e4e, horizon: 0xff8c5a, sun: 0xffb36b, sunDir: [-0.5, 0.16, -0.6], fog: 0x6e4a52, fogD: 0.0105 },
    ground: 0x4c4a40, road: 0x2b2d33, stripe: 0xffe9a8,
    stops: [
      { z: -380, name: 'Развилка' }, { z: -860, name: 'Цирк' }, { z: -1350, name: 'Стела' },
      { z: -1780, name: 'Мост (конечная)' },
    ],
        signals: [-520, -1050, -1620], rush: 1.5,
    landmarks: [
      { z: -240, side: 1, key: 'sphere', name: 'Шар «Держава»', emoji: '🟡' },
      { z: -760, side: -1, key: 'circus', name: 'Омский цирк', emoji: '🎪' },
      { z: -1180, side: 1, key: 'billboard', name: '«Омск — город-сад»', emoji: '🌳' },
      { z: -1560, side: 0, key: 'bridge', name: 'Юбилейный мост', emoji: '🌉' },
      { z: -1900, side: -1, key: 'obelisk', name: 'Город трудовой доблести', emoji: '🎖️' },
    ],
    stars: [400, 750, 1100],
  },
];

export const DIFFS = [
  {
    id: 0, name: 'Стажёр', tag: 'учебный рейс',
    desc: 'Редкий медленный поток, подсказки торможения и маркеры ям, широкая зона посадки, мягкие повреждения. Касса ×0.8.',
    traffic: 0.45, oncoming: 0.25, carMin: 6, carMax: 10, oncMin: 9, oncMax: 13,
    dmg: 0.5, curbDmg: 1, cooldown: 1.6,
    qteMs: 2600, hazardMs: 1700,
    topMul: 0.85, grip: 12, steerDeg: 28, steerRate: 4.2,
    hazardDensity: 0.6, cones: 1, burst: 0,
    boardIn: 20, boardOut: -12, boardX: 2.6, boardSpeed: 2.0,
    hintDist: 150, hints: 2,
    missPenalty: 15, scoreMul: 0.8, starMul: 0.75,
  },
  {
    id: 1, name: 'Водила', tag: 'обычный рейс',
    desc: 'Живой поток со встречкой, стандартные повреждения и окна QTE, обычные подсказки остановок. Касса ×1.0.',
    traffic: 1.0, oncoming: 0.45, carMin: 8, carMax: 13, oncMin: 12, oncMax: 18,
    dmg: 1.0, curbDmg: 3, cooldown: 1.2,
    qteMs: 1700, hazardMs: 1100,
    topMul: 1.0, grip: 10, steerDeg: 30, steerRate: 4.6,
    hazardDensity: 1.0, cones: 2, burst: 0.15,
    boardIn: 14, boardOut: -8, boardX: 3.2, boardSpeed: 1.4,
    hintDist: 110, hints: 1,
    missPenalty: 30, scoreMul: 1.0, starMul: 1.0,
  },
  {
    id: 2, name: 'Лихач', tag: 'смена на износ',
    desc: 'Плотный быстрый поток, парные спавны, больше ям и ремзон, злые повреждения, короткие окна QTE и узкая посадка. Зато касса ×1.6.',
    traffic: 1.9, oncoming: 0.6, carMin: 10, carMax: 16, oncMin: 16, oncMax: 24,
    dmg: 1.6, curbDmg: 6, cooldown: 0.7,
    qteMs: 1100, hazardMs: 750,
    topMul: 1.15, grip: 7.5, steerDeg: 34, steerRate: 5.6,
    hazardDensity: 1.6, cones: 3, burst: 0.4,
    boardIn: 10, boardOut: -5, boardX: 4.0, boardSpeed: 1.0,
    hintDist: 70, hints: 0,
    missPenalty: 60, scoreMul: 1.6, starMul: 1.3,
  },
];

const persist = (s) => localStorage.setItem(SAVE_KEY, JSON.stringify({ best: s.best, unlocked: s.unlocked, settings: s.settings }));

export const useGameStore = create((set, get) => ({
  screen: 'menu', runId: 0, levelId: 1, paused: false, countdown: 0,
  touch: typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches,
  settings: { quality: 'high', shake: true, volume: 0.8, diff: 1, ...(saved.settings || {}) },
  best: saved.best || {}, unlocked: saved.unlocked || 1,
  health: 100, score: 0, passengers: 0, found: 0, hud: { speed: 0, dist: 0, signal: null },
  stopsServed: 0, stopsMissed: 0, time: 0,
  qte: null, stopPrompt: null, flash: null, toasts: [], result: null,
  setScreen: (screen) => set({ screen }),
  setPaused: (paused) => set({ paused }),
  togglePause: () => { set({ paused: !get().paused }); audio.click(); },
  setSetting: (k, v) => {
    const settings = { ...get().settings, [k]: v };
    set({ settings }); persist(get());
    if (k === 'volume') audio.setVolume(v);
  },
  toggleMute: () => {
    const s = get().settings;
    const v = s.volume > 0 ? 0 : (s.lastVol || 0.8);
    set({ settings: { ...s, volume: v, lastVol: s.volume > 0 ? s.volume : s.lastVol } });
    persist(get()); audio.setVolume(v);
  },
  startRun: (levelId) => {
    audio.unlock(); audio.click();
    set({
      screen: 'game', levelId, runId: get().runId + 1, paused: false, countdown: 3,
      health: 100, score: 0, passengers: 0, found: 0, stopsServed: 0, stopsMissed: 0,
      time: 0, hud: { speed: 0, dist: 0, signal: null }, qte: null, stopPrompt: null, flash: null, result: null, toasts: [],
    });
  },
  setHUD: (hud) => set({ hud }),
  setCountdown: (countdown) => set({ countdown }),
  setStopPrompt: (stopPrompt) => set({ stopPrompt }),
  addScore: (n) => set((s) => ({ score: Math.max(0, s.score + n) })),
  addPassengers: (n) => set((s) => ({ passengers: s.passengers + n })),
  damage: (n, reason) => {
    const health = Math.max(0, get().health - n);
    set({ health, flash: { id: Date.now(), type: 'red' } });
    if (health <= 0) get().finish(false, reason);
  },
  landmarkFound: (name, emoji) => {
    set((s) => ({ found: s.found + 1, score: s.score + 25, flash: { id: Date.now(), type: 'blue' } }));
    get().toast('landmark', `${emoji} ${name} · +25 ₽`);
    audio.bell();
  },
  toast: (type, text) => {
    const id = Date.now() + Math.random();
    set((s) => ({ toasts: [...s.toasts.slice(-3), { id, type, text }] }));
    setTimeout(() => set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) })), 2800);
  },
  setQTE: (qte) => set({ qte }),
  qteFeedback: (index, ok) => set((s) => s.qte ? { qte: { ...s.qte, feedback: { index, ok, t: Date.now() } } } : {}),
  finish: (won, reason) => {
    if (get().screen !== 'game') return;
    const s = get();
    const lvl = LEVELS.find((l) => l.id === s.levelId);
    const diff = DIFFS[s.settings.diff];
    const healthBonus = won ? Math.round(s.health) : 0;
    const finishBonus = won ? 150 : 0;
    const total = Math.round((s.score + healthBonus + finishBonus) * diff.scoreMul);
    const thresholds = lvl.stars.map((t) => Math.round(t * diff.starMul));
    const stars = !won ? 0 : total >= thresholds[2] ? 3 : total >= thresholds[1] ? 2 : 1;
    const prev = s.best[s.levelId];
    const record = won && (!prev || total > prev.score);
    const best = { ...s.best };
    if (won) best[s.levelId] = { score: Math.max(total, prev?.score || 0), stars: Math.max(stars, prev?.stars || 0) };
    const unlocked = won && s.levelId === 1 ? Math.max(s.unlocked, 2) : s.unlocked;
    set({
      screen: 'results', qte: null, stopPrompt: null, paused: false, best, unlocked,
      result: {
        won, reason, total, stars, record, healthBonus, finishBonus, fares: s.score,
        passengers: s.passengers, found: s.found, landmarksTotal: lvl.landmarks.length,
        stopsServed: s.stopsServed, stopsTotal: lvl.stops.length, stopsMissed: s.stopsMissed,
        time: s.time, levelId: s.levelId, diffId: diff.id, scoreMul: diff.scoreMul, thresholds,
      },
    });
    persist(get());
    if (won) audio.fanfare(); else audio.crash();
  },
}));
