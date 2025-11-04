import Player from './components/Player.jsx';
import TimerChallenge from './components/TimerChallenge.jsx';

function App() {
  return (
    <>
      <Player />
      <div id="challenges"></div>
      <TimerChallenge  title="Easy"  targetTime={1} />
      <TimerChallenge  title="not easy"  targetTime={10} />
      <TimerChallenge  title="Getting tough"  targetTime={15} />
      <TimerChallenge  title="Pros only"  targetTime={20} />
    </>
  );
}

export default App;
