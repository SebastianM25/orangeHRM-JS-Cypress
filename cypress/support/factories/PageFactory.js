const LoginPage = require("../pages/LoginPage");
const DashboardPage = require("../pages/DashboardPage");

class PageFactory {
  static loginPage() {
    return new LoginPage();
  }

  static dashboardPage() {
    return new DashboardPage();
  }
}

module.exports = PageFactory;
