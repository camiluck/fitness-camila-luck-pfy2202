/**
 * Pruebas del detalle. Apollo consulta el endpoint GraphQL que responde MSW.
 */
import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { graphql, HttpResponse } from "msw";
import { Route, Routes } from "react-router";
import { server } from "../mocks/server";
import DetalleEntrenamiento from "../pages/DetalleEntrenamiento";
import { renderizar, ESPERA_MS } from "../pruebas/render";

function renderizarDetalle(ruta, { plan = [], agregarAlPlan = jest.fn() } = {}) {
  renderizar(
    <Routes>
      <Route
        path="/entrenamientos/:id"
        element={<DetalleEntrenamiento plan={plan} agregarAlPlan={agregarAlPlan} />}
      />
    </Routes>,
    { initialEntries: [ruta], conApollo: true }
  );
  return { agregarAlPlan };
}

describe("DetalleEntrenamiento", () => {
  it("debería mostrar ejercicios, repeticiones y calorías obtenidos por GraphQL", async () => {
    renderizarDetalle("/entrenamientos/2");

    expect(screen.getByRole("status")).toHaveTextContent("Cargando detalle");
    expect(
      await screen.findByRole("heading", { name: "Fuerza tren superior" }, { timeout: ESPERA_MS })
    ).toBeInTheDocument();

    expect(screen.getByText("320 kcal")).toBeInTheDocument();
    expect(screen.getByText("45 min")).toBeInTheDocument();
    const filas = screen.getAllByRole("row");
    expect(filas).toHaveLength(5); // encabezado + 4 ejercicios
    expect(screen.getByRole("cell", { name: "Flexiones de brazos" })).toBeInTheDocument();
  });

  it("debería agregar el entrenamiento al plan con sus calorías", async () => {
    const usuario = userEvent.setup();
    const { agregarAlPlan } = renderizarDetalle("/entrenamientos/1");

    await usuario.click(
      await screen.findByRole("button", { name: "Agregar a mi plan" }, { timeout: ESPERA_MS })
    );

    expect(agregarAlPlan).toHaveBeenCalledWith(
      expect.objectContaining({ id: 1, titulo: "Cardio quemagrasa", caloriasQuemadas: 280 })
    );
  });

  it("debería indicar cuando el entrenamiento ya está en el plan", async () => {
    renderizarDetalle("/entrenamientos/1", {
      plan: [{ id: 1, titulo: "Cardio quemagrasa", completado: false }],
    });

    expect(
      await screen.findByText(/ya está en tu plan/, {}, { timeout: ESPERA_MS })
    ).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Agregar a mi plan" })).not.toBeInTheDocument();
  });

  it("debería mostrar el error GraphQL simulado y luego recuperarse", async () => {
    const usuario = userEvent.setup();
    renderizarDetalle("/entrenamientos/1");

    await screen.findByRole("heading", { name: "Cardio quemagrasa" }, { timeout: ESPERA_MS });
    await usuario.click(screen.getByRole("button", { name: "Simular error GraphQL" }));

    expect(
      await screen.findByText("No fue posible obtener el detalle del entrenamiento.", {}, { timeout: ESPERA_MS })
    ).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Reintentar" })).not.toBeInTheDocument();

    await usuario.click(screen.getByRole("button", { name: "Desactivar error simulado" }));
    expect(
      await screen.findByRole("heading", { name: "Cardio quemagrasa" }, { timeout: ESPERA_MS })
    ).toBeInTheDocument();
  });

  it("debería permitir reintentar cuando el servidor GraphQL falla", async () => {
    const usuario = userEvent.setup();
    // La primera respuesta falla; las siguientes usan el handler normal.
    server.use(
      graphql.query(
        "ObtenerEntrenamiento",
        () => HttpResponse.json({ errors: [{ message: "Servidor no disponible" }] }),
        { once: true }
      )
    );
    renderizarDetalle("/entrenamientos/3");

    expect(
      await screen.findByText("Servidor no disponible", {}, { timeout: ESPERA_MS })
    ).toBeInTheDocument();
    await usuario.click(screen.getByRole("button", { name: "Reintentar" }));

    expect(
      await screen.findByRole("heading", { name: "Piernas y glúteos" }, { timeout: ESPERA_MS })
    ).toBeInTheDocument();
  });

  it("debería informar cuando el entrenamiento no existe", async () => {
    renderizarDetalle("/entrenamientos/999");

    expect(
      await screen.findByText(/identificador 999/, {}, { timeout: ESPERA_MS })
    ).toBeInTheDocument();
  });
});
