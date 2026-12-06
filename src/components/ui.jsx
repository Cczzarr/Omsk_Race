import { useGameStore } from '../store';
import { audio } from '../audio';

export function TopBar({ inGame }) {
  const vol = useGameStore((s) => s.settings.volume);
  const toggleMute = useGameStore((s) => s.toggleMute);
  const togglePause = useGameStore((s) => s.togglePause);
  const paused = useGameStore((s) => s.paused);
  return (
    <div className="topbar">
      {inGame && (
        <button className="icon-btn" title="Пауза (P)" onClick={togglePause}>
          {paused ? '▶' : '⏸'}
        </button>
      )}
      <button className="icon-btn" title="Звук" onClick={() => { audio.unlock(); toggleMute(); }}>
        {vol > 0 ? '🔊' : '🔇'}
      </button>
    </div>
  );
}

export function Toasts() {
  const toasts = useGameStore((s) => s.toasts);
  return (
    <div className="toasts">
      {toasts.map((t) => <div key={t.id} className={`toast toast-${t.type}`}>{t.text}</div>)}
    </div>
  );
}

export function Stars({ n, size = 28 }) {
  return (
    <div className="stars" style={{ fontSize: size }}>
      {[1, 2, 3].map((i) => (
        <span key={i} className={i <= n ? 'star on' : 'star'} style={{ animationDelay: `${i * 0.18}s` }}>★</span>
      ))}
    </div>
  );
}

export function HowTo({ onClose }) {
  return (
    <div className="modal-scrim" onClick={onClose}>
      <div className="modal ticket" onClick={(e) => e.stopPropagation()}>
        <h3>Как водить ПАЗик</h3>
        <div className="howto-grid">
          <div><kbd>W</kbd><span>газ</span></div>
          <div><kbd>S</kbd> / <kbd>␣</kbd><span>тормоз</span></div>
          <div><kbd>A</kbd><kbd>D</kbd><span>руль</span></div>
          <div><kbd>P</kbd><span>пауза</span></div>
        </div>
        <p>🚏 <b>Остановки:</b> прижмись вправо и затормози у павильона — двери откроются, и начнётся QTE «передай за проезд». Жми показанные стрелки, пока кольцо не сомкнулось. Каждая верная клавиша — +15 ₽ и пассажир.</p>
        <p>🕳️ <b>Ямы:</b> время замедлится, и появится одна клавиша — успей нажать, иначе тряхнёт и отнимет состояние.</p>
        <p>📍 <b>Достопримечательности:</b> проезжай мимо Любочки, Степаныча, собора и моста — каждая даёт +25 ₽ и идёт в зачёт маршрута.</p>        <p>⚠️ Встречка, конусы и бордюры бьют по состоянию. Довези маршрут до конечной — получишь звёзды и откроешь трассу М-51.</p>
        <button className="btn primary" onClick={onClose}>Понял, поехали</button>
      </div>
    </div>
  );
}
