import { create } from 'zustand';

export const useGameStore = create((set) => ({
  screen: 'menu',           // menu | levelSelect | playing | gameOver | win
  currentLevel: null,       // 1 | 2
  distance: 0,
  speed: 0,
  health: 100,
  score: 0,
  setScreen: (screen) => set({ screen }),
  setCurrentLevel: (lvl) => set({ currentLevel: lvl }),
  addScore: (n) => set((s) => ({ score: s.score + n })),
  damage: (n) => set((s) => {
    const health = Math.max(0, s.health - n);
    return { health, screen: health === 0 ? 'gameOver' : s.screen };
  }),
  win: () => set({ screen: 'win' }),
  resetRun: () => set({ distance: 0, speed: 0, health: 100, score: 0 }),
}));
