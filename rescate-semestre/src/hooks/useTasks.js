import { useState, useEffect } from "react";
import { sortByPriority } from "../utils/priority";

const STORAGE_KEY = "rescate_tareas";

function today(offsetDays = 0) {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  return d.toISOString().split("T")[0];
}

const EJEMPLO = [
  { id: 1, materia: "Cálculo III", descripcion: "Tarea de integrales dobles", dueDate: today(2),  importance: 5, minutes: 90,  progress: 0  },
  { id: 2, materia: "POO",          descripcion: "Proyecto final en Java",    dueDate: today(5),  importance: 4, minutes: 180, progress: 20 },
  { id: 3, materia: "Inglés B2",    descripcion: "Essay de argumentación",    dueDate: today(7),  importance: 3, minutes: 60,  progress: 0  },
  { id: 4, materia: "Física II",    descripcion: "Reporte de laboratorio",    dueDate: today(10), importance: 4, minutes: 120, progress: 50 },
  { id: 5, materia: "Historia",     descripcion: "Línea del tiempo digital",  dueDate: today(14), importance: 2, minutes: 45,  progress: 0  },
];

export function useTasks() {
  const [tasks, setTasks] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored ? JSON.parse(stored) : EJEMPLO;
    } catch {
      return EJEMPLO;
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (task) => {
    setTasks(prev => [...prev, { ...task, id: Date.now(), progress: 0 }]);
  };

  const updateTask = (updated) => {
    setTasks(prev => prev.map(t => t.id === updated.id ? updated : t));
  };

  const deleteTask = (id) => {
    setTasks(prev => prev.filter(t => t.id !== id));
  };

  const updateProgress = (id, progress) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, progress } : t));
  };

  const sorted = sortByPriority(tasks);

  return { tasks: sorted, addTask, updateTask, deleteTask, updateProgress };
}
