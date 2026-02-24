const { defineConfig, devices } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',
  
  timeout: 100000, // 60 seconds for every test


  reporter: [
    ['html', { open: 'never' }]
  ],

  use: {
    headless: false,
    trace: 'on',
    video: 'on',
    screenshot: 'on',
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});