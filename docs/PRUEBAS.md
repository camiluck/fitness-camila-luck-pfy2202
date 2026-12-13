# Documentación de pruebas

## 1. Linting (ESLint)

Configuración en `eslint.config.js` (formato *flat config*):

- `@eslint/js` recomendado, `react-hooks` y `react-refresh`.
- Reglas propias del proyecto:

| Regla | Nivel | Motivo |
|---|---|---|
| `no-unused-vars` | error | Evita variables e imports sin uso |
| `no-console` | warn (permite `console.error`) | Evita `console.log` olvidados |
| `eqeqeq` | error | Obliga a usar `===` |
| `prefer-const` / `no-var` | error | Declaraciones modernas y seguras |
| `curly` | error | Bloques claros en condicionales |

- Globals de Jest para `src/__tests__` y de Cypress/Mocha para `cypress/`.
- Se ignoran `dist`, `coverage` y el service worker generado por MSW.

Para auto-corregir al guardar en VS Code, en `settings.json`:

```json
"editor.codeActionsOnSave": { "source.fixAll.eslint": "always" }
```

## 2. Pruebas unitarias (Jest + React Testing Library + MSW)

- `jest.config.cjs`: entorno `jest-fixed-jsdom`, transformación con Babel, umbral de cobertura **70%** en statements, functions y lines.
- `src/pruebas/entorno.js` (*setupFiles*): define las variables de `import.meta.env` antes de cargar los módulos.
- `src/pruebas/setupTests.js`: `jest-dom`, servidor MSW (`setupServer`) y limpieza de `localStorage` entre pruebas.
- `src/pruebas/render.jsx`: renderiza con `MemoryRouter` y un cliente Apollo nuevo por prueba (sin caché compartida).
- Los handlers de MSW (`src/mocks/handlers.js`) son **los mismos** para el navegador y para Jest; en Jest no tienen latencia.

| Archivo | Qué valida |
|---|---|
| `servicioEntrenamientos.test.js` | Servicio REST: éxito, 404, 500, error de red, cancelación |
| `graphql.test.js` | Endpoint y consulta real con el cliente Apollo |
| `planReducer.test.js` | Agregar, no duplicar, completar, quitar, vaciar, resumen y persistencia |
| `Entrenamientos.test.jsx` | Tarjetas, filtro por categoría, botones, carga, error y vacío |
| `DetalleEntrenamiento.test.jsx` | Detalle GraphQL, agregar al plan, error simulado, reintento, inexistente |
| `MiPlan.test.jsx` | Plan vacío, resumen, marcar, quitar y vaciar |
| `App.test.jsx` | Integración: flujo completo listado → detalle → plan, errores y 404 |

Resultado de `npm run test:coverage`:

```
All files  | % Stmts 100 | % Branch 100 | % Funcs 100 | % Lines 100
Tests: 39 passed, 39 total
```

## 3. Pruebas E2E (Cypress)

Configuración en `cypress.config.js` (`baseUrl` http://localhost:5173, timeout de 10 s para tolerar la latencia simulada de MSW). Cypress usa la app real con el service worker de MSW.

| # | Prueba | Flujo del usuario |
|---|---|---|
| 1 | Navegación y listado | Inicio → "Explorar entrenamientos" → 6 tarjetas REST |
| 2 | Filtro y detalle | Filtra "Fuerza" → abre detalle → ejercicios y calorías (GraphQL) |
| 3 | Registro y seguimiento | Agrega 2 entrenamientos → marca uno → progreso 50% → recarga → quita y vacía |
| 4 | Manejo de errores | Error 404 y 500 REST con reintento + error GraphQL y recuperación |
| 5 | Rutas inexistentes | Entrenamiento 999 y página 404 → vuelve al inicio |

Ejecución: `npm run e2e` (o `npm run dev` + `npm run cy:open`).
