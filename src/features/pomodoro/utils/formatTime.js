/**
 * Convierte segundos totales a formato "mm:ss".
 * @param {number} seconds - Segundos totales (ej: 1500)
 * @returns {string} Tiempo formateado (ej: "25:00")
 */
export function formatTime(seconds) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}
