// HomePage2.js
class HomePage {
    visit() {
      cy.visit('http://www.hsbc.co.in/');
    }
  
    scrollToBottom() {
      cy.scrollTo('bottom');
    }
  
    clickFindBranchOrATMLink() {
      return cy.contains('Find your nearest HSBC branch or ATM', { timeout: 6000 }).click({ force: true });
    }
  }
  
  export default new HomePage();
  