describe('Product Search', () => {
  it('should search for a product', () => {
    cy.visit('/products')

    cy.get('#search_product').type('Top')
    cy.get('#submit_search').click()

    cy.contains('Searched Products').should('be.visible')
    cy.get('.productinfo').should('have.length.greaterThan', 0)
  })
})
