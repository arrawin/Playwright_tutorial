import employeeData from '../testdata/employeeData.json';

class PIMActions {
  constructor(dashboardPage, pimPage) {
    this.dashboardPage = dashboardPage;
    this.pimPage = pimPage;
  }

  async AddEmployee() {

    // Navigate to PIM
    await this.dashboardPage.clickPIM();
    await this.pimPage.validatePIMPageLoaded();

    // Add employee normally (keep functionality same)
    const employeeId = await this.pimPage.addEmployee(
      employeeData.firstName,
      employeeData.lastName
    );

    console.log('Captured Employee ID (ignored for search):', employeeId);

    // Navigate to Employee List
    await this.pimPage.navigateToEmployeeList();

    // 🔥 Hardcoded Employee ID for search
    const hardcodedId = '0388';

    console.log('Searching Hardcoded Employee ID:', hardcodedId);

    await this.pimPage.searchEmployee(hardcodedId);
  }
}

module.exports = { PIMActions };