describe('Add to Cart', () => {
  it('should add product to cart successfully', () => {
    cy.visit('/products')

    cy.get('.product-overlay')
      .first()
      .invoke('show')

    cy.contains('Add to cart').first().click()

    cy.contains('Added!').should('be.visible')

    cy.contains('View Cart').click()

    cy.url().should('include', '/view_cart')
    cy.get('.cart_description').should('exist')
  })
})
