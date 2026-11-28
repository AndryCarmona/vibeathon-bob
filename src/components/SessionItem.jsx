import { formatDate, daysUntil, todayKey } from '../utils/sessions'

export default function SessionItem({ session, isDone, onToggle, time, duration }) {
  const diff = daysUntil(session.date)
  const isToday = session.date === todayKey()
  const isOverdue = diff < 0 && !isDone

  return (
    <div className={`session-item${isDone ? ' done' : ''}${isOverdue ? ' overdue' : ''}`}>
      <div className="session-info">
        <div className="session-day">
          {session.dayLabel}
          {isToday && <span className="badge today" style={{ marginLeft: 8 }}>Hoy</span>}
        </div>
        <div className="session-date">{formatDate(session.date)}</div>
        <div className="session-time">
          {time} · {duration} min
          {isOverdue && ' · ⚠️ Atrasado'}
          {diff === 0 && !isDone && ' · ¡Hoy!'}
          {diff > 0 && ` · En ${diff} día${diff !== 1 ? 's' : ''}`}
          {isDone && ' · ✓ Completado'}
        </div>
      </div>
      <button
        className={`check-btn${isDone ? ' done' : ''}`}
        onClick={onToggle}
        title={isDone ? 'Marcar pendiente' : 'Marcar completado'}
        aria-label={isDone ? 'Desmarcar' : 'Completar'}
      >
        {isDone ? (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" width="16" height="16">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="14" height="14">
            <circle cx="12" cy="12" r="10" />
          </svg>
        )}
      </button>
    </div>
  )
}
