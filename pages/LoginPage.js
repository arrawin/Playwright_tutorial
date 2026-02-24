const { expect } = require('@playwright/test');

class LoginPage {
  constructor(page) {
    this.page = page;
    this.usernameInput = page.getByPlaceholder('Username');
    this.passwordInput = page.getByPlaceholder('Password');
    this.loginButton = page.getByRole('button', { name: 'Login' });
  }

  async navigateToLogin() {
    await this.page.goto('https://opensource-demo.orangehrmlive.com/', {
  waitUntil: 'domcontentloaded'
});
  }

  async validateLoginPageLoaded() {
    await expect(this.usernameInput).toBeVisible();
  }

  async captureLoginScreenshot() {
    await this.page.screenshot({ path: 'test-results/loginPageTest-Task-1---Capture-Login-Screenshot-chromium/loginPage.png' });
  }

  async login(username, password) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
    await this.page.waitForURL('**/dashboard/**');
    await this.page.getByRole('heading', { name: 'Dashboard' }).waitFor();
  }
}

module.exports = { LoginPage };