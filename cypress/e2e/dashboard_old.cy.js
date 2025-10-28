describe("Dashboard Page Test Cases", () => {
  // Login otomatis sebelum setiap test
  beforeEach(() => {
    cy.visit("http://localhost:3000");
    const email = cy.get("input[name='email']");
    email.type("user@react.test");

    const password = cy.get("input[name='password']");
    password.type("password");

    const button = cy.get("button");
    button.click();

    cy.on("window:alert", (t) => {
      expect(t).to.contains("welcome");
    });

    cy.url().should("eq", "http://localhost:3000/dashboard");
  });

  it("Found no post for the first time", () => {
    cy.contains("Found 0 photos").should("be.visible");
  });

  it("Contains Image url and description input, and Publish button", () => {
    // check image
    const image = cy.get("input[name='image']").should("be.visible").should("have.attr", "type", "url").should("have.attr", "required", "required").should("have.attr", "placeholder", "Image URL");

    // check description
    const description = cy.get("input[name='desc']").should("be.visible").should("have.attr", "type", "text").should("have.attr", "required", "required").should("have.attr", "placeholder", "What's on your mind?");

    // check publish button
    const button = cy.get("button").should("be.visible").contains("Publish!").should("have.css", "background-color", "rgb(79, 70, 229)").should("have.css", "color", "rgb(255, 255, 255)");
  });

  it("Upload Some Photos", () => {
    const photos = [
      {
        imageValue: "https://plus.unsplash.com/premium_photo-1757686080642-256282996806?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwxN3x8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=60&w=600",
        descriptionValue: "Image 1: Lorem Ipsum",
      },
      {
        imageValue: "https://images.unsplash.com/photo-1761604716337-6ed79e4c34f1?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwzMnx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=60&w=600",
        descriptionValue: "Image 2: Lorem Ipsum",
      },
    ];

    photos.forEach(({ imageValue, descriptionValue }) => {
      const image = cy.get("input[name='image']");
      image.type(imageValue);

      const description = cy.get("input[name='desc']");
      description.type(descriptionValue);

      const button = cy.get("button");
      button.click();

      // check uploaded image is exist
      cy.get("img").should("have.attr", "src", imageValue);
      cy.contains(descriptionValue);
    });

    cy.contains(`Found ${photos.length} photos`);
  });
});
