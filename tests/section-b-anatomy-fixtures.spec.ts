import { test, expect } from '@playwright/test';

/**
 * SECTION B — Anatomy, Fixtures & Config (S3.2)
 * Config topics (baseURL, trace, projects) live in playwright.config.ts
 * alongside this file — a config option has no effect sitting inside a
 * spec file, so it is intentionally not duplicated here.
 *
 * Run:   npx playwright test section-b-anatomy-fixtures
 */

test.describe('Automation Exercise Login', () => {
  test('rejects a bad password', async ({ page }) => {
    // baseURL is set in playwright.config.ts, so '/login' resolves
    // to https://automationexercise.com/login
    await page.goto('/login');

    await page.locator('input[data-qa="login-email"]').fill('demo@example.com');
    await page.locator('input[data-qa="login-password"]').fill('wrong-password');
    await page.locator('button[data-qa="login-button"]').click();

    // A failed login keeps you on the login form — the button is
    // still visible because the page never navigated away.
    await expect(page.locator('button[data-qa="login-button"]')).toBeVisible();
    await expect(page.getByText('Login to your account')).toBeVisible();
  });
});

test('two shoppers get two independent carts', async ({ browser }) => {
  // browser is shared across the whole worker; each newContext() is a
  // fresh, isolated "incognito" session with its own cookies.
  const shopperA = await browser.newContext();
  const shopperB = await browser.newContext();

  const pageA = await shopperA.newPage();
  const pageB = await shopperB.newPage();

  await pageA.goto('https://automationexercise.com/products');
  await pageB.goto('https://automationexercise.com/products');

  // Add a different product to each shopper's cart
  await pageA.locator('.product-image-wrapper').first().locator('a.add-to-cart').first().click();
  await pageB.locator('.product-image-wrapper').nth(1).locator('a.add-to-cart').first().click();

  await pageA.getByText('Continue Shopping').click();
  await pageB.getByText('Continue Shopping').click();

  // Each context's cart only has the item that context added
  await pageA.goto('https://automationexercise.com/view_cart');
  await pageB.goto('https://automationexercise.com/view_cart');
  await expect(pageA.locator('.cart_description')).toHaveCount(1);
  await expect(pageB.locator('.cart_description')).toHaveCount(1);

  await shopperA.close();
  await shopperB.close();
});
