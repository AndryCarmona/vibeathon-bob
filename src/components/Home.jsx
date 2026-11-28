import { daysUntil, formatDate, todayKey } from '../utils/sessions'
import SessionItem from './SessionItem'

export default function Home({ plans, onToggle, onNewPlan }) {
  // Reúne todas las sesiones pendientes ordenadas por fecha
  const upcoming = plans
    .flatMap((p) =>
      p.sessions.map((s) => ({
        ...s,
        planId: p.id,
        planTopic: p.topic,
        time: p.time,
        duration: p.duration,
        isDone: (p.doneSessions || []).includes(s.id),
      }))
    )
    .filter((s) => !s.isDone)
    .sort((a, b) => a.date.localeCompare(b.date))

  const next = upcoming[0] || null

  const doneSessions = plans.flatMap((p) => p.doneSessions || []).length
  const todaySessions = upcoming.filter((s) => s.date === todayKey())

  return (
    <div className="page">
      <div>
        <h1 className="page-title">Inicio ✦</h1>
        <p className="page-subtitle">Tu panel de repetición espaciada</p>
      </div>

      {/* Stats — siempre en fila de 3 */}
      <div className="stats">
        <div className="stat-box">
          <div className="val">{plans.length}</div>
          <div className="lbl">Planes</div>
        </div>
        <div className="stat-box">
          <div className="val">{doneSessions}</div>
          <div className="lbl">Completadas</div>
        </div>
        <div className="stat-box">
          <div className="val">{todaySessions.length}</div>
          <div className="lbl">Hoy</div>
        </div>
      </div>

      {/* Estado vacío / próximo repaso */}
      {plans.length === 0 ? (
        <EmptyState onNewPlan={onNewPlan} />
      ) : next ? (
        <div>
          <p className="page-subtitle" style={{ marginBottom: 8 }}>Próximo repaso</p>
          <NextCard session={next} />
        </div>
      ) : (
        <div className="card" style={{ textAlign: 'center', color: 'var(--success)' }}>
          🎉 ¡Todas las sesiones completadas! Buen trabajo.
        </div>
      )}

      {/* Sesiones de hoy */}
      {todaySessions.length > 0 && (
        <div>
          <p className="page-subtitle" style={{ marginBottom: 8 }}>Sesiones de hoy</p>
          <div className="session-list">
            {todaySessions.map((s) => (
              <SessionItem
                key={`${s.planId}-${s.id}`}
                session={s}
                isDone={s.isDone}
                onToggle={() => onToggle(s.planId, s.id)}
                time={s.time}
                duration={s.duration}
              />
            ))}
          </div>
        </div>
      )}

      {/* Vista rápida de planes en desktop */}
      {plans.length > 0 && (
        <div>
          <p className="page-subtitle" style={{ marginBottom: 8 }}>Todos los planes</p>
          <div className="plans-grid">
            {plans.map((p) => {
              const done = new Set(p.doneSessions || [])
              const pct = p.sessions.length > 0
                ? Math.round((done.size / p.sessions.length) * 100)
                : 0
              const nextForPlan = p.sessions
                .filter((s) => !done.has(s.id))
                .sort((a, b) => a.date.localeCompare(b.date))[0]
              return (
                <div key={p.id} className="plan-card">
                  <div className="plan-card-topic">{p.topic}</div>
                  {nextForPlan && (
                    <div className="plan-card-next">
                      Próximo: {formatDate(nextForPlan.date)}
                    </div>
                  )}
                  {!nextForPlan && (
                    <div className="plan-card-next" style={{ color: 'var(--success)' }}>
                      ✓ Completado
                    </div>
                  )}
                  <div className="plan-card-progress">
                    <div className="progress-bar-track" style={{ flex: 1 }}>
                      <div className="progress-bar-fill" style={{ width: `${pct}%` }} />
                    </div>
                    <span style={{ fontSize: 11, color: 'var(--accent2)', flexShrink: 0 }}>{pct}%</span>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}

function NextCard({ session }) {
  const diff = daysUntil(session.date)
  const label =
    diff === 0 ? '¡Hoy!' : diff < 0 ? `Hace ${Math.abs(diff)} día(s)` : `En ${diff} día${diff !== 1 ? 's' : ''}`

  return (
    <div className="next-card">
      <span className="label">📚 {session.planTopic}</span>
      <div className="countdown">{label}</div>
      <div className="datetime">{formatDate(session.date)} · {session.time} · {session.duration} min</div>
      <div style={{ fontSize: 12, opacity: .7 }}>{session.dayLabel}</div>
    </div>
  )
}

function EmptyState({ onNewPlan }) {
  return (
    <div className="empty-wrapper">
      <div className="empty">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M12 2L2 7l10 5 10-5-10-5z" />
          <path d="M2 17l10 5 10-5" />
          <path d="M2 12l10 5 10-5" />
        </svg>
        <p>Aún no tienes planes de estudio</p>
        {/* btn-cta: full-width en móvil, auto-width en desktop */}
        <button className="btn-primary btn-cta" onClick={onNewPlan}>
          + Crear primer plan
        </button>
      </div>
    </div>
  )
}
