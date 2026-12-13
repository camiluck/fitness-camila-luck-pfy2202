import { useCallback, useEffect, useReducer, useState } from "react";
import { NavLink, Route, Routes } from "react-router";
import Inicio from "./pages/Inicio";
import Entrenamientos from "./pages/Entrenamientos";
import DetalleEntrenamiento from "./pages/DetalleEntrenamiento";
import MiPlan from "./pages/MiPlan";
import PaginaNoEncontrada from "./pages/PaginaNoEncontrada";
import { obtenerEntrenamientos } from "./servicios/entrenamientos";
import {
  ACCIONES,
  cargarPlan,
  guardarPlan,
  planReducer,
} from "./plan/planReducer";

export default function App() {
  const [entrenamientos, setEntrenamientos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");
  const [plan, despachar] = useReducer(planReducer, undefined, () => cargarPlan());

  // Persistir el plan para que el usuario pueda seguir su progreso.
  useEffect(() => {
    guardarPlan(plan);
  }, [plan]);

  const cargarEntrenamientos = useCallback((tipoError = "") => {
    setCargando(true);
    setError("");

    obtenerEntrenamientos(tipoError)
      .then((datos) => setEntrenamientos(datos))
      .catch((err) => setError(err.message))
      .finally(() => setCargando(false));
  }, []);

  useEffect(() => {
    const controlador = new AbortController();

    obtenerEntrenamientos("", controlador.signal)
      .then((datos) => setEntrenamientos(datos))
      .catch((err) => {
        if (err.name !== "AbortError") setError(err.message);
      })
      .finally(() => {
        if (!controlador.signal.aborted) setCargando(false);
      });

    return () => controlador.abort();
  }, []);

  const agregarAlPlan = (entrenamiento) =>
    despachar({ type: ACCIONES.AGREGAR, entrenamiento });
  const alternarCompletado = (id) =>
    despachar({ type: ACCIONES.ALTERNAR_COMPLETADO, id });
  const quitarDelPlan = (id) => despachar({ type: ACCIONES.QUITAR, id });
  const vaciarPlan = () => despachar({ type: ACCIONES.VACIAR });

  return (
    <div className="contenedor">
      <header>
        <span className="marca">FitTrack</span>
        <nav aria-label="Navegación principal">
          <NavLink to="/" end>
            Inicio
          </NavLink>
          <NavLink to="/entrenamientos">Entrenamientos</NavLink>
          <NavLink to="/mi-plan">Mi plan ({plan.length})</NavLink>
        </nav>
      </header>

      <main>
        <Routes>
          <Route path="/" element={<Inicio plan={plan} />} />
          <Route
            path="/entrenamientos"
            element={
              <Entrenamientos
                entrenamientos={entrenamientos}
                cargando={cargando}
                error={error}
                cargarEntrenamientos={cargarEntrenamientos}
              />
            }
          />
          <Route
            path="/entrenamientos/:id"
            element={
              <DetalleEntrenamiento plan={plan} agregarAlPlan={agregarAlPlan} />
            }
          />
          <Route
            path="/mi-plan"
            element={
              <MiPlan
                plan={plan}
                alternarCompletado={alternarCompletado}
                quitarDelPlan={quitarDelPlan}
                vaciarPlan={vaciarPlan}
              />
            }
          />
          <Route path="*" element={<PaginaNoEncontrada />} />
        </Routes>
      </main>
    </div>
  );
}
