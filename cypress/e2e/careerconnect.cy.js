
describe('CareerConnect E2E Tests', () => {

  it('should display the login page', () => {
    cy.visit('login');
    cy.get('body').should('be.visible');
  });

  it('should display the registration page', () => {
    cy.visit('register');
    cy.get('body').should('be.visible');
  });

  it('should load the dashboard page', () => {
    cy.visit('');
    cy.get('body').should('be.visible');
  });

  it('should load the job tracker page', () => {
    cy.visit('jobs');
    cy.get('body').should('be.visible');
  });

  it('should load the appointments page', () => {
    cy.visit('appointments');
    cy.get('body').should('be.visible');
  });

});
