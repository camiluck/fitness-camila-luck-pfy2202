/**
 * Reducer puro que administra el plan de entrenamientos del usuario.
 * Cada elemento del plan guarda un resumen del entrenamiento y si fue completado.
 */
export const ACCIONES = {
  AGREGAR: "agregar",
  ALTERNAR_COMPLETADO: "alternarCompletado",
  QUITAR: "quitar",
  VACIAR: "vaciar",
};

export function planReducer(plan, accion) {
  switch (accion.type) {
    case ACCIONES.AGREGAR: {
      const { entrenamiento } = accion;
      if (plan.some((item) => item.id === entrenamiento.id)) return plan;
      return [
        ...plan,
        {
          id: entrenamiento.id,
          titulo: entrenamiento.titulo,
          duracion: entrenamiento.duracion,
          caloriasQuemadas: entrenamiento.caloriasQuemadas,
          completado: false,
        },
      ];
    }
    case ACCIONES.ALTERNAR_COMPLETADO:
      return plan.map((item) =>
        item.id === accion.id ? { ...item, completado: !item.completado } : item
      );
    case ACCIONES.QUITAR:
      return plan.filter((item) => item.id !== accion.id);
    case ACCIONES.VACIAR:
      return [];
    default:
      return plan;
  }
}

/**
 * Calcula el progreso del plan: totales, completados, minutos y calorías
 * de los entrenamientos completados y el porcentaje de avance.
 */
export function calcularResumen(plan) {
  const completados = plan.filter((item) => item.completado);
  return {
    total: plan.length,
    completados: completados.length,
    minutos: completados.reduce((suma, item) => suma + item.duracion, 0),
    calorias: completados.reduce((suma, item) => suma + item.caloriasQuemadas, 0),
    porcentaje: plan.length
      ? Math.round((completados.length / plan.length) * 100)
      : 0,
  };
}

export const CLAVE_ALMACENAMIENTO = "fitness-plan";

/** Lee el plan guardado. Si no existe o está corrupto, devuelve un plan vacío. */
export function cargarPlan(almacenamiento = globalThis.localStorage) {
  try {
    const guardado = JSON.parse(almacenamiento.getItem(CLAVE_ALMACENAMIENTO));
    return Array.isArray(guardado) ? guardado : [];
  } catch {
    return [];
  }
}

/** Guarda el plan. Los errores de almacenamiento no interrumpen la aplicación. */
export function guardarPlan(plan, almacenamiento = globalThis.localStorage) {
  try {
    almacenamiento.setItem(CLAVE_ALMACENAMIENTO, JSON.stringify(plan));
  } catch {
    // El navegador puede bloquear localStorage (modo privado, cuota llena).
  }
}
