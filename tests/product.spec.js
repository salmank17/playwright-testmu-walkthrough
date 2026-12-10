const { test, expect } = require('./fixtures');

const IPHONE = 'https://ecommerce-playground.lambdatest.io/index.php?route=product/product&product_id=40';

test('product page shows the name and price', async ({ page }) => {
  await page.goto(IPHONE);
  await expect(page.locator('#content h1')).toHaveText('iPhone');
  await expect(page.locator('.price-new').first()).toBeVisible();
});

test('adding a product to the cart shows a confirmation', async ({ page }) => {
  await page.goto(IPHONE);
  await page.locator('#button-cart').click();
  await expect(page.locator('.alert-success')).toContainText('You have added iPhone');
});
