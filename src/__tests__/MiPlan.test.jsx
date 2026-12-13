/**
 * Pruebas de la página "Mi plan" con funciones simuladas (jest.fn).
 */
import { screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import MiPlan from "../pages/MiPlan";
import { renderizar } from "../pruebas/render";

const plan = [
  { id: 1, titulo: "Cardio quemagrasa", duracion: 30, caloriasQuemadas: 280, completado: true },
  { id: 4, titulo: "HIIT express", duracion: 20, caloriasQuemadas: 300, completado: false },
];

function renderizarPlan(planInicial = plan) {
  const funciones = {
    alternarCompletado: jest.fn(),
    quitarDelPlan: jest.fn(),
    vaciarPlan: jest.fn(),
  };
  renderizar(<MiPlan plan={planInicial} {...funciones} />);
  return funciones;
}

describe("MiPlan", () => {
  it("debería mostrar un mensaje y un enlace cuando el plan está vacío", () => {
    renderizarPlan([]);
    expect(screen.getByText(/Tu plan está vacío/)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Explorar entrenamientos" })).toBeInTheDocument();
  });

  it("debería calcular el resumen con los entrenamientos completados", () => {
    renderizarPlan();

    const resumen = screen.getByTestId("resumen-plan");
    expect(within(resumen).getByText("1/2")).toBeInTheDocument();
    expect(within(resumen).getByText("30 min")).toBeInTheDocument();
    expect(within(resumen).getByText("280 kcal")).toBeInTheDocument();
    expect(screen.getByText("Progreso: 50%")).toBeInTheDocument();
    expect(screen.getByRole("checkbox", { name: /Cardio quemagrasa/ })).toBeChecked();
  });

  it("debería notificar al marcar, quitar y vaciar", async () => {
    const usuario = userEvent.setup();
    const { alternarCompletado, quitarDelPlan, vaciarPlan } = renderizarPlan();

    await usuario.click(screen.getByRole("checkbox", { name: /HIIT express/ }));
    await usuario.click(screen.getByRole("button", { name: "Quitar Cardio quemagrasa" }));
    await usuario.click(screen.getByRole("button", { name: "Vaciar plan" }));

    expect(alternarCompletado).toHaveBeenCalledWith(4);
    expect(quitarDelPlan).toHaveBeenCalledWith(1);
    expect(vaciarPlan).toHaveBeenCalledTimes(1);
  });
});
