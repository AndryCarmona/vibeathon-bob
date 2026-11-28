/**
 * Calcula el puntaje de prioridad de una tarea.
 * Puntaje = Urgencia × Importancia
 *
 * Urgencia:    max(0, 10 - díasRestantes)
 *              Llega a 10 cuando faltan 0 días, baja conforme hay más tiempo.
 * Importancia: valor 1–5 asignado por el usuario.
 */
export function calcPriority(task) {
  const hoy = new Date();
  hoy.setHours(0, 0, 0, 0);
  const entrega = new Date(task.dueDate + "T00:00:00");
  const dias = Math.ceil((entrega - hoy) / (1000 * 60 * 60 * 24));
  const urgencia = Math.max(0, 10 - dias);
  return urgencia * task.importance;
}

export function priorityLabel(score) {
  if (score >= 40) return { emoji: "🔴", texto: "Crítica — entrega inminente y muy importante" };
  if (score >= 20) return { emoji: "🟠", texto: "Alta — poco tiempo o alta relevancia" };
  if (score >= 8)  return { emoji: "🟡", texto: "Media — aún tienes margen" };
  return           { emoji: "🟢", texto: "Baja — no es urgente por ahora" };
}

export function sortByPriority(tasks) {
  return [...tasks].sort((a, b) => calcPriority(b) - calcPriority(a));
}

/** Genera bloques de sesión que no superen `minutosDisponibles`.
 *  Devuelve array de { task, minutos, parcial }.
 */
export function buildSession(tasks, minutosDisponibles) {
  const sorted = sortByPriority(tasks).filter(t => t.progress < 100);
  const bloques = [];
  let restante = minutosDisponibles;

  for (const task of sorted) {
    if (restante <= 0) break;
    const minPendientes = Math.round(task.minutes * (1 - task.progress / 100));
    if (minPendientes <= 0) continue;

    if (minPendientes <= restante) {
      bloques.push({ task, minutos: minPendientes, parcial: false });
      restante -= minPendientes;
    } else {
      // bloque parcial: ofrece dedicar lo que queda
      bloques.push({ task, minutos: restante, parcial: true });
      restante = 0;
    }
  }
  return bloques;
}
