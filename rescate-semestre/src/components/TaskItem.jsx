import { calcPriority, priorityLabel } from "../utils/priority";

export default function TaskItem({ task, onEdit, onDelete, onProgressChange, materiaColor }) {
  const score = calcPriority(task);
  const { emoji, texto } = priorityLabel(score);

  const hoy = new Date();
  hoy.setHours(0, 0, 0, 0);
  const entrega = new Date(task.dueDate + "T00:00:00");
  const dias = Math.ceil((entrega - hoy) / (1000 * 60 * 60 * 24));
  const diasTexto = dias <= 0 ? "¡Hoy!" : dias === 1 ? "Mañana" : `${dias} días`;

  const minPendientes = Math.round(task.minutes * (1 - task.progress / 100));
  const priorityClass = score >= 40 ? "critica" : score >= 20 ? "alta" : score >= 8 ? "media" : "baja";

  return (
    <div className={`task-card priority-${priorityClass}`} style={{ "--mat-color": materiaColor ?? "#b39ddb" }}>
      <div className="task-header">
        <span className="task-materia-chip">{task.materia}</span>
        <span className={`task-dias-badge dias-${priorityClass}`}>{diasTexto}</span>
      </div>

      <p className="task-desc">{task.descripcion}</p>

      <div className="task-meta">
        <span className="priority-pill" title="Puntaje de prioridad">
          {emoji} {texto} <span className="score-num">({score.toFixed(0)} pts)</span>
        </span>
        <span className="min-badge">⏱ {minPendientes} min</span>
      </div>

      <div className="progress-section">
        <div className="progress-label-row">
          <label htmlFor={`prog-${task.id}`}>Avance</label>
          <strong>{task.progress}%</strong>
        </div>
        <input
          id={`prog-${task.id}`}
          type="range"
          min={0}
          max={100}
          step={5}
          value={task.progress}
          onChange={(e) => onProgressChange(task.id, Number(e.target.value))}
        />
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${task.progress}%` }} />
        </div>
      </div>

      <div className="task-actions">
        <button className="btn-sm btn-edit" onClick={() => onEdit(task)}>✏️ Editar</button>
        <button className="btn-sm btn-delete" onClick={() => onDelete(task.id)}>🗑️ Eliminar</button>
        {task.progress === 100 && <span className="done-badge">✅ Listo</span>}
      </div>
    </div>
  );
}
