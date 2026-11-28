/**
 * Calcula las sesiones SUGERIDAS (no impone nada al guardar).
 * Días de referencia: 1, 3, 7, 14, 30 desde la fecha de inicio.
 * Filtra las que caen dentro del plazo (inicio < fecha <= deadline).
 * Agrega una sesión en la fecha límite SOLO si no hay una ese día.
 * El usuario puede quitar, mover o agregar sesiones antes de guardar.
 */
export function calcSuggestions(startDateStr, deadlineDateStr) {
  const start = new Date(startDateStr + 'T00:00:00')
  const deadline = new Date(deadlineDateStr + 'T00:00:00')

  if (!startDateStr || !deadlineDateStr || deadline <= start) return []

  const toKey = (d) => d.toISOString().slice(0, 10)
  const offsets = [1, 3, 7, 14, 30]
  const sessions = []

  for (const offset of offsets) {
    const d = new Date(start)
    d.setDate(d.getDate() + offset)
    if (d <= deadline) {
      sessions.push({ date: toKey(d), dayLabel: `Día +${offset}`, suggested: true })
    }
  }

  // Agregar fecha límite si no existe ya
  const deadlineKey = toKey(deadline)
  if (!sessions.find((s) => s.date === deadlineKey)) {
    const diffDays = Math.round((deadline - start) / 86400000)
    sessions.push({ date: deadlineKey, dayLabel: `Día +${diffDays} (límite)`, suggested: true, isDeadline: true })
  }

  sessions.sort((a, b) => a.date.localeCompare(b.date))
  return sessions.map((s, i) => ({ ...s, id: i }))
}

/** Mantiene compatibilidad con planes guardados con calcSessions anterior */
export function calcSessions(startDateStr, deadlineDateStr) {
  return calcSuggestions(startDateStr, deadlineDateStr)
}

export function formatDate(dateStr) {
  if (!dateStr) return ''
  const d = new Date(dateStr + 'T00:00:00')
  return d.toLocaleDateString('es-ES', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })
}

export function formatDateShort(dateStr) {
  if (!dateStr) return ''
  const d = new Date(dateStr + 'T00:00:00')
  return d.toLocaleDateString('es-ES', { day: 'numeric', month: 'short' })
}

export function daysUntil(dateStr) {
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const d = new Date(dateStr + 'T00:00:00')
  return Math.round((d - today) / 86400000)
}

export function todayKey() {
  return new Date().toISOString().slice(0, 10)
}

/** Verifica si una fecha cae dentro del intervalo [start, deadline] */
export function isInRange(dateStr, startDateStr, deadlineDateStr) {
  if (!dateStr || !startDateStr || !deadlineDateStr) return false
  return dateStr > startDateStr && dateStr <= deadlineDateStr
}
