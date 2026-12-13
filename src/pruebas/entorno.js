/**
 * Se ejecuta ANTES de cargar cualquier módulo de prueba (setupFiles).
 * Define los valores que Vite entrega mediante import.meta.env; el plugin de
 * Babel de Jest convierte import.meta.env.* en process.env.*.
 */
process.env.BASE_URL = "/";
process.env.DEV = "true";
process.env.VITE_MSW_ENABLED = "true";
process.env.MODE = "test";
