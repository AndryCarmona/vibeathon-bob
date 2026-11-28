import { useState } from 'react'
import Home from './components/Home.jsx'
import Agenda from './components/Agenda.jsx'
import RescateModule from './features/rescate-semestre/components/RescateModule.jsx'
import { usePlans } from './hooks/usePlans.js'

function IconHome() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      <polyline points="9 22 9 12 15 12 15 22" />
    </svg>
  )
}

function IconCalendar() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <rect x="3" y="4" width="18" height="18" rx="2" />
      <path d="M16 2v4M8 2v4M3 10h18" />
    </svg>
  )
}

function IconRescate() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M22 10v6M2 10l10-7 10 7" />
      <path d="M6 10v8a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2v-8" />
      <path d="M9 21v-6a3 3 0 0 1 6 0v6" />
    </svg>
  )
}

const NAV_ITEMS = [
  { id: 'home',    label: 'Inicio',  Icon: IconHome },
  { id: 'agenda',  label: 'Agenda',  Icon: IconCalendar },
  { id: 'rescate', label: 'Rescate', Icon: IconRescate },
]

export default function App() {
  const [tab, setTab] = useState('home')
  const [agendaFormOpen, setAgendaFormOpen] = useState(false)
  const { plans, addPlan, toggleSession, deletePlan } = usePlans()

  function handleSavePlan(plan) {
    addPlan(plan)
    setAgendaFormOpen(false)
  }

  function handleNewPlanFromHome() {
    setTab('agenda')
    setAgendaFormOpen(true)
  }

  function handleTabChange(id) {
    setTab(id)
    if (id !== 'agenda') setAgendaFormOpen(false)
  }

  return (
    <div className="app-shell">

      {/* ── Sidebar (solo ≥1024px) ── */}
      <aside className="sidebar" aria-label="Navegación principal">
        <div className="sidebar-brand">
          <span className="sidebar-logo">✦</span>
          <span className="sidebar-name">Atena</span>
        </div>
        <nav className="sidebar-nav" aria-label="Secciones">
          {NAV_ITEMS.map(({ id, label, Icon }) => (
            <button
              key={id}
              className={`sidebar-item${tab === id ? ' active' : ''}`}
              onClick={() => handleTabChange(id)}
              aria-current={tab === id ? 'page' : undefined}
            >
              <Icon />
              <span>{label}</span>
            </button>
          ))}
        </nav>
      </aside>

      {/* ── Área de contenido ── */}
      <div className="content-area">
        {tab === 'home' && (
          <Home
            plans={plans}
            onToggle={toggleSession}
            onNewPlan={handleNewPlanFromHome}
          />
        )}
        {tab === 'agenda' && (
          <Agenda
            plans={plans}
            onToggle={toggleSession}
            onDelete={deletePlan}
            onSavePlan={handleSavePlan}
            formOpen={agendaFormOpen}
            onOpenForm={() => setAgendaFormOpen(true)}
            onCloseForm={() => setAgendaFormOpen(false)}
          />
        )}
        {tab === 'rescate' && (
          <RescateModule />
        )}
      </div>

      {/* ── Nav inferior (solo <1024px) ── */}
      <nav className="nav" aria-label="Navegación inferior">
        {NAV_ITEMS.map(({ id, label, Icon }) => (
          <button
            key={id}
            className={tab === id ? 'active' : ''}
            onClick={() => handleTabChange(id)}
            aria-current={tab === id ? 'page' : undefined}
          >
            <Icon />
            {label}
          </button>
        ))}
      </nav>

    </div>
  )
}
