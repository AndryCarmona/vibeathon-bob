import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import PomodoroPage from './features/pomodoro/PomodoroPage';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <PomodoroPage />
  </StrictMode>
);
