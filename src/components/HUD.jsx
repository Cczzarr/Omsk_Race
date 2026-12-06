import { useGameStore, LEVELS, DIFFS, FARE } from '../store';
import { input } from '../input';

export function Speedo() {
  const speed = useGameStore((s) => s.hud.speed);
  const kmh = Math.round(speed * 3.6);
  const max = 140;
  const ang = -120 + Math.min(1, kmh / max) * 240;
  return (
    <div className="speedo">
      <svg viewBox="0 0 120 120">
        <circle cx="60" cy="60" r="54" className="sp-bg"/>
        {Array.from({ length: 11 }).map((_, i) => {
          const a = (-120 + i * 24) * Math.PI / 180;
          const x1 = 60 + Math.sin(a) * 46, y1 = 60 - Math.cos(a) * 46;
          const x2 = 60 + Math.sin(a) * (i % 5 === 0 ? 38 : 42), y2 = 60 - Math.cos(a) * (i % 5 === 0 ? 38 : 42);
          return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} className={i >= 8 ? 'sp-tick hot' : 'sp-tick'}/>;
        })}
        <g style={{ transform: `rotate(${ang}deg)`, transformOrigin: '60px 60px', transition: 'transform .12s linear' }}>
          <line x1="60" y1="60" x2="60" y2="20" className="sp-needle"/>
        </g>
        <circle cx="60" cy="60" r="5" className="sp-hub"/>
      </svg>
      <div className="sp-digital">{kmh}<small>км/ч</small></div>
    </div>
  );
}

export function RouteStrip() {
  const dist = useGameStore((s) => s.hud.dist);
  const levelId = useGameStore((s) => s.levelId);
  const lvl = LEVELS.find((l) => l.id === levelId);
  const pct = Math.min(100, (dist / lvl.length) * 100);
  return (
    <div className="route-strip">
      <div className="rs-line">
        <div className="rs-fill" style={{ width: pct + '%' }}/>
        {lvl.stops.map((s, i) => <div key={i} className="rs-stop" style={{ left: (-s.z / lvl.length) * 100 + '%' }} title={s.name}/>)}
        {lvl.landmarks.map((l, i) => <div key={i} className="rs-lm" style={{ left: (-l.z / lvl.length) * 100 + '%' }} title={l.name}/>)}
        <div className="rs-bus" style={{ left: pct + '%' }}>🚌</div>
        <div className="rs-finish">🏁</div>
      </div>
    </div>
  );
}

export function StatsPanel() {
  const health = useGameStore((s) => s.health);
  const score = useGameStore((s) => s.score);
  const passengers = useGameStore((s) => s.passengers);
  const found = useGameStore((s) => s.found);
  const levelId = useGameStore((s) => s.levelId);
  const diffId = useGameStore((s) => s.settings.diff);
  const lvl = LEVELS.find((l) => l.id === levelId);
  const diff = DIFFS[diffId];
  return (
    <div className={`stats ${health < 30 ? 'low' : ''}`}>
      <div className={`diff-badge d${diff.id}`}>{['🎓', '🚐', '🔥'][diff.id]} {diff.name} · ×{diff.scoreMul}</div>
      <div className="stat-health">
        <div className="sh-label">🔧 Состояние</div>
        <div className="sh-bar"><div style={{ width: health + '%' }}/></div>
      </div>
      <div className="stat-row"><span>💰 Касса</span><b>{score} ₽</b></div>
      <div className="stat-row"><span>👥 Пассажиры</span><b>{passengers}</b></div>
      <div className="stat-row"><span>📍 Найдено</span><b>{found}/{lvl.landmarks.length}</b></div>
    </div>
  );
}

const GLYPH = { ArrowLeft: '←', ArrowRight: '→', ArrowUp: '↑', ArrowDown: '↓', Space: '₽' };

export function QTEOverlay() {
  const qte = useGameStore((s) => s.qte);
  const paused = useGameStore((s) => s.paused);
  if (!qte) return null;
  const payment = qte.kind === 'payment';
  const hazard = qte.kind === 'hazard';
  return (
    <div className={`qte ${qte.kind} ${paused ? 'paused' : ''}`}>
      <div className="qte-title">
        {payment ? '💸 ПРИМИ ОПЛАТУ!' : hazard ? '🕳️ ЯМА! ЖМИ!' : '🎫 Передай за проезд!'}
      </div>
      {payment && <div className="qte-pax">👥 {qte.pax} пасс. · {qte.pax * FARE} ₽</div>}
      <div className="qte-keys">
        {qte.keys.map((k, i) => {
          const fb = qte.feedback && qte.feedback.index === i ? qte.feedback : null;
          const cls = i < qte.index ? (fb ? (fb.ok ? 'ok' : 'miss') : 'ok') : i === qte.index ? 'current' : 'pending';
          return (
            <button key={i} className={`keycap ${cls} ${payment ? 'pay' : ''}`} disabled={i !== qte.index}
              onClick={() => input.emit(k)}>
              {i === qte.index && (
                <svg className="ring" viewBox="0 0 120 120" key={`${qte.seqId}-${i}`}>
                  <circle cx="60" cy="60" r="54" style={{ animationDuration: `${qte.perKeyMs}ms` }}/>
                </svg>
              )}
              <span>{GLYPH[k] || '?'}</span>
              {payment && <em className="key-sub">ПРОБЕЛ / ТАП</em>}
            </button>
          );
        })}
      </div>
      {payment && <div className="qte-hint">Успей, пока кольцо не сомкнулось — иначе зайцы!</div>}
      {hazard && <div className="qte-hint">Одна клавиша — успеешь увернуться</div>}
    </div>
  );
}

export function StopPrompt() {
  const p = useGameStore((s) => s.stopPrompt);
  if (!p) return null;
  if (p.boarding) {
    return (
      <div className="stop-prompt boarding">
        {p.phase === 'walking' ? `🚶 Пассажиры заходят… «${p.name}»` : `🚪 «${p.name}» · принимай оплату!`}
      </div>
    );
  }
  return (
    <div className={`stop-prompt ${p.inZone ? 'zone' : ''}`}>
      🚏 <b>{p.name}</b> · {p.dist} м
      {p.inZone && <span className="sp-hint">{!p.right ? '→ прижмись вправо' : !p.slow ? '→ тормози (S / ␣)' : '…'}</span>}
    </div>
  );
}

export function Countdown() {
  const c = useGameStore((s) => s.countdown);
  if (c <= 0) return null;
  return <div className="countdown" key={c}>{c}</div>;
}

export function TouchControls() {
  const touch = useGameStore((s) => s.touch);
  const qte = useGameStore((s) => s.qte);
  if (!touch || qte) return null;
  const bind = (k) => ({
    onPointerDown: (e) => { e.preventDefault(); input.setKey(k, true); },
    onPointerUp: () => input.setKey(k, false),
    onPointerLeave: () => input.setKey(k, false),
    onPointerCancel: () => input.setKey(k, false),
  });
  return (
    <div className="touch">
      <div className="t-steer"><button {...bind('a')}>◀</button><button {...bind('d')}>▶</button></div>
      <div className="t-pedals"><button className="brake" {...bind('s')}>🛑</button><button className="gas" {...bind('w')}>⛽</button></div>
    </div>
  );
}

export function PauseMenu() {
  const paused = useGameStore((s) => s.paused);
  const settings = useGameStore((s) => s.settings);
  const setSetting = useGameStore((s) => s.setSetting);
  const setPaused = useGameStore((s) => s.setPaused);
  const startRun = useGameStore((s) => s.startRun);
  const levelId = useGameStore((s) => s.levelId);
  const setScreen = useGameStore((s) => s.setScreen);
  if (!paused) return null;
  return (
    <div className="modal-scrim">
      <div className="modal ticket">
        <h3>⏸ Перерыв на перекур</h3>
        <div className="pause-settings">
          <label>Качество
            <select value={settings.quality} onChange={(e) => setSetting('quality', e.target.value)}>
              <option value="low">Низкое</option><option value="medium">Среднее</option><option value="high">Высокое</option>
            </select>
          </label>
          <label>Тряска камеры
            <input type="checkbox" checked={settings.shake} onChange={(e) => setSetting('shake', e.target.checked)}/>
          </label>
          <label>Громкость
            <input type="range" min="0" max="1" step="0.05" value={settings.volume} onChange={(e) => setSetting('volume', +e.target.value)}/>
          </label>
        </div>
        <div className="pause-buttons">
          <button className="btn primary" onClick={() => setPaused(false)}>▶ Продолжить</button>
          <button className="btn blue" onClick={() => startRun(levelId)}>↻ Заново</button>
          <button className="btn ghost" onClick={() => { setPaused(false); setScreen('levels'); }}>Выйти</button>
        </div>
      </div>
    </div>
  );
}

export function SignalWidget() {
  const signal = useGameStore((s) => s.hud.signal);
  if (!signal) return null;
  const map = {
    green: ['🟢', 'ЗЕЛЁНЫЙ', 'sig-g'],
    yellow: ['🟡', 'ЖЁЛТЫЙ — готовься тормозить', 'sig-y'],
    red: ['🔴', 'КРАСНЫЙ — ТОРМОЗИ!', 'sig-r'],
  };
  const [icon, label, cls] = map[signal.state];
  return (
    <div className={`signal-widget ${cls}`}>
      <span className="sig-icon">{icon}</span>
      <span className="sig-label">{label}</span>
      <span className="sig-dist">{signal.dist} м</span>
    </div>
  );
}
