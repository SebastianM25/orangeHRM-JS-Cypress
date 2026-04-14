const { defineConfig } = require("cypress");
const dotenv = require("dotenv");

dotenv.config();

module.exports = defineConfig({
  e2e: {
    specPattern: "cypress/e2e/**/*.cy.js",
    baseUrl: process.env.BASE_URL,
    env: {
      username: process.env.ORANGE_USERNAME,
      password: process.env.ORANGE_PASSWORD
    }
  }
});
