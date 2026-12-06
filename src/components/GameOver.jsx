import { useGameStore } from '../store/gameStore';

export function GameOver({ reason }) {
  const setScreen = useGameStore((s) => s.setScreen);
  const reset = useGameStore((s) => s.resetRun);
  const isWin = reason === 'win';

  return (
    <div className="screen">
      <h1>{isWin ? '🏁 Маршрут завершён!' : '💥 Авария'}</h1>
      <p>{isWin ? 'Пассажиры довольны.' : 'ПАЗик сломался.'}</p>
      <button onClick={() => { reset(); setScreen('levelSelect'); }}>
        Выбрать уровень
      </button>
      <button className="back" onClick={() => setScreen('menu')}>В меню</button>
    </div>
  );
}
