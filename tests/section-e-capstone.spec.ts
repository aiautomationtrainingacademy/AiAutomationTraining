import { test, expect } from '@playwright/test';

/**
 * SECTION E — Capstone: End-to-End Order Flow (S3.5)
 * Follows Automation Exercise's own documented flow ("Place Order:
 * Register while Checkout" on automationexercise.com/test_cases):
 * search -> cart -> checkout -> register -> verify address ->
 * place order -> pay -> download invoice.
 *
 * Uses a fresh, timestamped email every run so the test is safe to
 * re-run repeatedly (the site rejects a second signup on one email).
 *
 * Run:   npx playwright test section-e-capstone
 */

test('places an order and downloads the invoice', async ({ page }) => {
  const uniqueEmail = `qa.trainer.${Date.now()}@example.com`;
  const firstName = 'Priya';
  const lastName = 'Sharma';

  // ---- 1. Find a product dynamically and add it to the cart ----
  await page.goto('https://automationexercise.com/products');
  await page.locator('#search_product').fill('Dress');
  await page.locator('#submit_search').click();

  const cards = page.locator('.product-image-wrapper');
  const count = await cards.count();
  let added = false;
  for (let i = 0; i < count; i++) {
    const productCard = cards.nth(i);
    const name = await productCard.locator('.productinfo p').textContent();
    if (name?.includes('Dress')) {
      await productCard.locator('a.add-to-cart').first().click();
      added = true;
      break;
    }
  }
  expect(added).toBeTruthy();
  await page.getByText('Continue Shopping').click();

  // ---- 2. Assert the cart before moving on ----
  await page.getByRole('link', { name: 'Cart' }).click();
  await expect(page.locator('.cart_description')).toHaveCount(1);

  // ---- 3. Proceed to checkout, then register (guest checkout prompt) ----
  await page.getByText('Proceed To Checkout').click();
  await page.getByRole('link', { name: 'Register / Login' }).click();

  await page.getByPlaceholder('Name').fill(firstName);
  await page.locator('input[data-qa="signup-email"]').fill(uniqueEmail);
  await page.locator('button[data-qa="signup-button"]').click();
  await expect(page.getByText('Enter Account Information')).toBeVisible();

  // ---- 4. Fill the full account form ----
  await page.locator('#id_gender1').check();               // Title: Mr.
  await page.locator('#password').fill('Sup3rSecret!');
  await page.locator('#days').selectOption('10');
  await page.locator('#months').selectOption('5');
  await page.locator('#years').selectOption('1995');
  await page.locator('#newsletter').check();
  await page.locator('#optin').check();
  await page.locator('#first_name').fill(firstName);
  await page.locator('#last_name').fill(lastName);
  await page.locator('#address1').fill('221B Baker Street');
  await page.locator('#country').selectOption('United States');
  await page.locator('#state').fill('California');
  await page.locator('#city').fill('San Francisco');
  await page.locator('#zipcode').fill('94016');
  await page.locator('#mobile_number').fill('9999999999');
  await page.getByText('Create Account').click();

  await expect(page.getByText('ACCOUNT CREATED!')).toBeVisible();
  await page.getByText('Continue').click();
  await expect(page.getByText(`Logged in as ${firstName}`)).toBeVisible();

  // ---- 5. Back to cart, checkout again now that we're logged in ----
  await page.getByRole('link', { name: 'Cart' }).click();
  await page.getByText('Proceed To Checkout').click();

  // Delivery & billing addresses are pre-filled from registration —
  // verify before paying a cent.
  // NOTE: verify these two ids against the live DOM before class;
  // this is the one pair in this file not independently re-confirmed
  // this session.
  await expect(page.locator('#address_delivery')).toContainText(firstName);
  await expect(page.locator('#address_invoice')).toContainText(firstName);

  // ---- 6. Place the order and pay ----
  await page.locator('textarea[name="message"]').fill('Please deliver in the evening.');
  await page.getByText('Place Order').click();

  await page.locator('input[data-qa="name-on-card"]').fill(`${firstName} ${lastName}`);
  await page.locator('input[data-qa="card-number"]').fill('4111111111111111');
  await page.locator('input[data-qa="cvc"]').fill('123');
  await page.locator('input[data-qa="expiry-month"]').fill('12');
  await page.locator('input[data-qa="expiry-year"]').fill('2028');
  await page.locator('button[data-qa="pay-button"]').click();

  await expect(
    page.getByRole('heading', { name: 'Order Placed!' })
  ).toBeVisible();
  await expect(
    page.getByText(/Congratulations! Your order has been confirmed!/i)
  ).toBeVisible();

  // ---- 7. Download the invoice and verify it ----
  const [download] = await Promise.all([
    page.waitForEvent('download'),
    page.getByText('Download Invoice').click(),
  ]);
  console.log('Invoice file:', download.suggestedFilename());
  expect(download.suggestedFilename()).toContain('invoice');

  // ---- 8. Clean up the account so the site stays tidy ----
  await page.getByText('Continue').click();
  await page.getByText('Delete Account').click();
  await expect(page.getByText('ACCOUNT DELETED!')).toBeVisible();
});
