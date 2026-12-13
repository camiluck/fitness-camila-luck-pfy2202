import { Link, useSearchParams } from "react-router";

export default function Entrenamientos({
  entrenamientos,
  cargando,
  error,
  cargarEntrenamientos,
}) {
  const [searchParams, setSearchParams] = useSearchParams();
  const categoria = searchParams.get("categoria") ?? "";

  const categorias = [...new Set(entrenamientos.map((e) => e.categoria))];
  const visibles = categoria
    ? entrenamientos.filter((e) => e.categoria === categoria)
    : entrenamientos;

  const cambiarCategoria = (evento) => {
    const valor = evento.target.value;
    setSearchParams(valor ? { categoria: valor } : {});
  };

  return (
    <section>
      <h1>Entrenamientos disponibles</h1>

      <p>El listado se obtiene desde una API REST simulada con MSW.</p>

      <div className="acciones">
        <button onClick={() => cargarEntrenamientos()} disabled={cargando}>
          Actualizar entrenamientos
        </button>
        <button onClick={() => cargarEntrenamientos("404")} disabled={cargando}>
          Simular error 404
        </button>
        <button onClick={() => cargarEntrenamientos("500")} disabled={cargando}>
          Simular error 500
        </button>
      </div>

      {cargando && <p role="status">Cargando entrenamientos...</p>}

      {error && (
        <div className="error" role="alert">
          <p>{error}</p>
          <button onClick={() => cargarEntrenamientos()} disabled={cargando}>
            Reintentar
          </button>
        </div>
      )}

      {!cargando && !error && entrenamientos.length === 0 && (
        <p>No hay entrenamientos disponibles por el momento.</p>
      )}

      {!cargando && entrenamientos.length > 0 && (
        <>
          <label className="filtro">
            Filtrar por categoría{" "}
            <select value={categoria} onChange={cambiarCategoria}>
              <option value="">Todas</option>
              {categorias.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </label>

          <div className="grilla">
            {visibles.map((entrenamiento) => (
              <article
                className="tarjeta"
                key={entrenamiento.id}
                data-testid="tarjeta-entrenamiento"
              >
                <span className={`etiqueta etiqueta-${entrenamiento.categoria.toLowerCase()}`}>
                  {entrenamiento.categoria}
                </span>
                <h2>{entrenamiento.titulo}</h2>
                <p>
                  {entrenamiento.duracion} min · {entrenamiento.nivel}
                </p>
                <Link to={`/entrenamientos/${entrenamiento.id}`}>Ver detalle</Link>
              </article>
            ))}
          </div>
        </>
      )}
    </section>
  );
}
