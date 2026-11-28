import { useState, useEffect } from "react";

const EMPTY = {
  materiaId: "",
  descripcion: "",
  dueDate: "",
  importance: 3,
  minutes: 60,
};

function today() {
  return new Date().toISOString().split("T")[0];
}

export default function TaskForm({ onSave, editTask, onCancel, materias }) {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (editTask) {
      const mid = editTask.materiaId
        ?? materias.find(m => m.nombre === editTask.materia)?.id
        ?? "";
      setForm({ ...editTask, materiaId: mid });
    } else {
      setForm({ ...EMPTY, materiaId: materias[0]?.id ?? "" });
    }
    setErrors({});
  }, [editTask, materias]);

  const change = (e) => {
    const { name, value } = e.target;
    const numFields = ["importance", "minutes", "materiaId"];
    setForm(prev => ({
      ...prev,
      [name]: numFields.includes(name) ? Number(value) : value,
    }));
  };

  const validate = () => {
    const errs = {};
    if (!form.materiaId)            errs.materiaId   = "Selecciona una materia.";
    if (!form.descripcion.trim())   errs.descripcion = "La descripción es requerida.";
    if (!form.dueDate)              errs.dueDate     = "Indica la fecha de entrega.";
    else if (form.dueDate < today()) errs.dueDate    = "La fecha no puede ser anterior a hoy.";
    if (form.minutes < 5)           errs.minutes     = "Mínimo 5 minutos.";
    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    const materia = materias.find(m => m.id === Number(form.materiaId));
    onSave({
      ...form,
      materiaId: Number(form.materiaId),
      materia: materia?.nombre ?? "",
      progress: editTask?.progress ?? 0,
    });
    setForm({ ...EMPTY, materiaId: materias[0]?.id ?? "" });
  };

  const importanceLabels = ["", "Muy baja", "Baja", "Media", "Alta", "Muy alta"];

  return (
    <form className="rs-task-form" onSubmit={handleSubmit} noValidate>
      <h3 className="rs-form-title">{editTask ? "✏️ Editar tarea" : "➕ Nueva tarea"}</h3>

      <div className="rs-form-row">
        <label className="rs-label">
          Materia
          <select name="materiaId" value={form.materiaId} onChange={change}>
            <option value="">— Selecciona —</option>
            {materias.map(m => (
              <option key={m.id} value={m.id}>{m.nombre}</option>
            ))}
          </select>
          {errors.materiaId && <span className="rs-err">{errors.materiaId}</span>}
        </label>
        <label className="rs-label">
          Fecha de entrega
          <input type="date" name="dueDate" value={form.dueDate} onChange={change} min={today()} />
          {errors.dueDate && <span className="rs-err">{errors.dueDate}</span>}
        </label>
      </div>

      <label className="rs-label">
        Descripción
        <input
          name="descripcion"
          value={form.descripcion}
          onChange={change}
          placeholder="¿Qué debes entregar?"
          maxLength={120}
        />
        {errors.descripcion && <span className="rs-err">{errors.descripcion}</span>}
      </label>

      <div className="rs-form-row">
        <label className="rs-label">
          Importancia — <strong>{importanceLabels[form.importance]}</strong>
          <input type="range" name="importance" min={1} max={5} value={form.importance} onChange={change} />
        </label>
        <label className="rs-label">
          Minutos estimados
          <input type="number" name="minutes" min={5} max={600} value={form.minutes} onChange={change} />
          {errors.minutes && <span className="rs-err">{errors.minutes}</span>}
        </label>
      </div>

      <div className="rs-form-actions">
        <button type="submit" className="rs-btn-primary">
          {editTask ? "Guardar cambios" : "Agregar tarea"}
        </button>
        {editTask && (
          <button type="button" className="rs-btn-ghost" onClick={onCancel}>
            Cancelar
          </button>
        )}
      </div>
    </form>
  );
}
