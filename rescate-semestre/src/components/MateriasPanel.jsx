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
    <div className="materias-panel">
      <h3>📚 Materias</h3>

      <div className="materia-add-row">
        <input
          value={nueva}
          onChange={e => setNueva(e.target.value)}
          onKeyDown={e => e.key === "Enter" && handleAdd()}
          placeholder="Nueva materia…"
          maxLength={40}
        />
        <button className="btn-primary btn-sm-add" onClick={handleAdd}>+ Agregar</button>
      </div>

      <ul className="materia-list">
        {materias.map(m => (
          <li key={m.id} className="materia-item">
            <span className="materia-dot" style={{ background: m.color }} />
            {editId === m.id ? (
              <>
                <input
                  className="materia-edit-input"
                  value={editVal}
                  onChange={e => setEditVal(e.target.value)}
                  onKeyDown={e => { if (e.key === "Enter") saveEdit(); if (e.key === "Escape") setEditId(null); }}
                  autoFocus
                />
                <button className="btn-sm btn-edit" onClick={saveEdit}>✓</button>
                <button className="btn-sm btn-ghost-sm" onClick={() => setEditId(null)}>✕</button>
              </>
            ) : (
              <>
                <span className="materia-nombre">{m.nombre}</span>
                <button className="btn-sm btn-edit" onClick={() => startEdit(m)}>✏️</button>
                <button className="btn-sm btn-delete" onClick={() => onDelete(m.id)}>🗑️</button>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
