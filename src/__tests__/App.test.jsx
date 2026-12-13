/**
 * Pruebas de integración: App completa con REST + GraphQL simulados por MSW.
 * Validan el flujo de datos entre listado, detalle y plan.
 */
import { screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { http, HttpResponse } from "msw";
import App from "../App";
import { server } from "../mocks/server";
import { renderizar, ESPERA_MS } from "../pruebas/render";

const opciones = { timeout: ESPERA_MS };

describe("App (integración)", () => {
  it("debería mostrar la página de inicio con el plan vacío", () => {
    renderizar(<App />, { conApollo: true });

    expect(
      screen.getByRole("heading", { name: "Tu seguimiento de entrenamientos" })
    ).toBeInTheDocument();
    expect(screen.getByTestId("resumen-inicio")).toHaveTextContent("Aún no tienes");
    expect(screen.getByRole("link", { name: "Mi plan (0)" })).toBeInTheDocument();
  });

  it("debería cargar el listado REST al entrar en Entrenamientos", async () => {
    renderizar(<App />, { initialEntries: ["/entrenamientos"], conApollo: true });

    expect(screen.getByText("Cargando entrenamientos...")).toBeInTheDocument();
    expect(await screen.findAllByTestId("tarjeta-entrenamiento", {}, opciones)).toHaveLength(6);
  });

  it("debería manejar un error 500, reintentar y recuperar el listado", async () => {
    const usuario = userEvent.setup();
    renderizar(<App />, { initialEntries: ["/entrenamientos"], conApollo: true });
    await screen.findAllByTestId("tarjeta-entrenamiento", {}, opciones);

    await usuario.click(screen.getByRole("button", { name: "Simular error 500" }));
    expect(await screen.findByRole("alert", {}, opciones)).toHaveTextContent(
      "Error interno del servidor"
    );

    await usuario.click(screen.getByRole("button", { name: "Reintentar" }));
    expect(await screen.findAllByTestId("tarjeta-entrenamiento", {}, opciones)).toHaveLength(6);
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  });

  it("debería mostrar el error de conexión en la carga inicial", async () => {
    server.use(http.get("/api/entrenamientos", () => HttpResponse.error()));
    renderizar(<App />, { initialEntries: ["/entrenamientos"], conApollo: true });

    expect(await screen.findByRole("alert", {}, opciones)).toHaveTextContent(
      /error de conexión/
    );
  });

  it("debería agregar un entrenamiento al plan, completarlo y quitarlo", async () => {
    const usuario = userEvent.setup();
    renderizar(<App />, { initialEntries: ["/entrenamientos"], conApollo: true });

    const tarjetas = await screen.findAllByTestId("tarjeta-entrenamiento", {}, opciones);
    await usuario.click(within(tarjetas[3]).getByRole("link", { name: "Ver detalle" }));

    await usuario.click(
      await screen.findByRole("button", { name: "Agregar a mi plan" }, opciones)
    );
    expect(screen.getByText(/ya está en tu plan/)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Mi plan (1)" })).toBeInTheDocument();

    await usuario.click(screen.getByRole("link", { name: "Ir a mi plan" }));
    await usuario.click(screen.getByRole("checkbox", { name: /HIIT express/ }));
    expect(screen.getByText("Progreso: 100%")).toBeInTheDocument();
    expect(within(screen.getByTestId("resumen-plan")).getByText("300 kcal")).toBeInTheDocument();

    await usuario.click(screen.getByRole("button", { name: "Quitar HIIT express" }));
    expect(screen.getByText(/Tu plan está vacío/)).toBeInTheDocument();
  });

  it("debería conservar el plan guardado y vaciarlo", async () => {
    const usuario = userEvent.setup();
    localStorage.setItem(
      "fitness-plan",
      JSON.stringify([
        { id: 1, titulo: "Cardio quemagrasa", duracion: 30, caloriasQuemadas: 280, completado: true },
      ])
    );
    renderizar(<App />, { conApollo: true });

    expect(screen.getByTestId("resumen-inicio")).toHaveTextContent(
      "Llevas 1 de 1 entrenamientos completados (100%)"
    );

    await usuario.click(screen.getByRole("link", { name: "Mi plan (1)" }));
    await usuario.click(screen.getByRole("button", { name: "Vaciar plan" }));
    expect(screen.getByRole("link", { name: "Mi plan (0)" })).toBeInTheDocument();
    expect(JSON.parse(localStorage.getItem("fitness-plan"))).toEqual([]);
  });

  it("debería mostrar la página 404 y volver al inicio", async () => {
    const usuario = userEvent.setup();
    renderizar(<App />, { initialEntries: ["/no-existe"], conApollo: true });

    expect(screen.getByRole("heading", { name: "Página no encontrada" })).toBeInTheDocument();
    await usuario.click(screen.getByRole("link", { name: "Volver al inicio" }));
    expect(
      screen.getByRole("heading", { name: "Tu seguimiento de entrenamientos" })
    ).toBeInTheDocument();
  });
});
