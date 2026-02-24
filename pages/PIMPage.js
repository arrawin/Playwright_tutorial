const { expect } = require('@playwright/test');

class PIMPage {
  constructor(page) {
    this.page = page;

    this.addBtn = page.getByRole('button', { name: 'Add' });
    this.saveBtn = page.locator('button[type="submit"]');
    this.employeeListLink = page.getByRole('link', { name: 'Employee List' });
    this.searchBtn = page.getByRole('button', { name: 'Search' });

    this.firstName = page.getByPlaceholder('First Name');
    this.lastName = page.getByPlaceholder('Last Name');
  }

  async validatePIMPageLoaded() {
    await this.page.waitForURL('**/pim/**');
  }

  async addEmployee(firstName, lastName) {
    await this.addBtn.click();

    await this.firstName.fill(firstName);
    await this.lastName.fill(lastName);

    await Promise.all([
      this.page.waitForURL('**/viewPersonalDetails/**'),
      this.saveBtn.click()
    ]);

    const employeeIdInput = this.page
      .locator('div.orangehrm-edit-employee-content input')
      .first();

    const employeeId = await employeeIdInput.inputValue();

    console.log("Captured Employee ID:", employeeId);

    return employeeId;
  }

  async navigateToEmployeeList() {
    await this.employeeListLink.click();
    //await this.page.waitForURL('**/viewEmployeeList/**');
  }

  async searchEmployee() {

    const hardcodedId = '0388';

    // 🔥 Properly scope to Employee Id label
    const searchInput = this.page.getByRole('textbox').nth(2);
    await searchInput.waitFor({ state: 'visible' });

    await searchInput.fill(hardcodedId);

    console.log("Searching Hardcoded Employee ID:", hardcodedId);

    await this.searchBtn.click();

    await this.page.waitForLoadState('networkidle');
  }
}

module.exports = { PIMPage };