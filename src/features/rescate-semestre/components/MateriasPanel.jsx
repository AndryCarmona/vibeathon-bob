import { useState } from "react";

export default function MateriasPanel({ materias, onAdd, onRename, onDelete }) {
  const [nueva, setNueva] = useState("");
  const [editId, setEditId] = useState(null);
  const [editVal, setEditVal] = useState("");

  const handleAdd = () => {
    if (!nueva.trim()) return;
    onAdd(nueva);
    setNueva("");
  };

  const startEdit = (m) => { setEditId(m.id); setEditVal(m.nombre); };
  const saveEdit = () => {
    if (editVal.trim()) onRename(editId, editVal.trim());
    setEditId(null);
  };

  return (
    <div className="rs-materias-panel">
      <h3>📚 Materias</h3>

      <div className="rs-materia-add-row">
        <input
          value={nueva}
          onChange={e => setNueva(e.target.value)}
          onKeyDown={e => e.key === "Enter" && handleAdd()}
          placeholder="Nueva materia…"
          maxLength={40}
        />
        <button className="rs-btn-primary rs-btn-sm-add" onClick={handleAdd}>+ Agregar</button>
      </div>

      <ul className="rs-materia-list">
        {materias.map(m => (
          <li key={m.id} className="rs-materia-item">
            <span className="rs-materia-dot" style={{ background: m.color }} />
            {editId === m.id ? (
              <>
                <input
                  className="rs-materia-edit-input"
                  value={editVal}
                  onChange={e => setEditVal(e.target.value)}
                  onKeyDown={e => { if (e.key === "Enter") saveEdit(); if (e.key === "Escape") setEditId(null); }}
                  autoFocus
                />
                <button className="rs-btn-sm rs-btn-edit" onClick={saveEdit}>✓</button>
                <button className="rs-btn-sm rs-btn-ghost-sm" onClick={() => setEditId(null)}>✕</button>
              </>
            ) : (
              <>
                <span className="rs-materia-nombre">{m.nombre}</span>
                <button className="rs-btn-sm rs-btn-edit" onClick={() => startEdit(m)}>✏️</button>
                <button className="rs-btn-sm rs-btn-delete" onClick={() => onDelete(m.id)}>🗑️</button>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
