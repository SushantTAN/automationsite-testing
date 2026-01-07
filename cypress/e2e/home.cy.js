describe('Home Page', () => {
  it('should load home page successfully', () => {
    cy.visit('/')

    cy.url().should('eq', 'https://automationexercise.com/')
    cy.contains('Full-Fledged practice website for Automation Engineers')
      .should('be.visible')
  })
})
