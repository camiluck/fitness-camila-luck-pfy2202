import { Link } from "react-router";
import { calcularResumen } from "../plan/planReducer";

export default function MiPlan({ plan, alternarCompletado, quitarDelPlan, vaciarPlan }) {
  const resumen = calcularResumen(plan);

  return (
    <section>
      <h1>Mi plan de entrenamiento</h1>

      {plan.length === 0 ? (
        <div className="tarjeta">
          <p>Tu plan está vacío. Agrega entrenamientos desde el listado.</p>
          <Link to="/entrenamientos">Explorar entrenamientos</Link>
        </div>
      ) : (
        <>
          <div className="resumen" data-testid="resumen-plan">
            <div>
              <strong>
                {resumen.completados}/{resumen.total}
              </strong>
              <span>completados</span>
            </div>
            <div>
              <strong>{resumen.minutos} min</strong>
              <span>entrenados</span>
            </div>
            <div>
              <strong>{resumen.calorias} kcal</strong>
              <span>quemadas</span>
            </div>
          </div>

          <progress
            max="100"
            value={resumen.porcentaje}
            aria-label="Progreso del plan"
          >
            {resumen.porcentaje}%
          </progress>
          <p>Progreso: {resumen.porcentaje}%</p>

          <ul className="lista-plan">
            {plan.map((item) => (
              <li
                key={item.id}
                className={item.completado ? "completado" : ""}
                data-testid="item-plan"
              >
                <label>
                  <input
                    type="checkbox"
                    checked={item.completado}
                    onChange={() => alternarCompletado(item.id)}
                  />{" "}
                  {item.titulo}
                </label>
                <span>
                  {item.duracion} min · {item.caloriasQuemadas} kcal
                </span>
                <button
                  className="secundario"
                  onClick={() => quitarDelPlan(item.id)}
                  aria-label={`Quitar ${item.titulo}`}
                >
                  Quitar
                </button>
              </li>
            ))}
          </ul>

          <button className="secundario" onClick={vaciarPlan}>
            Vaciar plan
          </button>
        </>
      )}
    </section>
  );
}
