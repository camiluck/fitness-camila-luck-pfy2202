import { Link } from "react-router";
import { calcularResumen } from "../plan/planReducer";

export default function Inicio({ plan }) {
  const resumen = calcularResumen(plan);

  return (
    <section>
      <h1>Tu seguimiento de entrenamientos</h1>

      <p>
        Explora rutinas de cardio, fuerza, HIIT y flexibilidad, agrégalas a tu
        plan y registra cada sesión que completes.
      </p>

      {resumen.total > 0 ? (
        <p data-testid="resumen-inicio">
          Llevas {resumen.completados} de {resumen.total} entrenamientos
          completados ({resumen.porcentaje}%).
        </p>
      ) : (
        <p data-testid="resumen-inicio">Aún no tienes entrenamientos en tu plan.</p>
      )}

      <div className="acciones">
        <Link className="boton" to="/entrenamientos">
          Explorar entrenamientos
        </Link>
        <Link to="/mi-plan">Ver mi plan</Link>
      </div>
    </section>
  );
}
