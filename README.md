# FitTrack · Seguimiento de entrenamientos

Aplicación React para registrar y seguir planes de ejercicio.
Actividad sumativa Semana 8 — Desarrollo Frontend II (PFY2202).

- **API REST mock** (`GET /api/entrenamientos`): listado con título, duración, categoría (Cardio, Fuerza, HIIT, Flexibilidad) y nivel.
- **API GraphQL mock** (`query ObtenerEntrenamiento`): detalle con ejercicios, series, repeticiones y calorías quemadas.
- Ambas APIs se simulan con **MSW**, así que no se necesita backend.

## Funcionalidades

- Listado de entrenamientos con filtro por categoría.
- Detalle individual de cada entrenamiento (ejercicios, repeticiones, calorías).
- **Mi plan**: agregar entrenamientos, marcarlos como completados y ver el progreso (minutos, calorías, porcentaje). El plan se guarda en `localStorage`.
- Estados de carga, error (404/500 REST y error GraphQL), reintento y página 404.

## Stack

React 19 · Vite · React Router · Apollo Client · MSW · Jest + React Testing Library · Cypress · ESLint

## Comandos

```bash
npm install            # Instalar dependencias
npm run dev            # Servidor de desarrollo (http://localhost:5173)
npm run lint           # ESLint
npm run lint:fix       # ESLint con corrección automática

npm test               # Pruebas unitarias (Jest + RTL + MSW)
npm run test:coverage  # Pruebas con reporte de cobertura (mínimo 70%)

npm run cy:open        # Cypress interactivo (con npm run dev corriendo)
npm run cy:run         # Cypress headless (con npm run dev corriendo)
npm run e2e            # Levanta Vite y ejecuta Cypress automáticamente
```

## Calidad del código

| Herramienta | Resultado |
|---|---|
| ESLint | 0 errores, 0 advertencias |
| Jest + RTL | 39 pruebas en 7 archivos |
| Cobertura | 100% Stmts · 100% Branch · 100% Funcs · 100% Lines (umbral exigido: 70%) |
| Cypress | 5 pruebas E2E |

Detalle de la configuración y de cada prueba en [docs/PRUEBAS.md](docs/PRUEBAS.md).

## Estructura

```
src/
  App.jsx                    Rutas, estado del listado y del plan
  servicios/entrenamientos.js  Cliente REST
  graphql/                   Cliente Apollo, endpoint y query
  plan/planReducer.js        Lógica del plan (reducer, resumen, persistencia)
  pages/                     Inicio, Entrenamientos, DetalleEntrenamiento, MiPlan, 404
  mocks/                     Datos y handlers MSW (navegador y Node)
  pruebas/                   Configuración de Jest y helper de render
  __tests__/                 Pruebas unitarias y de integración
cypress/e2e/                 Pruebas E2E
```
