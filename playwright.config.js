const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',
  testMatch: '**/*.spec.js',
  // One test at a time, so each test is one session in the TestMu AI dashboard
  fullyParallel: false,
  workers: 1,
  timeout: 60 * 1000,
  reporter: [['list'], ['html', { open: 'never' }]],
});
