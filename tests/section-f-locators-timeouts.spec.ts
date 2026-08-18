import { test, expect } from '@playwright/test';

/**
 * SECTION F — Smarter Locators & Timeouts (S3.6)
 * Run:   npx playwright test section-f-locators-timeouts
 */

test('getByLabel targets a real <label>, not an id', async ({ page }) => {
  await page.goto('https://automationexercise.com/login');
  await page.getByPlaceholder('Name').fill('Priya Sharma');
  await page.locator('input[data-qa="signup-email"]')
    .fill(`priya.${Date.now()}@example.com`);
  await page.locator('button[data-qa="signup-button"]').click();

  // Checkbox/label pairs are the safest place to rely on getByLabel —
  // the visible text IS the <label for="..."> on this form.
  const newsletter = page.getByLabel('Sign up for our newsletter!');
  await newsletter.check();
  await expect(newsletter).toBeChecked();

  // Bonus: open the interactive UI mode for this whole file with:
  //   npx playwright test section-f-locators-timeouts --ui
});

test('filtering a list down to one row with .filter()', async ({ page }) => {
  await page.goto('https://automationexercise.com/products');

  const card = page.locator('.product-image-wrapper')
    .filter({ hasText: 'Dress' })
    .first();

  await card.locator('a.add-to-cart').first().click();
  await expect(page.getByText('Your product has been added')).toBeVisible();
});

test('assertion timeout can be raised for one slow check', async ({ page }) => {
  await page.goto('https://automationexercise.com/products');

  // Global default (5s) comes from playwright.config.ts: expect.timeout.
  // This grid rarely takes 15s to settle — this just demonstrates the
  // per-assertion override syntax on a real, passing assertion.
  await expect(page.locator('.product-image-wrapper'))
    .not.toHaveCount(0, { timeout: 15_000 });
});

test('test-level timeout can be extended for one slow test', async ({ page }) => {
  test.setTimeout(60_000); // default is 30s for the whole test function

  await page.goto('https://automationexercise.com/products');
  await page.locator('#search_product').fill('Dress');
  await page.locator('#submit_search').click();
  await expect(page.getByText('Searched Products')).toBeVisible();
});

test('refactor: role-based locator instead of a brittle CSS chain', async ({ page }) => {
  await page.goto('https://automationexercise.com/products');

  // BEFORE (commented out) — brittle, tied to DOM position:
  // await page.click('.features_items > div:nth-child(2) .btn-cart');

  // AFTER — tied to what a user actually sees, survives markup changes:
  await page.locator('.product-image-wrapper')
    .filter({ hasText: 'Dress' })
    .first()
    .locator('a.add-to-cart')
    .first()
    .click();

  await expect(page.getByText('Your product has been added')).toBeVisible();
});
