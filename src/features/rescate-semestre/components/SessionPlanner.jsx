import { useState } from "react";
import { buildSession, calcPriority, priorityLabel } from "../utils/priority";

export default function SessionPlanner({ tasks }) {
  const [minutos, setMinutos] = useState(90);
  const [bloques, setBloques] = useState(null);

  const planear = () => setBloques(buildSession(tasks, minutos));

  const totalAsignado = bloques ? bloques.reduce((s, b) => s + b.minutos, 0) : 0;
  const pending = tasks.filter(t => t.progress < 100);

  return (
    <div className="rs-planner-panel">
      <div className="rs-planner-top">
        <div className="rs-planner-input-group">
          <label className="rs-planner-label">
            ⏰ Minutos disponibles hoy
            <input
              type="number"
              min={5}
              max={600}
              value={minutos}
              onChange={e => { setMinutos(Number(e.target.value)); setBloques(null); }}
              className="rs-planner-input"
            />
          </label>
          <button className="rs-btn-primary" onClick={planear}>Generar plan</button>
        </div>

        {bloques !== null && (
          <p className="rs-planner-summary">
            {bloques.length === 0
              ? "¡Sin pendientes! 🎉"
              : <>Plan: <strong>{totalAsignado}</strong> / {minutos} min asignados</>
            }
          </p>
        )}
      </div>

      {/* Cola de prioridad siempre visible */}
      <div className="rs-priority-queue">
        <h4 className="rs-pq-title">Cola de prioridad</h4>
        {pending.length === 0
          ? <p className="rs-empty-msg-sm">Sin pendientes</p>
          : pending.map((t, i) => {
              const score = calcPriority(t);
              const { emoji } = priorityLabel(score);
              const inPlan = bloques?.some(b => b.task.id === t.id);
              return (
                <div key={t.id} className={`rs-pq-item${inPlan ? " rs-pq-in-plan" : ""}`}>
                  <span className="rs-pq-rank">#{i + 1}</span>
                  <span className="rs-pq-emoji">{emoji}</span>
                  <div className="rs-pq-info">
                    <span className="rs-pq-materia">{t.materia}</span>
                    <span className="rs-pq-desc">{t.descripcion}</span>
                  </div>
                  <span className="rs-pq-score">{score.toFixed(0)} pts</span>
                </div>
              );
            })
        }
      </div>

      {/* Bloques de trabajo */}
      {bloques !== null && bloques.length > 0 && (
        <div className="rs-bloques-section">
          <h4 className="rs-pq-title">📅 Bloques de trabajo</h4>
          <div className="rs-bloques">
            {bloques.map((b, i) => (
              <div key={b.task.id} className={`rs-bloque${b.parcial ? " rs-bloque-parcial" : ""}`}>
                <span className="rs-bloque-num">#{i + 1}</span>
                <div className="rs-bloque-info">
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
