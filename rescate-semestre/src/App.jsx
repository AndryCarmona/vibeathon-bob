import { useState } from "react";
import { useTasks } from "./hooks/useTasks";
import { useMaterias } from "./hooks/useMaterias";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import SessionPlanner from "./components/SessionPlanner";
import MateriasPanel from "./components/MateriasPanel";

export default function App() {
  const { materias, addMateria, renameMateria, deleteMateria } = useMaterias();
  const { tasks, addTask, updateTask, deleteTask, updateProgress } = useTasks();
  const [editTask, setEditTask] = useState(null);

  const handleSave = (task) => {
    if (task.id) updateTask(task);
    else addTask(task);
    setEditTask(null);
  };

  const handleDelete = (id) => {
    if (window.confirm("¿Eliminar esta tarea?")) deleteTask(id);
  };

  const handleDeleteMateria = (id) => {
    const tiene = tasks.some(t => t.materiaId === id);
    if (tiene && !window.confirm("Esta materia tiene tareas asignadas. ¿Eliminarla de todas formas?")) return;
    deleteMateria(id);
  };

  const pendingCount = tasks.filter(t => t.progress < 100).length;

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-inner">
          <div className="header-brand">
            <span className="header-icon">🎓</span>
            <div>
              <h1>Rescate de Semestre</h1>
              <p className="app-subtitle">Organiza · Prioriza · Avanza</p>
            </div>
          </div>
          <div className="header-stats">
            <div className="stat-pill">
              <span className="stat-num">{pendingCount}</span>
              <span className="stat-label">pendientes</span>
            </div>
            <div className="stat-pill">
              <span className="stat-num">{materias.length}</span>
              <span className="stat-label">materias</span>
            </div>
          </div>
        </div>
      </header>

      <main className="app-main">
        {/* ── Columna izquierda: Materias + Formulario ── */}
        <aside className="col-left">
          <MateriasPanel
            materias={materias}
            onAdd={addMateria}
            onRename={renameMateria}
            onDelete={handleDeleteMateria}
          />
          <TaskForm
            onSave={handleSave}
            editTask={editTask}
            onCancel={() => setEditTask(null)}
            materias={materias}
          />
        </aside>

        {/* ── Columna central: Lista de tareas ── */}
        <section className="col-center">
          <div className="section-header">
            <h2>📋 Pendientes <span className="count-badge">{pendingCount}</span></h2>
          </div>
          <TaskList
            tasks={tasks}
            onEdit={setEditTask}
            onDelete={handleDelete}
            onProgressChange={updateProgress}
            materias={materias}
          />
        </section>

        {/* ── Columna derecha: Planeador de sesión ── */}
        <aside className="col-right">
          <div className="section-header">
            <h2>⏰ Sesión de hoy</h2>
          </div>
          <SessionPlanner tasks={tasks} />
        </aside>
      </main>

      <footer className="app-footer">
        <small>Datos guardados en tu navegador · sin cuenta · sin servidor</small>
      </footer>
    </div>
  );
}
