import { delay, graphql, http, HttpResponse } from "msw";
import { GRAPHQL_ENDPOINT } from "../graphql/endpoint";
import { detalles, entrenamientos } from "./datos";

const apiGraphql = graphql.link(GRAPHQL_ENDPOINT);

// Simula latencia de red en el navegador. En Jest (MODE "test") no se espera,
// para que las pruebas unitarias sean rápidas.
const esperar = (ms) => delay(import.meta.env.MODE === "test" ? 0 : ms);

export const handlers = [
  // API REST: listado de entrenamientos disponibles.
  http.get("/api/entrenamientos", async ({ request }) => {
    await esperar(800);

    const error = new URL(request.url).searchParams.get("error");

    if (error === "404") {
      return HttpResponse.json(
        { mensaje: "El recurso de entrenamientos no fue encontrado" },
        { status: 404 }
      );
    }

    if (error === "500") {
      return HttpResponse.json(
        { mensaje: "Error interno del servidor" },
        { status: 500 }
      );
    }

    return HttpResponse.json(entrenamientos);
  }),

  // API GraphQL: detalle de un entrenamiento.
  apiGraphql.query("ObtenerEntrenamiento", async ({ variables }) => {
    await esperar(600);

    if (variables?.simularError) {
      return HttpResponse.json({
        errors: [
          {
            message: "No fue posible obtener el detalle del entrenamiento.",
            extensions: { code: "ERROR_SIMULADO" },
          },
        ],
      });
    }

    const resumen = entrenamientos.find(
      (item) => String(item.id) === String(variables?.id)
    );

    return HttpResponse.json({
      data: {
        entrenamiento: resumen ? { ...resumen, ...detalles[resumen.id] } : null,
      },
    });
  }),
];
