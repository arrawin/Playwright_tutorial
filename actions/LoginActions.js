import loginData from '../testdata/loginData.json';
class LoginActions {
  constructor(loginPage) {
    this.loginPage = loginPage;
  }

  async openLoginAndCaptureScreenshot() {
    await this.loginPage.navigateToLogin();
    await this.loginPage.validateLoginPageLoaded();
    await this.loginPage.captureLoginScreenshot();
    await this.loginPage.login(loginData.username, loginData.password);
  }
}

module.exports = { LoginActions };