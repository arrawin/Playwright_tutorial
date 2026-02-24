const { expect } = require('@playwright/test');

class PIMPage {
  constructor(page) {
    this.page = page;
    this.employeeInfoHeader = page.getByRole('heading', { name: 'Employee Information' });
    this.addBtn = page.getByRole('button', { name: 'Add' });
    this.AddemployeeInfoHeader = page.getByRole('heading', { name: 'Add Employee' });
    this.firstName = page.getByPlaceholder('First Name');
    this.lastName = page.getByPlaceholder('Last Name');
    this.saveBtn = page.getByRole('button', { name: 'Save' });
    this.employeeIdInput = page.locator('label:has-text("Employee Id")').locator('xpath=following::input[1]');
    this.employeeDetails = page.getByRole('link', { name: 'Employee List' });
    this.employeeSearchID = page.getByRole('textbox').nth(2);
    this.employeeSearchID = page.locator('label:has-text("Employee Id")').locator('xpath=following::input[1]');
  }

  async validatePIMPageLoaded() {
    await this.page.waitForURL('**/pim/**');
    //await expect(this.employeeInfoHeader).toBeVisible();
  }
  
  async validateAddPageLoaded() {
    //await this.addBtn.click();
    //await this.page.waitForURL('**/pim/addEmployee');
    //await expect(this.AddemployeeInfoHeader).toBeVisible();
  }

 async addEmployee(firstName, lastName) {

  await this.addBtn.click();
  //await this.page.waitForURL('**/addEmployee/**');

  await this.firstName.fill(firstName);
  await this.lastName.fill(lastName);

  await this.page.locator('.oxd-form-loader').waitFor({ state: 'hidden' });

  await this.saveBtn.click();
  await this.page.waitForURL('**/viewPersonalDetails/**');

  // 🔥 Capture displayed Employee ID (like 0482)
  const employeeId = await this.page
    .getByRole('textbox')
    .nth(4)
    .inputValue();

  console.log("Captured Displayed Employee ID:", employeeId);

  return employeeId;
}

  async validateEmployeeAdded() {
    await this.employeeDetails.click();
    //await this.page.waitForURL('**/pim/viewEmployeeList/**');
  }

  async searchEmployee(employeeId) {
    await this.employeeSearchID.fill(employeeId);
    await this.searchBtn.click();
  }

}


module.exports = { PIMPage };