/**
 * Servicio REST que obtiene el listado de entrenamientos.
 *
 * @param {string} tipoError - "404" o "500" para simular errores del backend.
 * @param {AbortSignal} [signal] - Permite cancelar la petición.
 * @returns {Promise<Array>} Listado de entrenamientos.
 */
export async function obtenerEntrenamientos(tipoError = "", signal) {
  const endpoint = tipoError
    ? `/api/entrenamientos?error=${tipoError}`
    : "/api/entrenamientos";

  let respuesta;
  try {
    respuesta = await fetch(endpoint, { signal });
  } catch (error) {
    if (error.name === "AbortError") throw error;
    throw new Error(
      "Ocurrió un error de conexión, por favor intente nuevamente.",
      { cause: error }
    );
  }

  if (respuesta.status === 404) {
    throw new Error("Recurso no encontrado");
  }
  if (!respuesta.ok) {
    throw new Error("Error interno del servidor");
  }

  return respuesta.json();
}
