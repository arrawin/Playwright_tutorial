const { test } = require('@playwright/test');
const { LoginPage } = require('../pages/loginPage');
const { LoginActions } = require('../actions/loginActions');

test('Task 1 - Capture Login Screenshot', async ({ page }) => {

  const loginPage = new LoginPage(page);
  const loginActions = new LoginActions(loginPage);

  await loginActions.openLoginAndCaptureScreenshot();

});