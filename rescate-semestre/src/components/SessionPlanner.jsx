import { useState } from "react";
import { buildSession, calcPriority, priorityLabel } from "../utils/priority";

export default function SessionPlanner({ tasks }) {
  const [minutos, setMinutos] = useState(90);
  const [bloques, setBloques] = useState(null);

  const planear = () => setBloques(buildSession(tasks, minutos));

  const totalAsignado = bloques ? bloques.reduce((s, b) => s + b.minutos, 0) : 0;
  const pending = tasks.filter(t => t.progress < 100);

  return (
    <div className="planner-panel">
      <div className="planner-top">
        <div className="planner-input-group">
          <label className="planner-label">
            ⏰ Minutos disponibles hoy
            <input
              type="number"
              min={5}
              max={600}
              value={minutos}
              onChange={e => { setMinutos(Number(e.target.value)); setBloques(null); }}
              className="planner-input"
            />
          </label>
          <button className="btn-primary" onClick={planear}>Generar plan</button>
        </div>

        {bloques !== null && (
          <p className="planner-summary">
            {bloques.length === 0
              ? "¡Sin pendientes! 🎉"
              : <>Plan: <strong>{totalAsignado}</strong> / {minutos} min asignados</>
            }
          </p>
        )}
      </div>

      {/* Cola de prioridad siempre visible */}
      <div className="priority-queue">
        <h4 className="pq-title">Cola de prioridad</h4>
        {pending.length === 0
          ? <p className="empty-msg-sm">Sin pendientes</p>
          : pending.map((t, i) => {
              const score = calcPriority(t);
              const { emoji } = priorityLabel(score);
              const inPlan = bloques?.some(b => b.task.id === t.id);
              return (
                <div key={t.id} className={`pq-item ${inPlan ? "pq-in-plan" : ""}`}>
                  <span className="pq-rank">#{i + 1}</span>
                  <span className="pq-emoji">{emoji}</span>
                  <div className="pq-info">
                    <span className="pq-materia">{t.materia}</span>
                    <span className="pq-desc">{t.descripcion}</span>
                  </div>
                  <span className="pq-score">{score.toFixed(0)} pts</span>
                </div>
              );
            })
        }
      </div>

      {/* Bloques de trabajo */}
      {bloques !== null && bloques.length > 0 && (
        <div className="bloques-section">
          <h4 className="pq-title">📅 Bloques de trabajo</h4>
          <div className="bloques">
            {bloques.map((b, i) => (
              <div key={b.task.id} className={`bloque ${b.parcial ? "bloque-parcial" : ""}`}>
                <span className="bloque-num">#{i + 1}</span>
                <div className="bloque-info">
                  <strong>{b.task.materia}</strong> — {b.task.descripcion}
                  <br />
                  <span>⏱ <strong>{b.minutos} min</strong>
                    {b.parcial && <em> · bloque parcial (tarea larga)</em>}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
