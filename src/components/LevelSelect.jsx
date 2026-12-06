import { useGameStore } from '../store/gameStore';
import { LEVELS } from '../game/levels';

export function LevelSelect() {
  const setScreen = useGameStore((s) => s.setScreen);
  const setLevel = useGameStore((s) => s.setCurrentLevel);
  const reset = useGameStore((s) => s.resetRun);

  const start = (lvl) => {
    setLevel(lvl.id);
    reset();
    setScreen('playing');
  };

  return (
    <div className="screen">
      <h2>Выбери маршрут</h2>
      <div className="levels">
        {LEVELS.map((lvl) => (
          <div key={lvl.id} className="level-card" onClick={() => start(lvl)}>
            <div className="title">{lvl.id}. {lvl.name}</div>
            <div className="desc">{lvl.description}</div>
            <div className="meta">Дистанция: {lvl.length} м</div>
          </div>
        ))}
      </div>
      <button className="back" onClick={() => setScreen('menu')}>← В меню</button>
    </div>
  );
}
