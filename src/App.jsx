import { useGameStore } from './store';
import { TopBar, Toasts } from './components/ui';
import { Menu, LevelSelect, Results } from './components/screens';
import { GameScreen } from './components/GameScreen';

export default function App() {
  const screen = useGameStore((s) => s.screen);
  return (
    <div className="app">
      <TopBar inGame={screen === 'game'}/>
      <Toasts/>
      <div key={screen} className="screen-wrap">
        {screen === 'menu' && <Menu/>}
        {screen === 'levels' && <LevelSelect/>}
        {screen === 'game' && <GameScreen/>}
        {screen === 'results' && <Results/>}
      </div>
    </div>
  );
}
