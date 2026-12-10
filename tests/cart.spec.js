const { test, expect } = require('./fixtures');

const SITE = 'https://ecommerce-playground.lambdatest.io/index.php';
const IPHONE = `${SITE}?route=product/product&product_id=40`;
const CART = `${SITE}?route=checkout/cart`;

test('an empty cart shows the empty message', async ({ page }) => {
  await page.goto(CART);
  await expect(page.getByText('Your shopping cart is empty!')).toBeVisible();
});

test('a product added to the cart appears in the cart', async ({ page }) => {
  await page.goto(IPHONE);
  await page.locator('#button-cart').click();
  await expect(page.locator('.alert-success')).toBeVisible();

  await page.goto(CART);
  await expect(page.locator('#content table').getByRole('link', { name: 'iPhone' }).last()).toBeVisible();
});
