const base = require('@playwright/test');
const { chromium } = base;

// Every test gets its page from a browser on the TestMu AI cloud.
// The tests themselves never mention the cloud.
exports.test = base.test.extend({
  page: async ({}, use, testInfo) => {
    const user = process.env.LT_USERNAME;
    const accessKey = process.env.LT_ACCESS_KEY;
    if (!user || !accessKey) {
      throw new Error('Set LT_USERNAME and LT_ACCESS_KEY first');
    }

    // 1. Capabilities: the browser, the operating system and the run settings
    const capabilities = {
      browserName: 'Chrome',
      browserVersion: 'latest',
      'LT:Options': {
        platform: 'Windows 11',
        build: process.env.BUILD_NAME || 'playwright-walkthrough',
        name: testInfo.title,
        user,
        accessKey,
        network: true,
        video: true,
        console: true,
      },
    };

    // 2. Connect to the TestMu AI cloud
    const browser = await chromium.connect({
      wsEndpoint: `wss://cdp.lambdatest.com/playwright?capabilities=${encodeURIComponent(
        JSON.stringify(capabilities)
      )}`,
    });
    const page = await browser.newPage();

    // 3. Run the test
    await use(page);

    // 4. Show passed or failed on the TestMu AI dashboard, then close the session
    const passed = testInfo.status === testInfo.expectedStatus;
    const remark = passed ? 'Test passed' : (testInfo.error?.message || 'Test failed').split('\n')[0].slice(0, 200);
    await page.evaluate(
      () => {},
      `lambdatest_action: ${JSON.stringify({
        action: 'setTestStatus',
        arguments: { status: passed ? 'passed' : 'failed', remark },
      })}`
    );
    await page.close();
    await browser.close();
  },
});

exports.expect = base.expect;
