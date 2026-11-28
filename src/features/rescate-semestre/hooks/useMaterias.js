import { useState, useEffect } from "react";

const KEY = "rescate_materias";

const DEFAULT_MATERIAS = [
  { id: 1, nombre: "Cálculo III",  color: "#b39ddb" },
  { id: 2, nombre: "POO",          color: "#90a4c8" },
  { id: 3, nombre: "Inglés B2",    color: "#a5c4a0" },
  { id: 4, nombre: "Física II",    color: "#c4a8b0" },
  { id: 5, nombre: "Historia",     color: "#c4b89a" },
];

export function useMaterias() {
  const [materias, setMaterias] = useState(() => {
    try {
      const s = localStorage.getItem(KEY);
      return s ? JSON.parse(s) : DEFAULT_MATERIAS;
    } catch { return DEFAULT_MATERIAS; }
  });

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(materias));
  }, [materias]);

  const addMateria = (nombre) => {
    if (!nombre.trim()) return;
    const colors = ["#b39ddb","#90a4c8","#a5c4a0","#c4a8b0","#c4b89a","#aec6b0","#b8a9c9"];
    const color = colors[materias.length % colors.length];
    setMaterias(prev => [...prev, { id: Date.now(), nombre: nombre.trim(), color }]);
  };

  const renameMateria = (id, nombre) => {
    setMaterias(prev => prev.map(m => m.id === id ? { ...m, nombre } : m));
  };

  const deleteMateria = (id) => {
    setMaterias(prev => prev.filter(m => m.id !== id));
  };

  return { materias, addMateria, renameMateria, deleteMateria };
}
