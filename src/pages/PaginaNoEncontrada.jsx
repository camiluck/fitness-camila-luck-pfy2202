import { Link } from "react-router";

export default function PaginaNoEncontrada() {
  return (
    <section>
      <h1>Página no encontrada</h1>
      <p>La ruta que buscas no existe.</p>
      <Link to="/">Volver al inicio</Link>
    </section>
  );
}
