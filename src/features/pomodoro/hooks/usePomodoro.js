import { useState, useEffect, useRef, useCallback } from 'react';
import {
  MODES,
  DURATIONS,
  CYCLES_BEFORE_LONG_BREAK,
} from '../utils/constants';

/**
 * Hook principal del temporizador Pomodoro.
 * Maneja la cuenta regresiva, los ciclos y las transiciones de modo.
 */
export function usePomodoro() {
  const [mode, setModeState] = useState(MODES.FOCUS);
  const [secondsLeft, setSecondsLeft] = useState(DURATIONS[MODES.FOCUS]);
  const [isRunning, setIsRunning] = useState(false);
  const [cycleCount, setCycleCount] = useState(0);

  const intervalRef = useRef(null);

  // Limpia el intervalo activo
  const clearTimer = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  // Avanza al siguiente modo automáticamente al llegar a 0
  const advanceMode = useCallback(
    (currentMode, currentCycles) => {
      if (currentMode === MODES.FOCUS) {
        const newCycles = currentCycles + 1;
        setCycleCount(newCycles);
        const nextMode =
          newCycles % CYCLES_BEFORE_LONG_BREAK === 0
            ? MODES.LONG_BREAK
            : MODES.SHORT_BREAK;
        setModeState(nextMode);
        setSecondsLeft(DURATIONS[nextMode]);
      } else {
        setModeState(MODES.FOCUS);
        setSecondsLeft(DURATIONS[MODES.FOCUS]);
      }
      setIsRunning(false);
    },
    []
  );

  // Efecto del countdown
  useEffect(() => {
    if (!isRunning) {
      clearTimer();
      return;
    }

    intervalRef.current = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearTimer();
          advanceMode(mode, cycleCount);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return clearTimer;
  }, [isRunning, mode, cycleCount, clearTimer, advanceMode]);

  const start = useCallback(() => setIsRunning(true), []);
  const pause = useCallback(() => setIsRunning(false), []);

  const reset = useCallback(() => {
    clearTimer();
    setIsRunning(false);
    setSecondsLeft(DURATIONS[mode]);
  }, [mode, clearTimer]);

  // Cambio manual de modo (reinicia el tiempo)
  const setMode = useCallback(
    (newMode) => {
      clearTimer();
      setIsRunning(false);
      setModeState(newMode);
      setSecondsLeft(DURATIONS[newMode]);
    },
    [clearTimer]
  );

  const isBreak = mode === MODES.SHORT_BREAK || mode === MODES.LONG_BREAK;

  return {
    mode,
    secondsLeft,
    isRunning,
    cycleCount,
    isBreak,
    start,
    pause,
    reset,
    setMode,
  };
}
