# cypressPOM

Pruebas E2E con [Cypress](https://www.cypress.io/) usando el patrón **Page Object Model (POM)**, contra el sitio de práctica [SauceDemo](https://www.saucedemo.com).

## Requisitos

- Node.js 20 o superior
- Google Chrome

## Instalación

```bash
npm install
```

## Ejecutar las pruebas

| Comando | Qué hace |
|---|---|
| `npm run cy:open` | Abre el runner interactivo de Cypress en Chrome |
| `npm run cy:run` / `npm test` | Corre todas las pruebas en modo headless |

Para correr un solo spec:

```bash
npx cypress run --browser chrome --spec cypress/e2e/login.cy.js
```

## Integración continua

El workflow [`.github/workflows/cypress.yml`](.github/workflows/cypress.yml) corre todas las pruebas en Chrome con GitHub Actions:

- en cada push a `main`
- en cada pull request hacia `main`
- a mano, desde la pestaña **Actions** (*Run workflow*)

Si una prueba falla, los screenshots quedan como artefacto `cypress-screenshots` en la ejecución durante 7 días.

## Estructura

```
cypress/
  e2e/          Tests (specs). Solo llaman métodos de los page objects.
  pages/        Page objects: selectores y acciones de cada página.
  fixtures/     Datos de prueba (usuarios).
  support/      Comandos personalizados (cy.loginAs) y setup global.
cypress.config.js   baseUrl, viewport, timeouts y reintentos.
```

### Page Object Model

Cada página tiene su clase en `cypress/pages/`, con:

- `elements`: funciones que devuelven los selectores (se usan los atributos `data-test`).
- Métodos de acción (`login()`, `addToCart()`, `openCart()` y otros).

Los tests no usan selectores directamente: llaman a esos métodos y validan con `elements`. Si cambia la UI, solo se actualiza el page object.

### Comando `cy.loginAs`

`cy.loginAs('standard')` inicia sesión con un usuario de `fixtures/users.json` y guarda la sesión con `cy.session`, para no repetir el login por UI en cada test.

## Agregar una página nueva

1. Crear `cypress/pages/MiPagina.js` con sus `elements` y acciones, y exportar una instancia.
2. Importarla en el spec: `const miPagina = require('../pages/MiPagina');`.
