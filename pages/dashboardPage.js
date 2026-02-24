class DashboardPage {
  constructor(page) {
    this.page = page;
    this.pimMenu = page.getByRole('link', { name: 'PIM' });
  }

  async clickPIM() {
    await this.pimMenu.click();
  }
}

module.exports = { DashboardPage };