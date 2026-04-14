const PageFactory = require("../support/factories/PageFactory");

describe("OrangeHRM login", () => {
  it("logs in and verifies dashboard page", () => {
    const loginPage = PageFactory.loginPage();
    const dashboardPage = PageFactory.dashboardPage();

    loginPage.visit();
    loginPage.login(Cypress.env("username"), Cypress.env("password"));

    dashboardPage.assertUrl();
    dashboardPage.assertDashboardVisible();
  });
});
