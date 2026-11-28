import './pomodoro.css';
import { usePomodoro } from './hooks/usePomodoro';
import ModeSelector from './components/ModeSelector';
import TimerDisplay from './components/TimerDisplay';
import TimerControls from './components/TimerControls';
import BreakRelaxation from './components/BreakRelaxation';

/**
 * Página principal del temporizador Pomodoro.
 * Orquesta todos los componentes y el hook de lógica.
 */
export default function PomodoroPage() {
  const {
    mode,
    secondsLeft,
    isRunning,
    cycleCount,
    isBreak,
    start,
    pause,
    reset,
    setMode,
  } = usePomodoro();

  return (
    <div className="pomodoro-page">
      <h1 className="pomodoro-page__title">Pomodoro Timer</h1>

      <ModeSelector mode={mode} onModeChange={setMode} />

      <TimerDisplay secondsLeft={secondsLeft} mode={mode} />

      <TimerControls
        isRunning={isRunning}
        onStart={start}
        onPause={pause}
        onReset={reset}
      />

      <p className="pomodoro-page__cycles">
        Ciclos completados: <strong>{cycleCount}</strong>
      </p>

      {isBreak && <BreakRelaxation />}
    </div>
  );
}
