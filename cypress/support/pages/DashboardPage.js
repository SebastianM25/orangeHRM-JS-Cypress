class DashboardPage {
  dashboardHeader = "h6.oxd-topbar-header-breadcrumb-module";

  assertUrl() {
    cy.url().should("include", "/web/index.php/dashboard/index");
  }

  assertDashboardVisible() {
    cy.get(this.dashboardHeader).should("be.visible").and("have.text", "Dashboard");
  }
}

module.exports = DashboardPage;
