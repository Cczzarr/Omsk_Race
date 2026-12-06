import { useEffect, useRef, useState } from 'react';
import { useGameStore } from '../store/gameStore';
import { LEVELS } from '../game/levels';
import { Engine } from '../game/engine';
import { setupInput } from '../utils/input';
import { HUD } from './HUD';

export function Game() {
  const containerRef = useRef(null);
  const lvlId = useGameStore((s) => s.currentLevel);
  const damage = useGameStore((s) => s.damage);
  const addScore = useGameStore((s) => s.addScore);
  const win = useGameStore((s) => s.win);
  const setScreen = useGameStore((s) => s.setScreen);

  const [stats, setStats] = useState({ distance: 0, speed: 0 });

  // ← ДОБАВЛЕНО: ref для актуальных stats, чтобы колбэк видел свежие значения
  const statsRef = useRef(stats);
  useEffect(() => {
    statsRef.current = stats;
  }, [stats]);

  useEffect(() => {
    setupInput();
    const level = LEVELS.find((l) => l.id === lvlId);
    let disposed = false;

    const engine = new Engine(containerRef.current, level, (type, arg) => {
      if (disposed) return;
      if (type === 'tick') setStats(arg);
      if (type === 'hit') damage(arg);
      if (type === 'win') {
        // ← ИСПРАВЛЕНО: читаем из ref, а не из замкнутого stats
        addScore(100 + Math.round(statsRef.current.distance / 10));
        win();
        setScreen('gameOver');
      }
    });

    return () => {
      disposed = true;
      engine.dispose();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lvlId]);

  return (
    <div className="game-root">
      <div ref={containerRef} className="canvas-host" />
      <HUD distance={stats.distance} speed={stats.speed} />
      <button className="quit" onClick={() => setScreen('menu')}>
        Выйти
      </button>
    </div>
  );
}
