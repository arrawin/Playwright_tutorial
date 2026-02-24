const { test } = require('@playwright/test');

const { LoginPage } = require('../pages/loginPage');
const { DashboardPage } = require('../pages/dashboardPage');
const { PIMPage } = require('../pages/PIMPage');

test('Task 2 - Click PIM and validate page', async ({ page }) => {

  const loginPage = new LoginPage(page);
  const dashboardPage = new DashboardPage(page);
  const pimPage = new PIMPage(page);

  await loginPage.navigateToLogin();
  await loginPage.validateLoginPageLoaded();
  await loginPage.login('Admin', 'admin123');

  await dashboardPage.clickPIM();

  await pimPage.validatePIMPageLoaded();
});np 