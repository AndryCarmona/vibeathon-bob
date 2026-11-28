export const MODES = {
  FOCUS: 'focus',
  SHORT_BREAK: 'shortBreak',
  LONG_BREAK: 'longBreak',
};

export const DURATIONS = {
  [MODES.FOCUS]: 25 * 60,
  [MODES.SHORT_BREAK]: 5 * 60,
  [MODES.LONG_BREAK]: 15 * 60,
};

export const MODE_LABELS = {
  [MODES.FOCUS]: 'Focus',
  [MODES.SHORT_BREAK]: 'Short Break',
  [MODES.LONG_BREAK]: 'Long Break',
};

// Número de ciclos focus antes de un long break
export const CYCLES_BEFORE_LONG_BREAK = 4;

// Video de relajación por defecto (naturaleza + música calmante)
export const DEFAULT_RELAXATION_URL =
  'https://www.youtube.com/watch?v=q76bMs-NwRk';
