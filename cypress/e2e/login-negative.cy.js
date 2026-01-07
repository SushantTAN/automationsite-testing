describe('Login - Negative Scenario', () => {
  it('should show error for invalid login', () => {
    cy.visit('/login')

    cy.get('input[data-qa="login-email"]')
      .type('fakeuser@email.com')

    cy.get('input[data-qa="login-password"]')
      .type('wrongpassword')

    cy.get('button[data-qa="login-button"]').click()

    cy.contains('Your email or password is incorrect!')
      .should('be.visible')
  })
})
