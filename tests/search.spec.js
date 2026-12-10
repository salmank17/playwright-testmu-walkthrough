const { test, expect } = require('./fixtures');

const SITE = 'https://ecommerce-playground.lambdatest.io/index.php';

async function searchFor(page, term) {
  await page.goto(SITE);
  await page.locator('input[name="search"]').first().fill(term);
  await page.locator('input[name="search"]').first().press('Enter');
}

test('search for iphone returns products', async ({ page }) => {
  await searchFor(page, 'iphone');
  await expect(page).toHaveTitle('Search - iphone');
  await expect(page.locator('#content .product-thumb').first()).toBeVisible();
});

test('search for an unknown product shows no results', async ({ page }) => {
  await searchFor(page, 'zzzqqqxxx');
  await expect(page.getByText('There is no product that matches the search criteria.')).toBeVisible();
});
