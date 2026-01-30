const report = require('multiple-cucumber-html-reporter');

report.generate({
  jsonDir: 'reports',
  reportPath: 'reports/html',
  reportName: 'Playwright + Cucumber Automation Report',
  pageTitle: 'Automation Test Report',
  displayDuration: true,
  metadata: {
    browser: {
      name: 'chromium',
      version: 'Playwright'
    },
    device: 'Local machine',
    platform: {
      name: 'Windows'
    }
  }
});
