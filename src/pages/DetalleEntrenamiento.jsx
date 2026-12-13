import { useQuery } from "@apollo/client/react";
import { Link, useParams, useSearchParams } from "react-router";
import { OBTENER_ENTRENAMIENTO } from "../graphql/operaciones";

export default function DetalleEntrenamiento({ plan, agregarAlPlan }) {
  const { id } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const simularError = searchParams.get("error") === "graphql";

  const { data, loading, error, refetch } = useQuery(OBTENER_ENTRENAMIENTO, {
    variables: { id, simularError },
  });

  const entrenamiento = data?.entrenamiento;
  const enPlan = plan.some((item) => String(item.id) === String(id));

  return (
    <section>
      <h1>Detalle del entrenamiento</h1>

      <p>Los ejercicios y calorías se consultan mediante GraphQL simulado con MSW.</p>

      <div className="acciones">
        <Link to="/entrenamientos">Volver a entrenamientos</Link>
        {simularError ? (
          <button onClick={() => setSearchParams({})}>Desactivar error simulado</button>
        ) : (
          <button onClick={() => setSearchParams({ error: "graphql" })}>
            Simular error GraphQL
          </button>
        )}
      </div>

      {loading && <p role="status">Cargando detalle del entrenamiento...</p>}

      {error && (
        <div className="error" role="alert">
          <p>{error.message}</p>
          {!simularError && <button onClick={() => refetch()}>Reintentar</button>}
        </div>
      )}

      {!loading && !error && !entrenamiento && (
        <div className="error" role="alert">
          <p>
            No se encontró un entrenamiento con el identificador {id}. Verifica el
            enlace o vuelve al listado.
          </p>
        </div>
      )}

      {!loading && !error && entrenamiento && (
        <article className="tarjeta detalle">
          <span className={`etiqueta etiqueta-${entrenamiento.categoria.toLowerCase()}`}>
            {entrenamiento.categoria}
          </span>
          <h2>{entrenamiento.titulo}</h2>
          <p>{entrenamiento.descripcion}</p>

          <dl>
            <dt>Duración</dt>
            <dd>{entrenamiento.duracion} min</dd>
            <dt>Nivel</dt>
            <dd>{entrenamiento.nivel}</dd>
            <dt>Calorías quemadas</dt>
            <dd>{entrenamiento.caloriasQuemadas} kcal</dd>
          </dl>

          <h3>Ejercicios</h3>
          <table>
            <thead>
              <tr>
                <th scope="col">Ejercicio</th>
                <th scope="col">Series</th>
                <th scope="col">Repeticiones</th>
              </tr>
            </thead>
            <tbody>
              {entrenamiento.ejercicios.map((ejercicio) => (
                <tr key={ejercicio.nombre}>
                  <td>{ejercicio.nombre}</td>
                  <td>{ejercicio.series}</td>
                  <td>{ejercicio.repeticiones}</td>
                </tr>
              ))}
            </tbody>
          </table>

          {enPlan ? (
            <p className="exito" role="status">
              Este entrenamiento ya está en tu plan.{" "}
              <Link to="/mi-plan">Ir a mi plan</Link>
            </p>
          ) : (
            <button onClick={() => agregarAlPlan(entrenamiento)}>
              Agregar a mi plan
            </button>
          )}
        </article>
      )}
    </section>
  );
}
