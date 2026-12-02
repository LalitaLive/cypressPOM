const inventoryPage = require('../pages/InventoryPage');
const cartPage = require('../pages/CartPage');

describe('Cart', () => {
  beforeEach(() => {
    cy.loginAs('standard');
    inventoryPage.visit();
  });

  it('adds a product to the cart', () => {
    inventoryPage.addToCart('sauce-labs-backpack');
    inventoryPage.elements.cartBadge().should('have.text', '1');

    inventoryPage.openCart();
    cartPage.elements.items().should('have.length', 1);
    cartPage.elements.itemNames().first().should('have.text', 'Sauce Labs Backpack');
  });

  it('removes a product from the cart', () => {
    inventoryPage.addToCart('sauce-labs-bike-light');
    inventoryPage.removeFromCart('sauce-labs-bike-light');
    inventoryPage.elements.cartBadge().should('not.exist');
  });
});
