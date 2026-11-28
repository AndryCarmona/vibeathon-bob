import TaskItem from "./TaskItem";

export default function TaskList({ tasks, onEdit, onDelete, onProgressChange, materias }) {
  const getMateriaColor = (task) =>
    materias.find(m => m.id === task.materiaId || m.nombre === task.materia)?.color ?? "#b39ddb";

  const pending = tasks.filter(t => t.progress < 100);
  const done    = tasks.filter(t => t.progress === 100);

  if (tasks.length === 0) {
    return <p className="rs-empty-msg">No hay tareas. ¡Agrega la primera! 🎉</p>;
  }

  return (
    <div className="rs-task-list-container">
      {pending.length === 0
        ? <p className="rs-empty-msg">¡Todo al día! 🎊</p>
        : pending.map(task => (
            <TaskItem
              key={task.id}
              task={task}
              onEdit={onEdit}
              onDelete={onDelete}
              onProgressChange={onProgressChange}
              materiaColor={getMateriaColor(task)}
            />
          ))
      }

      {done.length > 0 && (
        <details className="rs-done-section">
          <summary className="rs-done-summary">✅ Completadas ({done.length})</summary>
          {done.map(task => (
            <TaskItem
              key={task.id}
              task={task}
              onEdit={onEdit}
              onDelete={onDelete}
              onProgressChange={onProgressChange}
              materiaColor={getMateriaColor(task)}
            />
          ))}
        </details>
      )}
    </div>
  );
}
