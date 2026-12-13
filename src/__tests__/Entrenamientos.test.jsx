/**
 * Pruebas del componente de listado aislado (recibe los datos por props).
 */
import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Entrenamientos from "../pages/Entrenamientos";
import { entrenamientos } from "../mocks/datos";
import { renderizar } from "../pruebas/render";

function renderizarListado(props = {}) {
  const cargarEntrenamientos = jest.fn();
  renderizar(
    <Entrenamientos
      entrenamientos={entrenamientos}
      cargando={false}
      error=""
      cargarEntrenamientos={cargarEntrenamientos}
      {...props}
    />,
    { initialEntries: ["/entrenamientos"] }
  );
  return { cargarEntrenamientos };
}

describe("Entrenamientos", () => {
  it("debería mostrar una tarjeta por entrenamiento con duración y nivel", () => {
    renderizarListado();

    expect(screen.getAllByTestId("tarjeta-entrenamiento")).toHaveLength(6);
    expect(screen.getByRole("heading", { name: "HIIT express" })).toBeInTheDocument();
    expect(screen.getByText("20 min · Avanzado")).toBeInTheDocument();
    expect(screen.getAllByRole("link", { name: "Ver detalle" })[0]).toHaveAttribute(
      "href",
      "/entrenamientos/1"
    );
  });

  it("debería filtrar los entrenamientos por categoría", async () => {
    const usuario = userEvent.setup();
    renderizarListado();

    await usuario.selectOptions(screen.getByLabelText(/Filtrar por categoría/), "Fuerza");

    const tarjetas = screen.getAllByTestId("tarjeta-entrenamiento");
    expect(tarjetas).toHaveLength(2);
    expect(screen.queryByText("Cardio quemagrasa")).not.toBeInTheDocument();

    await usuario.selectOptions(screen.getByLabelText(/Filtrar por categoría/), "");
    expect(screen.getAllByTestId("tarjeta-entrenamiento")).toHaveLength(6);
  });

  it("debería llamar a cargarEntrenamientos con el tipo de error de cada botón", async () => {
    const usuario = userEvent.setup();
    const { cargarEntrenamientos } = renderizarListado();

    await usuario.click(screen.getByRole("button", { name: "Actualizar entrenamientos" }));
    await usuario.click(screen.getByRole("button", { name: "Simular error 404" }));
    await usuario.click(screen.getByRole("button", { name: "Simular error 500" }));

    expect(cargarEntrenamientos.mock.calls).toEqual([[], ["404"], ["500"]]);
  });

  it("debería mostrar el estado de carga y deshabilitar los botones", () => {
    renderizarListado({ cargando: true, entrenamientos: [] });

    expect(screen.getByRole("status")).toHaveTextContent("Cargando entrenamientos...");
    expect(screen.getByRole("button", { name: "Simular error 404" })).toBeDisabled();
  });

  it("debería mostrar el error y permitir reintentar", async () => {
    const usuario = userEvent.setup();
    const { cargarEntrenamientos } = renderizarListado({
      error: "Recurso no encontrado",
      entrenamientos: [],
    });

    expect(screen.getByRole("alert")).toHaveTextContent("Recurso no encontrado");
    await usuario.click(screen.getByRole("button", { name: "Reintentar" }));
    expect(cargarEntrenamientos).toHaveBeenCalledWith();
  });

  it("debería informar cuando no hay entrenamientos", () => {
    renderizarListado({ entrenamientos: [] });
    expect(
      screen.getByText("No hay entrenamientos disponibles por el momento.")
    ).toBeInTheDocument();
  });
});
