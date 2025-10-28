describe("Login Page Test Cases", () => {
  beforeEach(() => {
    // Visit the login page before each test case
    cy.visit("http://localhost:3000");
  });

  it("Should have correct title and greeting", () => {
    cy.title().should("eq", "React Gallery");
    cy.contains("Hello Again").should("exist");
  });

  it("Should have email and password inputs, and a login button", () => {
    // Check email input
    cy.get("input[name='email']").should("be.visible").should("have.attr", "type", "email").should("have.attr", "placeholder", "Email Address");

    // Check password input
    cy.get("input[name='password']").should("be.visible").should("have.attr", "type", "password").should("have.attr", "placeholder", "Password");

    // Check login button
    cy.get("button[type='submit']").should("be.visible").should("contain", "Login").should("have.css", "background-color", "rgb(79, 70, 229)").should("have.css", "color", "rgb(255, 255, 255)");
  });

  it("Do Login with null value", () => {
    const button = cy.get("button");
    button.click();
    cy.on("window:alert", (text) => {
      expect(text).to.contains("login failed");
    });
  });

  it("Do Login with Wrong Values", () => {
    const email = cy.get("input[name='email']");
    email.type("wrong@react.test");

    const password = cy.get("input[name='password']");
    password.type("password");

    const button = cy.get("button");
    button.click();

    cy.on("window:alert", (text) => {
      expect(text).to.contains("login failed");
    });
  });

  it("Do Login with Correct Values", () => {
    const email = cy.get("input[name='email']");
    email.type("user@react.test");

    const password = cy.get("input[name='password']");
    password.type("password");

    const button = cy.get("button");
    button.click();

    cy.on("window:alert", (text) => {
      expect(text).to.contains("welcome");
    });

    cy.url().should("eq", "http://localhost:3000/dashboard");
  });
});
