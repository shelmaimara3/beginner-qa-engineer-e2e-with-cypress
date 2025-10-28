describe("Dashboard Page Test Cases", () => {
  // Jalankan sebelum setiap test
  beforeEach(() => {
    // Hapus semua listener alert agar tidak bentrok antar-test
    cy.removeAllListeners("window:alert");

    // Buka halaman login dan login
    cy.visit("http://localhost:3000");
    cy.get("input[name='email']").type("user@react.test");
    cy.get("input[name='password']").type("password");
    cy.get("button").click();

    // Pastikan sudah masuk ke dashboard
    cy.url().should("include", "/dashboard");
  });

  // =============================
  // 1️⃣ Test Login (cek alert welcome)
  // =============================
  it("Do Login With Correct Values", () => {
    cy.visit("http://localhost:3000");
    cy.get("input[name='email']").type("user@react.test");
    cy.get("input[name='password']").type("password");
    cy.get("button").click();

    // Tangkap dan verifikasi alert
    cy.on("window:alert", (text) => {
      expect(text.toLowerCase()).to.include("welcome");
    });

    cy.url().should("include", "/dashboard");
  });

  // =============================
  // 2️⃣ Test dashboard kosong
  // =============================
  it("Found No Post for the First Time", () => {
    cy.contains(/Found\s*0\s*photos/i, { timeout: 10000 }).should("be.visible");
  });

  // =============================
  // 3️⃣ Test input dan tombol publish
  // =============================
  it("Contains image URL input, description input, and Publish button", () => {
    cy.get("input[name='image']").should("be.visible").and("have.attr", "type", "url").and("have.attr", "required", "required").and("have.attr", "placeholder", "Image URL");

    cy.get("input[name='desc']").should("be.visible").and("have.attr", "type", "text").and("have.attr", "required", "required").and("have.attr", "placeholder", "What's on your mind?");

    cy.contains("button", "Publish!").should("be.visible").and("have.css", "background-color", "rgb(79, 70, 229)").and("have.css", "color", "rgb(255, 255, 255)");
  });

  // =============================
  // 4️⃣ Test upload beberapa foto
  // =============================
  it("Uploads some photos", () => {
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
      cy.get("input[name='image']").clear().type(imageValue);
      cy.get("input[name='desc']").clear().type(descriptionValue);
      cy.contains("button", "Publish!").click();

      // Pastikan alert publish muncul dan benar
      cy.on("window:alert", (text) => {
        expect(text.toLowerCase()).to.include("published");
      });

      // Cek gambar & deskripsi muncul di DOM
      cy.get("img").should("have.attr", "src", imageValue);
      cy.contains(descriptionValue).should("be.visible");
    });

    // Cek jumlah total foto
    cy.contains(`Found ${photos.length} photos`).should("be.visible");
  });

  // =============================
  // 5️⃣ Opsional: Menangani error global agar tidak ganggu test lain
  // =============================
  Cypress.on("uncaught:exception", (err, runnable) => {
    // Jangan hentikan test kalau error tak terduga muncul di app
    return false;
  });
});
