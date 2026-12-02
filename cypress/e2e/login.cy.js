const loginPage = require('../pages/LoginPage');
const inventoryPage = require('../pages/InventoryPage');

describe('Login', () => {
  beforeEach(() => {
    cy.fixture('users').as('users');
    loginPage.visit();
  });

  it('logs in with a valid user', function () {
    loginPage.login(this.users.standard.username, this.users.standard.password);
    cy.url().should('include', '/inventory.html');
    inventoryPage.elements.title().should('have.text', 'Products');
  });

  it('shows an error for a locked out user', function () {
    loginPage.login(this.users.locked.username, this.users.locked.password);
    loginPage.elements.errorMessage().should('contain', 'locked out');
  });

  it('shows an error for invalid credentials', function () {
    loginPage.login(this.users.invalid.username, this.users.invalid.password);
    loginPage.elements
      .errorMessage()
      .should('contain', 'Username and password do not match');
  });
});
