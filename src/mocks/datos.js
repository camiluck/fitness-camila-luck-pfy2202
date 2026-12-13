/**
 * Datos simulados de la aplicación.
 *
 * El listado (REST) expone solo la información resumida de cada entrenamiento.
 * El detalle (GraphQL) agrega los ejercicios, repeticiones y calorías.
 */
export const entrenamientos = [
  { id: 1, titulo: "Cardio quemagrasa", duracion: 30, categoria: "Cardio", nivel: "Principiante" },
  { id: 2, titulo: "Fuerza tren superior", duracion: 45, categoria: "Fuerza", nivel: "Intermedio" },
  { id: 3, titulo: "Piernas y glúteos", duracion: 40, categoria: "Fuerza", nivel: "Intermedio" },
  { id: 4, titulo: "HIIT express", duracion: 20, categoria: "HIIT", nivel: "Avanzado" },
  { id: 5, titulo: "Yoga y movilidad", duracion: 35, categoria: "Flexibilidad", nivel: "Principiante" },
  { id: 6, titulo: "Running por intervalos", duracion: 50, categoria: "Cardio", nivel: "Avanzado" },
];

export const detalles = {
  1: {
    descripcion: "Rutina aeróbica de bajo impacto para mejorar la resistencia.",
    caloriasQuemadas: 280,
    ejercicios: [
      { nombre: "Jumping jacks", series: 3, repeticiones: 30 },
      { nombre: "Skipping", series: 3, repeticiones: 40 },
      { nombre: "Burpees suaves", series: 3, repeticiones: 10 },
    ],
  },
  2: {
    descripcion: "Trabajo de pecho, espalda, hombros y brazos con peso libre.",
    caloriasQuemadas: 320,
    ejercicios: [
      { nombre: "Flexiones de brazos", series: 4, repeticiones: 12 },
      { nombre: "Remo con mancuerna", series: 4, repeticiones: 10 },
      { nombre: "Press militar", series: 3, repeticiones: 10 },
      { nombre: "Curl de bíceps", series: 3, repeticiones: 12 },
    ],
  },
  3: {
    descripcion: "Fortalecimiento del tren inferior con énfasis en glúteos.",
    caloriasQuemadas: 350,
    ejercicios: [
      { nombre: "Sentadillas", series: 4, repeticiones: 15 },
      { nombre: "Zancadas", series: 3, repeticiones: 12 },
      { nombre: "Puente de glúteos", series: 3, repeticiones: 20 },
    ],
  },
  4: {
    descripcion: "Intervalos de alta intensidad: 40 segundos de trabajo, 20 de descanso.",
    caloriasQuemadas: 300,
    ejercicios: [
      { nombre: "Burpees", series: 5, repeticiones: 12 },
      { nombre: "Mountain climbers", series: 5, repeticiones: 30 },
      { nombre: "Sentadilla con salto", series: 5, repeticiones: 15 },
    ],
  },
  5: {
    descripcion: "Secuencia de posturas para ganar flexibilidad y relajar el cuerpo.",
    caloriasQuemadas: 150,
    ejercicios: [
      { nombre: "Saludo al sol", series: 3, repeticiones: 5 },
      { nombre: "Perro boca abajo", series: 3, repeticiones: 1 },
      { nombre: "Postura del niño", series: 2, repeticiones: 1 },
    ],
  },
  6: {
    descripcion: "Carrera con cambios de ritmo para mejorar la velocidad.",
    caloriasQuemadas: 520,
    ejercicios: [
      { nombre: "Trote de calentamiento (min)", series: 1, repeticiones: 10 },
      { nombre: "Sprint de 400 m", series: 6, repeticiones: 1 },
      { nombre: "Trote suave (min)", series: 1, repeticiones: 10 },
    ],
  },
};
