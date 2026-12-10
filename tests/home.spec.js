const { test, expect } = require('./fixtures');

const SITE = 'https://ecommerce-playground.lambdatest.io/index.php';

test('home page has the store title', async ({ page }) => {
  await page.goto(SITE);
  await expect(page).toHaveTitle('Your Store');
});

test('search box is visible on the home page', async ({ page }) => {
  await page.goto(SITE);
  await expect(page.locator('input[name="search"]').first()).toBeVisible();
});
