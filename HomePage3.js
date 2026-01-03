// HomePage3.js
class HomePage {
    visit() {
      cy.visit('http://www.hsbc.co.in/');
    }
  
    hoverOverBankingMenu() {
      return cy.contains('[class="header-main-navigation-item"]', 'Banking').click();
    }
  
    clickCreditCardsLink() {
      return cy.contains('Credit Cards').click({ force: true });
    }
  }
  
  export default new HomePage();
  