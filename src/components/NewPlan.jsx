import { useState, useEffect, useId } from 'react'
import { calcSuggestions, formatDate, isInRange } from '../utils/sessions'

const today = () => new Date().toISOString().slice(0, 10)

// ── Sección desplegable de explicación ──────────────────────────────────────
function SpacedRepInfo() {
  const [open, setOpen] = useState(false)
  return (
    <div className="info-panel">
      <button
        type="button"
        className="info-toggle"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
      >
        <span>💡 ¿Cómo funciona la repetición espaciada?</span>
        <span className="info-arrow">{open ? '▲' : '▼'}</span>
      </button>
      {open && (
        <div className="info-body">
          <p>
            La idea es sencilla: primero intentas <strong>recordar el tema sin mirar los apuntes</strong> y luego
            compruebas qué recordaste. Ese esfuerzo de recuperación es lo que fija el conocimiento.
          </p>
          <p>
            Los <strong>primeros repasos están más juntos</strong> (días 1 y 3) para reforzar lo que acabas de aprender.
            Los siguientes se espacian más (días 7, 14 y 30) para que vuelvas al tema después de un intervalo mayor,
            justo cuando empiezas a olvidarlo.
          </p>
          <p>
            Los días <strong>+1, +3, +7, +14 y +30 se cuentan desde la fecha de inicio</strong> de tu plan y son
            una guía flexible: puedes moverlos, quitarlos o agregar otros.
          </p>
          <p>
            Cuando hay una <strong>fecha límite</strong>, el sistema añade automáticamente un repaso ese día si no hay
            ninguno coincidente, para que tengas un repaso final antes del plazo. También puedes quitarlo si no lo
            necesitas.
          </p>
        </div>
      )}
    </div>
  )
}

// ── Vista previa y editor de sesiones ───────────────────────────────────────
function SessionEditor({ sessions, setSessions, startDate, deadline }) {
  const uid = useId()
  const [newDate, setNewDate] = useState('')
  const [errors, setErrors] = useState({}) // id → mensaje

  function validate(sess) {
    const errs = {}
    const seen = new Set()
    for (const s of sess) {
      if (!s.date) { errs[s.id] = 'Fecha requerida'; continue }
      if (!isInRange(s.date, startDate, deadline)) {
        errs[s.id] = 'Fuera del intervalo'
      } else if (seen.has(s.date)) {
        errs[s.id] = 'Fecha duplicada'
      }
      seen.add(s.date)
    }
    return errs
  }

  function changeDate(id, val) {
    const updated = sessions.map((s) => {
      if (s.id !== id) return s
      const diffDays = startDate && val
        ? Math.round((new Date(val + 'T00:00:00') - new Date(startDate + 'T00:00:00')) / 86400000)
        : null
      return {
        ...s,
        date: val,
        dayLabel: diffDays != null ? `Día +${diffDays}` : s.dayLabel,
        suggested: false,
      }
    })
    const sorted = [...updated].sort((a, b) => a.date.localeCompare(b.date))
    setSessions(sorted)
    setErrors(validate(sorted))
  }

  function remove(id) {
    const updated = sessions.filter((s) => s.id !== id)
    setSessions(updated)
    setErrors(validate(updated))
  }

  function addNew() {
    if (!newDate) return
    const dup = sessions.find((s) => s.date === newDate)
    if (dup) { setErrors((e) => ({ ...e, _new: 'Fecha duplicada' })); return }
    if (!isInRange(newDate, startDate, deadline)) {
      setErrors((e) => ({ ...e, _new: 'Fuera del intervalo' }))
      return
    }
    const diffDays = Math.round(
      (new Date(newDate + 'T00:00:00') - new Date(startDate + 'T00:00:00')) / 86400000
    )
    const newSession = {
      id: Date.now(),
      date: newDate,
      dayLabel: `Día +${diffDays} (manual)`,
      suggested: false,
    }
    const updated = [...sessions, newSession].sort((a, b) => a.date.localeCompare(b.date))
    setSessions(updated)
    setErrors((e) => { const copy = { ...e }; delete copy._new; return copy })
    setNewDate('')
  }

  function restoreSuggestions() {
    const suggested = calcSuggestions(startDate, deadline)
    setSessions(suggested)
    setErrors({})
  }

  const hasErrors = Object.keys(errors).length > 0

  return (
    <div className="session-editor">
      <div className="session-editor-header">
        <span className="field-label">Sesiones en la vista previa</span>
        <div className="session-editor-actions">
          <button type="button" className="btn-ghost btn-sm" onClick={restoreSuggestions}>
            ↺ Restaurar sugerencias
          </button>
          <button
            type="button"
            className="btn-ghost btn-sm"
            onClick={() => { setSessions([]); setErrors({}) }}
          >
            Empezar sin sugerencias
          </button>
        </div>
      </div>

      {sessions.length === 0 && (
        <p className="hint-text">Sin sesiones. Agrega fechas manualmente abajo.</p>
      )}

      {sessions.length > 0 && (
        <div className="preview-list">
          {sessions.map((s) => {
            const outOfRange = s.date && !isInRange(s.date, startDate, deadline)
            return (
              <div
                key={s.id}
                className={`preview-item${outOfRange ? ' out-of-range' : ''}`}
              >
                <div className="preview-item-left">
                  <span className="preview-label">{s.dayLabel}</span>
                  {outOfRange && <span className="badge badge-warn">Fuera de rango</span>}
                </div>
                <input
                  type="date"
                  value={s.date}
                  min={startDate}
                  max={deadline}
                  aria-label={`Fecha de sesión ${s.dayLabel}`}
                  onChange={(e) => changeDate(s.id, e.target.value)}
                  className={errors[s.id] ? 'input-error' : ''}
                />
                <button
                  type="button"
                  className="remove-btn"
                  onClick={() => remove(s.id)}
                  aria-label={`Eliminar sesión ${s.dayLabel}`}
                  title="Eliminar sesión"
                >
                  ✕
                </button>
                {errors[s.id] && <span className="error-inline">{errors[s.id]}</span>}
              </div>
            )
          })}
        </div>
      )}

      {/* Agregar sesión manual */}
      <div className="add-session-row">
        <input
          id={`${uid}-new`}
          type="date"
          value={newDate}
          min={startDate || undefined}
          max={deadline || undefined}
          onChange={(e) => { setNewDate(e.target.value); setErrors((e2) => { const c = { ...e2 }; delete c._new; return c }) }}
          aria-label="Nueva fecha de sesión"
          className={errors._new ? 'input-error' : ''}
        />
        <button type="button" className="btn-ghost btn-sm" onClick={addNew} disabled={!newDate || !startDate || !deadline}>
          + Agregar fecha
        </button>
        {errors._new && <span className="error-inline">{errors._new}</span>}
      </div>

      {sessions.length === 0 && (
        <p className="error-inline" style={{ marginTop: 4 }}>Necesitas al menos una sesión para guardar.</p>
      )}
      {hasErrors && sessions.length > 0 && (
        <p className="error-inline" style={{ marginTop: 4 }}>Corrige los errores antes de guardar.</p>
      )}
    </div>
  )
}

// ── Componente principal ─────────────────────────────────────────────────────
// inline=true: se usa dentro de Agenda, omite el wrapper .page y el título
export default function NewPlan({ onSave, onCancel, inline = false }) {
  const [form, setForm] = useState({
    topic: '',
    reason: '',
    startDate: today(),
    deadline: '',
    time: '08:00',
    duration: '30',
  })
  const [sessions, setSessions] = useState([])
  // Rastrear si el usuario ha editado manualmente las sesiones
  const [userEdited, setUserEdited] = useState(false)

  // Recalcular sugerencias cuando cambian fechas, pero solo si el usuario
  // no ha editado manualmente (o si está en el estado inicial)
  useEffect(() => {
    if (!form.startDate || !form.deadline) { setSessions([]); return }
    if (!userEdited) {
      setSessions(calcSuggestions(form.startDate, form.deadline))
    }
    // Si el usuario ya editó, solo marcamos las que quedaron fuera de rango (sin añadir nuevas)
  }, [form.startDate, form.deadline]) // eslint-disable-line react-hooks/exhaustive-deps

  function setField(key, val) {
    setForm((f) => ({ ...f, [key]: val }))
  }

  function handleSetSessions(next) {
    setUserEdited(true)
    setSessions(next)
  }

  function handleDateChange(key, val) {
    setForm((f) => ({ ...f, [key]: val }))
    // Si el usuario no había tocado las sesiones, recalcular automáticamente
    if (!userEdited) return
    // Si ya editó, conservar sus sesiones (el editor las marcará fuera de rango)
  }

  function hasErrors() {
    if (sessions.length === 0) return true
    const seen = new Set()
    for (const s of sessions) {
      if (!s.date) return true
      if (!isInRange(s.date, form.startDate, form.deadline)) return true
      if (seen.has(s.date)) return true
      seen.add(s.date)
    }
    return false
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (!form.topic || !form.deadline) return
    if (hasErrors()) return

    // Reasignar IDs secuenciales limpios para el plan guardado
    const finalSessions = sessions.map((s, i) => ({
      id: i,
      date: s.date,
      dayLabel: s.dayLabel,
    }))

    const plan = {
      id: crypto.randomUUID(),
      topic: form.topic,
      reason: form.reason,
      startDate: form.startDate,
      deadline: form.deadline,
      time: form.time,
      duration: Number(form.duration),
      sessions: finalSessions,
      doneSessions: [],
      createdAt: new Date().toISOString(),
    }
    onSave(plan)
  }

  const canSave = form.topic && form.deadline && !hasErrors()

  const form_jsx = (
    <form className="new-plan-layout" onSubmit={handleSubmit} noValidate>
        {/* ── Columna izquierda: datos del plan ── */}
        <div className="form card">
          <div className="field">
            <label>Tema a estudiar *</label>
            <input
              type="text"
              placeholder="ej. Álgebra Lineal – Vectores"
              value={form.topic}
              onChange={(e) => setField('topic', e.target.value)}
              required
              autoComplete="off"
            />
          </div>

          <div className="field">
            <label>¿Por qué quieres aprenderlo?</label>
            <textarea
              placeholder="Motivación o contexto..."
              value={form.reason}
              onChange={(e) => setField('reason', e.target.value)}
            />
          </div>

          <div className="row">
            <div className="field">
              <label>Fecha de inicio *</label>
              <input
                type="date"
                value={form.startDate}
                onChange={(e) => handleDateChange('startDate', e.target.value)}
                required
              />
            </div>
            <div className="field">
              <label>Fecha límite *</label>
              <input
                type="date"
                value={form.deadline}
                min={form.startDate}
                onChange={(e) => handleDateChange('deadline', e.target.value)}
                required
              />
            </div>
          </div>

          <div className="row">
            <div className="field">
              <label>Hora del repaso</label>
              <input
                type="time"
                value={form.time}
                onChange={(e) => setField('time', e.target.value)}
              />
            </div>
            <div className="field">
              <label>Duración (min)</label>
              <input
                type="number"
                min="5"
                max="300"
                value={form.duration}
                onChange={(e) => setField('duration', e.target.value)}
              />
            </div>
          </div>

          <SpacedRepInfo />
        </div>

        {/* ── Columna derecha: vista previa ── */}
        <div className="card preview-card">
          <p className="field-label" style={{ marginBottom: 12 }}>Vista previa de sesiones</p>

          {!form.deadline ? (
            <p className="hint-text">Elige una fecha límite para ver las sesiones sugeridas.</p>
          ) : (
            <SessionEditor
              sessions={sessions}
              setSessions={handleSetSessions}
              startDate={form.startDate}
              deadline={form.deadline}
            />
          )}

          <div className="plan-actions">
            <button
              type="submit"
              className="btn-primary"
              disabled={!canSave}
              title={!canSave ? 'Completa el formulario y agrega al menos una sesión' : ''}
            >
              Guardar plan ✦
            </button>
            <button type="button" className="btn-ghost" onClick={onCancel}>
              Cancelar
            </button>
          </div>
        </div>
    </form>
  )

  if (inline) return form_jsx

  return (
    <div className="page">
      <div>
        <h1 className="page-title">Nuevo Plan</h1>
        <p className="page-subtitle">Define tu tema y personaliza las sesiones antes de guardar</p>
      </div>
      {form_jsx}
    </div>
  )
}
