import { useGameStore } from '../store/gameStore';

export function Menu() {
  const setScreen = useGameStore((s) => s.setScreen);
  return (
    <div className="screen">
      <h1>🚌 ПАЗик</h1>
      <p className="sub">Симулятор омской маршрутки</p>
      <button onClick={() => setScreen('levelSelect')}>Играть</button>
      <div className="hint">
        <b>W/S</b> — газ/тормоз &nbsp;·&nbsp; <b>A/D</b> — руль
      </div>
    </div>
  );
}
