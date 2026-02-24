import employeeData from '../testdata/employeeData.json';
class PIMActions {
    constructor(dashboardPage , pimPage) {
        this.dashboardPage = dashboardPage;
        this.pimPage = pimPage;
    }
    
   

    async AddEmployee() {
        await this.dashboardPage.clickPIM();
        await this.pimPage.validatePIMPageLoaded();
        //await this.pimPage.validateAddPageLoaded();
        const employeeId = await this.pimPage.addEmployee(employeeData.firstName, employeeData.lastName);
        await this.pimPage.searchEmployee(employeeId);
        await this.pimPage.validateEmployeeAdded();
        //await this.pimPage.searchEmployee(this.pimPage.employeeID);

    }
}

module.exports = { PIMActions };