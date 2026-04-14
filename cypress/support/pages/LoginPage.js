class LoginPage {
  usernameInput = 'input[name="username"]';
  passwordInput = 'input[name="password"]';
  loginButton = 'button[type="submit"]';

  visit() {
    cy.visit("/web/index.php/auth/login");
  }

  typeUsername(username) {
    cy.get(this.usernameInput).clear().type(username);
  }

  typePassword(password) {
    cy.get(this.passwordInput).clear().type(password, { log: false });
  }

  clickLogin() {
    cy.get(this.loginButton).contains("Login").click();
  }

  login(username, password) {
    this.typeUsername(username);
    this.typePassword(password);
    this.clickLogin();
  }
}

module.exports = LoginPage;
