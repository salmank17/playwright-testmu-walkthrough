# Playwright tests on TestMu AI

A small Playwright project that runs on the TestMu AI cloud. It tests the public
[TestMu AI eCommerce Playground](https://ecommerce-playground.lambdatest.io/): home page, search, product page, cart and login.

## Project layout

| File | What it does |
|---|---|
| `tests/*.spec.js` | The tests. They use Playwright and know nothing about the cloud |
| `tests/fixtures.js` | Connects each test to the TestMu AI cloud: capabilities, the connection, and the pass or fail status |
| `playwright.config.js` | Playwright settings |

## Run the tests

1. Install the dependencies:
   ```bash
   npm install
   ```
2. Set your username and access key (Dashboard, then Username & Access Key in the left sidebar):
   ```bash
   export LT_USERNAME="your-username"        # PowerShell: $env:LT_USERNAME = "..."
   export LT_ACCESS_KEY="your-access-key"    # PowerShell: $env:LT_ACCESS_KEY = "..."
   ```
3. Run:
   ```bash
   npm test
   ```
   One test: `npx playwright test tests/cart.spec.js`

Then open the TestMu AI Automation Dashboard and find the build `playwright-walkthrough`.
Each test is a session, with its video, commands, and console and network logs.

## Change the browser or operating system

Edit the capabilities in `tests/fixtures.js`:

- `browserName`: `Chrome`, `MicrosoftEdge`, `pw-chromium`, `pw-firefox` or `pw-webkit`
- `LT:Options` → `platform`: for example `Windows 11`

Set a different build name with the `BUILD_NAME` environment variable.

## Add a test

Add a `*.spec.js` file in `tests/`, import `test` and `expect` from `./fixtures`, and write the test as usual.
