/**
 * Pruebas de la configuración GraphQL y del cliente Apollo.
 */
import { apolloClient } from "../graphql/client";
import { GRAPHQL_ENDPOINT } from "../graphql/endpoint";
import { OBTENER_ENTRENAMIENTO } from "../graphql/operaciones";

describe("configuración GraphQL", () => {
  it("debería apuntar al endpoint /graphql", () => {
    expect(GRAPHQL_ENDPOINT).toBe("/graphql");
  });

  it("debería obtener el detalle usando el cliente Apollo de la aplicación", async () => {
    const { data } = await apolloClient.query({
      query: OBTENER_ENTRENAMIENTO,
      variables: { id: "5" },
    });

    expect(data.entrenamiento).toEqual(
      expect.objectContaining({ titulo: "Yoga y movilidad", caloriasQuemadas: 150 })
    );
    expect(data.entrenamiento.ejercicios).toHaveLength(3);
  });
});
