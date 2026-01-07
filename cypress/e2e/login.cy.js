describe('My First Cypress Test', () => {
  it('Visits a website', () => {
    cy.visit('https://automationexercise.com')
    cy.contains('Features Items')
  })
})
