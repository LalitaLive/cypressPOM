class InventoryPage {
  elements = {
    title: () => cy.get('[data-test="title"]'),
    items: () => cy.get('[data-test="inventory-item"]'),
    cartBadge: () => cy.get('[data-test="shopping-cart-badge"]'),
    cartLink: () => cy.get('[data-test="shopping-cart-link"]'),
  };

  // SauceDemo is a SPA: the server answers 404 for /inventory.html but the app still renders it.
  visit() {
    cy.visit('/inventory.html', { failOnStatusCode: false });
  }

  addToCart(productSlug) {
    cy.get(`[data-test="add-to-cart-${productSlug}"]`).click();
  }

  removeFromCart(productSlug) {
    cy.get(`[data-test="remove-${productSlug}"]`).click();
  }

  openCart() {
    this.elements.cartLink().click();
  }
}

module.exports = new InventoryPage();
