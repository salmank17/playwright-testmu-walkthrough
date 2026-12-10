const { test, expect } = require('./fixtures');

const LOGIN = 'https://ecommerce-playground.lambdatest.io/index.php?route=account/login';

test('login page has email and password fields', async ({ page }) => {
  await page.goto(LOGIN);
  await expect(page.locator('#input-email')).toBeVisible();
  await expect(page.locator('#input-password')).toBeVisible();
});

test('an invalid login shows a warning', async ({ page }) => {
  await page.goto(LOGIN);
  await page.locator('#input-email').fill('nobody@example.com');
  await page.locator('#input-password').fill('not-a-real-password');
  await page.getByRole('button', { name: 'Login' }).click();
  await expect(page.locator('.alert-danger')).toContainText('No match');
});
