import { useState } from 'react';
import { useGameStore, LEVELS, DIFFS } from '../store';
import { audio } from '../audio';
import { Stars, HowTo } from './ui';

function Skyline() {
  return (
    <svg className="skyline" viewBox="0 0 1200 260" preserveAspectRatio="xMidYMax slice" aria-hidden>
      <g className="sky-far" fill="#232d3f">
        <rect x="0" y="150" width="90" height="110"/><rect x="100" y="120" width="60" height="140"/>
        <rect x="180" y="170" width="110" height="90"/><rect x="700" y="140" width="70" height="120"/>
        <rect x="790" y="165" width="120" height="95"/><rect x="1050" y="130" width="80" height="130"/>
      </g>
      <g className="sky-mid" fill="#2e3a52">
        {/* собор */}
        <rect x="330" y="140" width="120" height="120"/>
        <rect x="370" y="100" width="40" height="50"/>
        <path d="M390 60c-16 18-16 34 0 44 16-10 16-26 0-44z"/>
        <rect x="388" y="40" width="4" height="22"/><rect x="380" y="48" width="20" height="4"/>
        <path d="M340 110c-10 12-10 22 0 28 10-6 10-16 0-28z"/>
        <path d="M440 110c-10 12-10 22 0 28 10-6 10-16 0-28z"/>
        {/* мост */}
        <rect x="540" y="196" width="240" height="10"/>
        <path d="M580 200l14-90 14 90z" fill="#a33"/><path d="M720 200l14-90 14 90z" fill="#a33"/>
        <path d="M594 112L560 196M594 112L628 196M734 112L700 196M734 112L768 196" stroke="#a33" strokeWidth="2"/>
        {/* цирк */}
        <rect x="930" y="180" width="100" height="80"/>
        <path d="M930 180a50 34 0 0 1 100 0z"/>
        {/* драмтеатр */}
        <rect x="120" y="180" width="130" height="80"/>
        <g fill="#ffb703" opacity=".8">
          {Array.from({ length: 6 }).map((_, i) => <rect key={i} x={132 + i * 20} y="192" width="8" height="50"/>)}
        </g>
      </g>
      <rect x="0" y="252" width="1200" height="8" fill="#151a22"/>
    </svg>
  );
}

function PazSVG() {
  return (
    <svg className="paz-svg" viewBox="0 0 420 170" aria-hidden>
      <defs>
        <linearGradient id="beam" x1="0" x2="1"><stop offset="0" stopColor="#ffe9a0" stopOpacity=".7"/><stop offset="1" stopColor="#ffe9a0" stopOpacity="0"/></linearGradient>
      </defs>
      <polygon points="392,96 420,80 420,120 392,110" fill="url(#beam)"/>
      <g className="paz-body">
        <rect x="30" y="40" width="360" height="78" rx="12" fill="#f4f1e8"/>
        <rect x="30" y="82" width="360" height="36" rx="10" fill="#f5a300"/>
        <rect x="30" y="112" width="360" height="10" fill="#23262b"/>
        <rect x="44" y="52" width="316" height="26" rx="6" fill="#1c2b3a"/>
        {[86, 132, 178, 224, 270, 316].map((x) => <rect key={x} x={x} y="50" width="6" height="30" fill="#f4f1e8"/>)}
        <rect x="352" y="50" width="34" height="52" rx="5" fill="#1c2b3a"/>
        <rect x="330" y="30" width="52" height="16" rx="4" fill="#1a1a1a"/>
        <text x="356" y="43" textAnchor="middle" fontFamily="Russo One" fontSize="13" fill="#ffb703">69</text>
        <circle cx="386" cy="100" r="6" fill="#fff6cc"/>
        <rect x="30" y="96" width="8" height="12" fill="#ff2222"/>
      </g>
      <g className="wheel" style={{ transformOrigin: '100px 126px' }}>
        <circle cx="100" cy="126" r="22" fill="#141414"/><circle cx="100" cy="126" r="9" fill="#9aa0a8"/>
        <rect x="98" y="106" width="4" height="40" fill="#5a6068"/>
      </g>
      <g className="wheel" style={{ transformOrigin: '310px 126px' }}>
        <circle cx="310" cy="126" r="22" fill="#141414"/><circle cx="310" cy="126" r="9" fill="#9aa0a8"/>
        <rect x="308" y="106" width="4" height="40" fill="#5a6068"/>
      </g>
      <g className="puffs" fill="#8b97a8">
        <circle className="puff p1" cx="22" cy="120" r="6"/>
        <circle className="puff p2" cx="14" cy="114" r="8"/>
        <circle className="puff p3" cx="6" cy="106" r="10"/>
      </g>
    </svg>
  );
}

export function Menu() {
  const startRun = useGameStore((s) => s.startRun);
  const setScreen = useGameStore((s) => s.setScreen);
  const best = useGameStore((s) => s.best);
  const [how, setHow] = useState(false);
  const total = Object.values(best).reduce((a, b) => a + (b.score || 0), 0);
  return (
    <div className="screen menu">
      <div className="menu-sky"/>
      <div className="cloud c1"/><div className="cloud c2"/><div className="cloud c3"/>
      <Skyline/>
      <div className="menu-road"><div className="menu-dashes"/></div>
      <div className="menu-content">
        <div className="route-badge">МАРШРУТ №69 · ОМСК</div>
        <h1 className="title">ПАЗик <span>3205</span></h1>
        <p className="subtitle">Омский маршрутный симулятор · передай за проезд</p>
        <PazSVG/>
        <div className="menu-buttons">
          <button className="btn primary big" onClick={() => { audio.unlock(); audio.click(); setScreen('levels'); }}>🚌 В рейс</button>
          <button className="btn ghost" onClick={() => { audio.unlock(); audio.click(); setHow(true); }}>Как играть</button>
        </div>
        {total > 0 && <div className="menu-best ticket-mini">Касса за всё время: <b>{total} ₽</b></div>}
        <div className="menu-hint"><kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> — управление · <kbd>←↑→↓</kbd> — QTE</div>
      </div>
      {how && <HowTo onClose={() => setHow(false)}/>}
    </div>
  );
}

export function LevelSelect() {
  const unlocked = useGameStore((s) => s.unlocked);
  const best = useGameStore((s) => s.best);
  const settings = useGameStore((s) => s.settings);
  const setSetting = useGameStore((s) => s.setSetting);
  const startRun = useGameStore((s) => s.startRun);
  const setScreen = useGameStore((s) => s.setScreen);
  const diff = DIFFS[settings.diff];
  return (
    <div className="screen levels">
      <h2 className="section-title">Выбери маршрут</h2>
      <div className="diff-row">
        {DIFFS.map((d) => (
          <button key={d.id} className={`chip ${settings.diff === d.id ? 'on' : ''}`}
            onClick={() => { audio.click(); setSetting('diff', d.id); }}>
            {['🎓', '🚐', '🔥'][d.id]} {d.name}
          </button>
        ))}
      </div>
      <div className="diff-info">
        <div className="di-title">{diff.name} · {diff.tag} · касса ×{diff.scoreMul}</div>
        <p>{diff.desc}</p>
        <div className="di-chips">
          <span>🚗 поток ×{diff.traffic}</span>
          <span>💥 урон ×{diff.dmg}</span>
          <span>⏱ QTE {(diff.qteMs / 1000).toFixed(1)} с</span>
          <span>🕳 ямы ×{diff.hazardDensity}</span>
          <span>🏎 скорость ×{diff.topMul}</span>
          <span>💡 подсказки: {diff.hints === 2 ? 'полные' : diff.hints === 1 ? 'остановки' : 'нет'}</span>
        </div>
      </div>
      <div className="level-cards">
        {LEVELS.map((lvl) => {
          const locked = lvl.id > unlocked;
          const b = best[lvl.id];
          return (
            <div key={lvl.id} className={`level-card ticket ${locked ? 'locked' : ''}`}>
              <div className="lc-top">
                <div className="lc-route">№{lvl.route}</div>
                <div className="lc-name">{lvl.name}</div>
              </div>
              <div className="perf"/>
              <p className="lc-desc">{lvl.desc}</p>
              <div className="lc-meta">
                <span>🛣️ {lvl.length} м</span><span>🚏 {lvl.stops.length}</span><span>📍 {lvl.landmarks.length}</span>
              </div>
              <div className="lc-landmarks">{lvl.landmarks.map((l) => l.emoji).join(' ')}</div>
              {b && <div className="lc-best"><Stars n={b.stars} size={18}/> <span>{b.score} ₽</span></div>}
              <div className="barcode"/>
              {locked
                ? <div className="lock">🔒 Пройди маршрут №69</div>
                : <button className="btn primary" onClick={() => startRun(lvl.id)}>В рейс →</button>}
            </div>
          );
        })}
      </div>
      <button className="btn ghost" onClick={() => { audio.click(); setScreen('menu'); }}>← В гараж</button>
    </div>
  );
}

export function Results() {
  const result = useGameStore((s) => s.result);
  const unlocked = useGameStore((s) => s.unlocked);
  const startRun = useGameStore((s) => s.startRun);
  const setScreen = useGameStore((s) => s.setScreen);
  if (!result) return null;
  const r = result;
  const lvl = LEVELS.find((l) => l.id === r.levelId);
  const diff = DIFFS[r.diffId];
  const mm = Math.floor(r.time / 60), ss = String(Math.floor(r.time % 60)).padStart(2, '0');
  const next = LEVELS.find((l) => l.id === r.levelId + 1);
  return (
    <div className="screen results">
      <div className="receipt ticket">
        <div className="rc-head">
          <div className="rc-route">МАРШРУТ №{lvl.route} · {lvl.name}</div>
          <h2 className={r.won ? 'win' : 'lose'}>{r.won ? '🏁 Рейс завершён!' : '💥 ПАЗик разбит'}</h2>
          <p className="rc-sub">{r.won ? 'Пассажиры довольны, касса сходится.' : 'Степаныч бы помог… но не сегодня.'}</p>
          {r.won && <Stars n={r.stars} size={40}/>}
          {r.record && <div className="record">🎉 НОВЫЙ РЕКОРД</div>}
        </div>
        <div className="perf"/>
        <div className="rc-rows">
          <div><span>Сложность</span><b>{['🎓', '🚐', '🔥'][r.diffId]} {diff.name} · ×{r.scoreMul}</b></div>
          <div><span>Касса за рейс</span><b>{r.fares} ₽</b></div>
          <div><span>Пассажиры</span><b>👥 {r.passengers}</b></div>
          <div><span>Остановки обслужены</span><b>{r.stopsServed}/{r.stopsTotal}</b></div>
          {r.stopsMissed > 0 && <div><span>Пропущено остановок</span><b className="bad">😠 {r.stopsMissed}</b></div>}
          <div><span>Достопримечательности</span><b>📍 {r.found}/{r.landmarksTotal}</b></div>
          <div><span>Время в пути</span><b>{mm}:{ss}</b></div>
          {r.won && <div><span>Бонус за состояние</span><b>+{r.healthBonus} ₽</b></div>}
          {r.won && <div><span>Бонус за финиш</span><b>+{r.finishBonus} ₽</b></div>}
        </div>
        <div className="perf"/>
        <div className="rc-total"><span>ИТОГО В КАССУ</span><b>{r.total} ₽</b></div>
        <div className="rc-thresholds">★ {r.thresholds[0]} ₽ · ★★ {r.thresholds[1]} ₽ · ★★★ {r.thresholds[2]} ₽</div>
        <div className="barcode"/>
        <div className="rc-buttons">
          <button className="btn primary" onClick={() => startRun(r.levelId)}>↻ Ещё рейс</button>
          {r.won && next && next.id <= unlocked && (
            <button className="btn blue" onClick={() => startRun(next.id)}>Маршрут №{next.route} →</button>
          )}
          <button className="btn ghost" onClick={() => { audio.click(); setScreen('levels'); }}>К маршрутам</button>
        </div>
      </div>
    </div>
  );
}
