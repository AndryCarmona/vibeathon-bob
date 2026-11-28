import { useState } from 'react'
import SessionItem from './SessionItem'
import NewPlan from './NewPlan'

export default function Agenda({ plans, onToggle, onDelete, onSavePlan, formOpen, onOpenForm, onCloseForm }) {
  const [expanded, setExpanded] = useState(null)

  return (
    <div className="page">
      {/* ── Encabezado con botón ── */}
      <div className="agenda-header">
        <div>
          <h1 className="page-title">Agenda</h1>
          <p className="page-subtitle">
            {plans.length === 0
              ? 'Sin planes todavía'
              : `${plans.length} plan${plans.length !== 1 ? 'es' : ''} activo${plans.length !== 1 ? 's' : ''}`}
          </p>
        </div>
        {!formOpen && (
          <button className="btn-primary btn-new-plan" onClick={onOpenForm}>
            + Nuevo plan
          </button>
        )}
      </div>

      {/* ── Formulario inline ── */}
      {formOpen && (
        <NewPlan
          onSave={onSavePlan}
          onCancel={onCloseForm}
          inline
        />
      )}

      {/* ── Lista de planes ── */}
      {plans.length === 0 && !formOpen && (
        <div className="empty-wrapper">
          <div className="empty">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="52" height="52">
              <rect x="3" y="4" width="18" height="18" rx="2" />
              <path d="M16 2v4M8 2v4M3 10h18" />
            </svg>
            <p>No hay planes todavía.</p>
            <button className="btn-primary btn-cta" onClick={onOpenForm}>
              + Crear primer plan
            </button>
          </div>
        </div>
      )}

      {plans.map((plan) => {
        const done = new Set(plan.doneSessions || [])
        const completedCount = done.size
        const totalCount = plan.sessions.length
        const isOpen = expanded === plan.id
        const pct = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0

        return (
          <div key={plan.id} className="card" style={{ padding: 0, overflow: 'hidden' }}>
            <button
              className="plan-header-btn"
              onClick={() => setExpanded(isOpen ? null : plan.id)}
              aria-expanded={isOpen}
            >
              <div className="plan-header-info">
                <div className="plan-topic">{plan.topic}</div>
                {plan.reason && <div className="plan-reason">{plan.reason}</div>}
                <div className="plan-meta">
                  {completedCount}/{totalCount} sesiones · hasta {plan.deadline}
                </div>
              </div>
              <div className="plan-progress">
                <span style={{ fontSize: 12, color: 'var(--accent2)' }}>{pct}%</span>
                <div className="progress-bar-track">
                  <div className="progress-bar-fill" style={{ width: `${pct}%` }} />
                </div>
                <span className="plan-chevron">{isOpen ? '▲' : '▼'}</span>
              </div>
            </button>

            {isOpen && (
              <div style={{ padding: '0 16px 16px', display: 'flex', flexDirection: 'column', gap: 8 }}>
                {plan.sessions.map((session) => (
                  <SessionItem
                    key={session.id}
                    session={session}
                    isDone={done.has(session.id)}
                    onToggle={() => onToggle(plan.id, session.id)}
                    time={plan.time}
                    duration={plan.duration}
                  />
                ))}
                <button
                  className="btn-ghost"
                  style={{ marginTop: 8, color: 'var(--danger)', borderColor: 'var(--danger)', width: '100%' }}
                  onClick={() => {
                    if (confirm('¿Eliminar este plan y todas sus sesiones?')) onDelete(plan.id)
                  }}
                >
                  🗑 Eliminar plan
                </button>
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}
