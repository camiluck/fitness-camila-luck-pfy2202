import "@testing-library/jest-dom";
import { server } from "../mocks/server";

// Las variables de import.meta.env se definen en src/pruebas/entorno.js.

// Limpia el plan guardado para que cada prueba sea independiente.
beforeEach(() => {
  localStorage.clear();
});

beforeAll(() => {
  server.listen({ onUnhandledRequest: "error" });
});

afterEach(() => {
  server.resetHandlers();
});

afterAll(() => {
  server.close();
});
