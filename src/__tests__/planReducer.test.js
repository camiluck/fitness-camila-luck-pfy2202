/**
 * Pruebas de la lógica pura del plan (sin interfaz).
 */
import {
  ACCIONES,
  CLAVE_ALMACENAMIENTO,
  calcularResumen,
  cargarPlan,
  guardarPlan,
  planReducer,
} from "../plan/planReducer";

const cardio = { id: 1, titulo: "Cardio", duracion: 30, caloriasQuemadas: 280 };
const fuerza = { id: 2, titulo: "Fuerza", duracion: 45, caloriasQuemadas: 320 };

describe("planReducer", () => {
  it("debería agregar un entrenamiento sin completar", () => {
    const plan = planReducer([], { type: ACCIONES.AGREGAR, entrenamiento: cardio });
    expect(plan).toEqual([{ ...cardio, completado: false }]);
  });

  it("no debería duplicar un entrenamiento que ya está en el plan", () => {
    const inicial = planReducer([], { type: ACCIONES.AGREGAR, entrenamiento: cardio });
    const plan = planReducer(inicial, { type: ACCIONES.AGREGAR, entrenamiento: cardio });
    expect(plan).toBe(inicial);
  });

  it("debería alternar el estado completado solo del entrenamiento indicado", () => {
    let plan = [
      { ...cardio, completado: false },
      { ...fuerza, completado: false },
    ];
    plan = planReducer(plan, { type: ACCIONES.ALTERNAR_COMPLETADO, id: 1 });
    expect(plan.map((p) => p.completado)).toEqual([true, false]);
  });

  it("debería quitar un entrenamiento y vaciar el plan", () => {
    const plan = [{ ...cardio, completado: false }, { ...fuerza, completado: false }];
    expect(planReducer(plan, { type: ACCIONES.QUITAR, id: 1 })).toHaveLength(1);
    expect(planReducer(plan, { type: ACCIONES.VACIAR })).toEqual([]);
  });

  it("debería ignorar acciones desconocidas", () => {
    const plan = [{ ...cardio, completado: false }];
    expect(planReducer(plan, { type: "otra" })).toBe(plan);
  });
});

describe("calcularResumen", () => {
  it("debería devolver ceros para un plan vacío", () => {
    expect(calcularResumen([])).toEqual({
      total: 0, completados: 0, minutos: 0, calorias: 0, porcentaje: 0,
    });
  });

  it("debería sumar minutos y calorías solo de los completados", () => {
    const resumen = calcularResumen([
      { ...cardio, completado: true },
      { ...fuerza, completado: false },
    ]);
    expect(resumen).toEqual({
      total: 2, completados: 1, minutos: 30, calorias: 280, porcentaje: 50,
    });
  });
});

describe("persistencia del plan", () => {
  it("debería guardar y volver a cargar el plan", () => {
    const plan = [{ ...cardio, completado: true }];
    guardarPlan(plan);
    expect(cargarPlan()).toEqual(plan);
  });

  it("debería devolver un plan vacío si los datos están corruptos o no son lista", () => {
    localStorage.setItem(CLAVE_ALMACENAMIENTO, "{no es json");
    expect(cargarPlan()).toEqual([]);
    localStorage.setItem(CLAVE_ALMACENAMIENTO, '{"a":1}');
    expect(cargarPlan()).toEqual([]);
  });

  it("no debería fallar si el almacenamiento lanza un error al guardar", () => {
    const almacenamiento = { setItem: jest.fn(() => { throw new Error("cuota"); }) };
    expect(() => guardarPlan([], almacenamiento)).not.toThrow();
  });
});
