import { useEffect, useRef, useState } from 'react';
import { useGameStore } from '../store';
import { Engine } from '../game/engine';
import { input } from '../input';
import { Speedo, RouteStrip, StatsPanel, QTEOverlay, StopPrompt, Countdown, TouchControls, PauseMenu, SignalWidget } from './HUD';

export function GameScreen() {
  const host = useRef(null);
  const runId = useGameStore((s) => s.runId);
  const levelId = useGameStore((s) => s.levelId);
  const flash = useGameStore((s) => s.flash);
  const health = useGameStore((s) => s.health);
  const [err, setErr] = useState(null);

  useEffect(() => {
    input.attach();
    let engine = null;
    try {
      engine = new Engine(host.current, levelId);
    } catch (e) {
      console.error(e);
      setErr('WebGL не запустился. Попробуй другой браузер или обнови драйверы.');
    }
    return () => { input.detach(); engine?.dispose(); };
  }, [runId, levelId]);

  if (err) return (
    <div className="screen"><div className="modal ticket"><h3>😕 {err}</h3>
      <button className="btn primary" onClick={() => useGameStore.getState().setScreen('levels')}>Назад</button></div></div>
  );

  return (
    <div className="game-root">
      <div ref={host} className="canvas-host"/>
      <div className="vignette"/>
      <div className="grain"/>
      {health < 30 && <div className="danger-pulse"/>}
      {flash && <div key={flash.id} className={`flash flash-${flash.type}`}/>}
      <RouteStrip />
      <SignalWidget/>
      <StatsPanel/>
      <Speedo/>
      <StopPrompt/>
      <QTEOverlay/>
      <Countdown/>
      <TouchControls/>
      <PauseMenu/>
    </div>
  );
}
