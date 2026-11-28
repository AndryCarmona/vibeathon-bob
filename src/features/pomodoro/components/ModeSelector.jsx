import { MODES, MODE_LABELS } from '../utils/constants';

const ALL_MODES = [MODES.FOCUS, MODES.SHORT_BREAK, MODES.LONG_BREAK];

/**
 * Tabs para cambiar manualmente entre los modos del temporizador.
 *
 * @param {{ mode: string, onModeChange: Function }} props
 */
export default function ModeSelector({ mode, onModeChange }) {
  return (
    <div className="mode-selector">
      {ALL_MODES.map((m) => (
        <button
          key={m}
          className={`mode-btn${mode === m ? ' mode-btn--active' : ''}`}
          onClick={() => onModeChange(m)}
        >
          {MODE_LABELS[m]}
        </button>
      ))}
    </div>
  );
}
