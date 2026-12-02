const loginPage = require('../pages/LoginPage');

// Logs in through the UI and keeps the session between tests.
Cypress.Commands.add('loginAs', (userKey = 'standard') => {
  cy.fixture('users').then((users) => {
    const { username, password } = users[userKey];
    cy.session(username, () => {
      loginPage.visit();
      loginPage.login(username, password);
      cy.url().should('include', '/inventory.html');
    });
  });
});
