const { test } = require('@playwright/test');

const { LoginPage } = require('../pages/loginPage');
const { DashboardPage } = require('../pages/dashboardPage');
const { PIMPage } = require('../pages/PIMPage');
const { LoginActions } = require('../actions/loginActions');
const { PIMActions } = require('../actions/PIMActions');

test('Task 3 - Add Employee', async ({ page }) => {

  const loginPage = new LoginPage(page);
  const dashboardPage = new DashboardPage(page);
  const pimPage = new PIMPage(page);
  const pimActions = new PIMActions(dashboardPage, pimPage);
  await loginPage.navigateToLogin();
  await loginPage.validateLoginPageLoaded();
  await loginPage.login('Admin', 'admin123');

  await dashboardPage.clickPIM();

  await pimActions.AddEmployee();
});