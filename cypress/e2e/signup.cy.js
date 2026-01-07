describe('Signup', () => {
  const email = `test_${Date.now()}@mail.com`

  it('should register a new user', () => {
    cy.visit('/login')

    cy.get('input[data-qa="signup-name"]').type('Test User')
    cy.get('input[data-qa="signup-email"]').type(email)
    cy.get('button[data-qa="signup-button"]').click()

    cy.contains('Enter Account Information').should('be.visible')

    cy.get('#id_gender1').check()
    cy.get('#password').type('Test@1234')
    cy.get('#days').select('10')
    cy.get('#months').select('May')
    cy.get('#years').select('1995')

    cy.get('#first_name').type('Test')
    cy.get('#last_name').type('User')
    cy.get('#address1').type('Kathmandu')
    cy.get('#country').select('India')
    cy.get('#state').type('Bagmati')
    cy.get('#city').type('Kathmandu')
    cy.get('#zipcode').type('44600')
    cy.get('#mobile_number').type('9800000000')

    cy.get('button[data-qa="create-account"]').click()

    cy.contains('Account Created!').should('be.visible')
  })
})
