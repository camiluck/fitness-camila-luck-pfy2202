/**
 * Pruebas E2E de FitTrack.
 *
 * Cada prueba simula lo que haría un usuario real en el navegador. Las APIs
 * REST y GraphQL se simulan con MSW (service worker), por lo que no se
 * necesita backend. Cypress limpia localStorage entre pruebas, así que cada
 * prueba parte con el plan vacío (pruebas independientes).
 */
describe("FitTrack - seguimiento de entrenamientos", () => {
  it("1. debería navegar desde Inicio y listar los entrenamientos (REST)", () => {
    cy.visit("/");
    cy.contains("h1", "Tu seguimiento de entrenamientos").should("be.visible");
    cy.get('[data-testid="resumen-inicio"]').should("contain", "Aún no tienes");

    cy.contains("a", "Explorar entrenamientos").click();

    cy.location("pathname").should("eq", "/entrenamientos");
    cy.contains("Cargando entrenamientos...").should("not.exist");
    cy.get('[data-testid="tarjeta-entrenamiento"]').should("have.length", 6);
    cy.contains("h2", "Cardio quemagrasa").should("be.visible");
    cy.contains("30 min · Principiante").should("be.visible");
  });

  it("2. debería filtrar por categoría y ver el detalle de un entrenamiento (GraphQL)", () => {
    cy.visit("/entrenamientos");
    cy.get('[data-testid="tarjeta-entrenamiento"]').should("have.length", 6);

    cy.get("select").select("Fuerza");
    cy.location("search").should("eq", "?categoria=Fuerza");
    cy.get('[data-testid="tarjeta-entrenamiento"]').should("have.length", 2);

    cy.contains('[data-testid="tarjeta-entrenamiento"]', "Fuerza tren superior").within(() => {
      cy.contains("a", "Ver detalle").click();
    });

    cy.location("pathname").should("eq", "/entrenamientos/2");
    cy.contains("h2", "Fuerza tren superior").should("be.visible");
    cy.contains("dd", "320 kcal").should("be.visible");
    cy.get("tbody tr").should("have.length", 4);
    cy.contains("td", "Flexiones de brazos").should("be.visible");
  });

  it("3. debería registrar entrenamientos en el plan y seguir el progreso", () => {
    cy.visit("/entrenamientos/1");
    cy.contains("button", "Agregar a mi plan").click();
    cy.contains("ya está en tu plan").should("be.visible");

    cy.visit("/entrenamientos/4");
    cy.contains("button", "Agregar a mi plan").click();
    cy.contains("a", "Mi plan (2)").click();

    cy.location("pathname").should("eq", "/mi-plan");
    cy.get('[data-testid="item-plan"]').should("have.length", 2);
    cy.contains("Progreso: 0%").should("be.visible");

    cy.contains("label", "HIIT express").find("input").check();
    cy.contains("Progreso: 50%").should("be.visible");
    cy.get('[data-testid="resumen-plan"]')
      .should("contain", "1/2")
      .and("contain", "20 min")
      .and("contain", "300 kcal");

    // El plan se conserva al recargar la página.
    cy.reload();
    cy.contains("Progreso: 50%").should("be.visible");

    cy.get('button[aria-label="Quitar Cardio quemagrasa"]').click();
    cy.get('[data-testid="item-plan"]').should("have.length", 1);
    cy.contains("button", "Vaciar plan").click();
    cy.contains("Tu plan está vacío").should("be.visible");
  });

  it("4. debería manejar errores REST y GraphQL y recuperarse", () => {
    cy.visit("/entrenamientos");
    cy.get('[data-testid="tarjeta-entrenamiento"]').should("have.length", 6);

    cy.contains("button", "Simular error 404").click();
    cy.contains('[role="alert"]', "Recurso no encontrado").should("be.visible");
    cy.contains("button", "Reintentar").click();
    cy.get('[role="alert"]').should("not.exist");

    cy.contains("button", "Simular error 500").click();
    cy.contains('[role="alert"]', "Error interno del servidor").should("be.visible");
    cy.contains("button", "Reintentar").click();
    cy.get('[data-testid="tarjeta-entrenamiento"]').should("have.length", 6);

    cy.visit("/entrenamientos/1");
    cy.contains("h2", "Cardio quemagrasa").should("be.visible");
    cy.contains("button", "Simular error GraphQL").click();
    cy.contains('[role="alert"]', "No fue posible obtener el detalle").should("be.visible");
    cy.contains("button", "Desactivar error simulado").click();
    cy.contains("h2", "Cardio quemagrasa").should("be.visible");
  });

  it("5. debería mostrar mensajes para un entrenamiento o ruta inexistentes", () => {
    cy.visit("/entrenamientos/999");
    cy.contains('[role="alert"]', "identificador 999").should("be.visible");

    cy.visit("/ruta-inexistente");
    cy.contains("h1", "Página no encontrada").should("be.visible");
    cy.contains("a", "Volver al inicio").click();
    cy.location("pathname").should("eq", "/");
  });
});
