import { useState } from "react";
import { useTasks } from "../hooks/useTasks";
import { useMaterias } from "../hooks/useMaterias";
import TaskForm from "./TaskForm";
import TaskList from "./TaskList";
import SessionPlanner from "./SessionPlanner";
import MateriasPanel from "./MateriasPanel";
import "../rescate.css";

export default function RescateModule() {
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
    <div className="rescate-module">
      <header className="rs-header">
        <div className="rs-header-inner">
          <div className="rs-header-brand">
            <span className="rs-header-icon">🎓</span>
            <div>
              <h1>Rescate de Semestre</h1>
              <p className="rs-app-subtitle">Organiza · Prioriza · Avanza</p>
            </div>
          </div>
          <div className="rs-header-stats">
            <div className="rs-stat-pill">
              <span className="rs-stat-num">{pendingCount}</span>
              <span className="rs-stat-label">pendientes</span>
            </div>
            <div className="rs-stat-pill">
              <span className="rs-stat-num">{materias.length}</span>
              <span className="rs-stat-label">materias</span>
            </div>
          </div>
        </div>
      </header>

      <main className="rs-main">
        {/* ── Columna izquierda: Materias + Formulario ── */}
        <aside className="rs-col-left">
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
        <section className="rs-col-center">
          <div className="rs-section-header">
            <h2>📋 Pendientes <span className="rs-count-badge">{pendingCount}</span></h2>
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
        <aside className="rs-col-right">
          <div className="rs-section-header">
            <h2>⏰ Sesión de hoy</h2>
          </div>
          <SessionPlanner tasks={tasks} />
        </aside>
      </main>

      <footer className="rs-footer">
        <small>Datos guardados en tu navegador · sin cuenta · sin servidor</small>
      </footer>
    </div>
  );
}
