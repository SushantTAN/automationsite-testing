describe('API - Products List', () => {
  it('should return products list', () => {
    cy.request('GET', '/api/productsList')
      .its('status')
      .should('eq', 200)
  })
})
