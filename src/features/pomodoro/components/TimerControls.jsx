/**
 * Botones de control del temporizador: Start, Pause y Reset.
 *
 * @param {{ isRunning: boolean, onStart: Function, onPause: Function, onReset: Function }} props
 */
export default function TimerControls({ isRunning, onStart, onPause, onReset }) {
  return (
    <div className="timer-controls">
      {isRunning ? (
        <button className="btn btn-pause" onClick={onPause}>
          Pause
        </button>
      ) : (
        <button className="btn btn-start" onClick={onStart}>
          Start
        </button>
      )}
      <button className="btn btn-reset" onClick={onReset}>
        Reset
      </button>
    </div>
  );
}
