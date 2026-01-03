class HomePage {
  visit() {
    cy.visit('http://www.hsbc.co.in/');
  }

  validateLogoVisible() {
    cy.get('div.header-logo.ig-2 img[alt="HSBC India Bank"]').should('be.visible');
  }

  validateTitle() {
    cy.title().should('eq', 'HSBC India - credit cards, NRI services, Saving and Deposit');
  }

  clickLoginButton() {
    cy.get('li.header-user-wrapper a:nth-child(1)').click({ force: true });
  }
}

export default new HomePage();
