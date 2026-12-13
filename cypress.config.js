import { defineConfig } from "cypress";

export default defineConfig({
  e2e: {
    baseUrl: "http://localhost:5173",
    specPattern: "cypress/e2e/**/*.cy.js",
    supportFile: "cypress/support/e2e.js",
    video: false,
    screenshotOnRunFailure: true,
  },
  // Los handlers MSW agregan delays de 600 a 800 ms. El timeout amplio evita
  // esperas fijas y permite que los should reintenten hasta que la UI cambie.
  defaultCommandTimeout: 10000,
  viewportWidth: 1280,
  viewportHeight: 800,
});
