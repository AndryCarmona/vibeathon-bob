import { formatTime } from '../utils/formatTime';
import { MODE_LABELS } from '../utils/constants';

/**
 * Muestra el tiempo restante en formato mm:ss y el nombre del modo actual.
 *
 * @param {{ secondsLeft: number, mode: string }} props
 */
export default function TimerDisplay({ secondsLeft, mode }) {
  return (
    <div className="timer-display">
      <p className="timer-mode">{MODE_LABELS[mode]}</p>
      <h1 className="timer-time">{formatTime(secondsLeft)}</h1>
    </div>
  );
}
