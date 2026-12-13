/**
 * Pruebas del servicio REST. MSW responde las peticiones a /api/entrenamientos.
 */
import { http, HttpResponse } from "msw";
import { server } from "../mocks/server";
import { obtenerEntrenamientos } from "../servicios/entrenamientos";

describe("obtenerEntrenamientos (REST)", () => {
  it("debería devolver el listado con título, duración y categoría", async () => {
    const datos = await obtenerEntrenamientos();

    expect(datos).toHaveLength(6);
    expect(datos[0]).toEqual(
      expect.objectContaining({
        titulo: "Cardio quemagrasa",
        duracion: 30,
        categoria: "Cardio",
      })
    );
  });

  it("debería lanzar 'Recurso no encontrado' ante un 404", async () => {
    await expect(obtenerEntrenamientos("404")).rejects.toThrow("Recurso no encontrado");
  });

  it("debería lanzar 'Error interno del servidor' ante un 500", async () => {
    await expect(obtenerEntrenamientos("500")).rejects.toThrow(
      "Error interno del servidor"
    );
  });

  it("debería informar un error de conexión cuando la red falla", async () => {
    server.use(http.get("/api/entrenamientos", () => HttpResponse.error()));

    await expect(obtenerEntrenamientos()).rejects.toThrow(/error de conexión/);
  });

  it("debería propagar AbortError cuando la petición se cancela", async () => {
    const controlador = new AbortController();
    controlador.abort();

    await expect(obtenerEntrenamientos("", controlador.signal)).rejects.toMatchObject({
      name: "AbortError",
    });
  });
});
