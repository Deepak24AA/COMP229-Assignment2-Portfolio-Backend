describe("Portfolio Website", () => {

  beforeEach(() => {
    cy.visit("http://localhost:5173");
  });

  it("loads the portfolio home page", () => {
    cy.contains("My Portfolio").should("be.visible");
  });

  it("displays my name", () => {
    cy.contains("Deepak Sharma").should("be.visible");
  });

  it("opens the About page", () => {
    cy.contains("About").click();
    cy.contains("About Me").should("be.visible");
  });

});