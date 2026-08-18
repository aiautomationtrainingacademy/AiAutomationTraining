import { test, expect } from '@playwright/test';

/**
 * SECTION C — Locators & Reading the Page (S3.3)
 * Run:   npx playwright test section-c-locators
 */

test('locators + typing into the signup fields', async ({ page }) => {
  await page.goto('https://automationexercise.com/login');

  const nameField = page.getByPlaceholder('Name');
  const emailField = page.locator('input[data-qa="signup-email"]');

  await nameField.fill('Priya Sharma');
  await emailField.fill(`priya.${Date.now()}@example.com`);

  // pressSequentially types key-by-key instead of pasting the value at once
  await nameField.fill('');
  await nameField.pressSequentially('Priya', { delay: 80 });

  await expect(nameField).toHaveValue('Priya');
});

test('extracting text and asserting on it', async ({ page }) => {
  await page.goto('https://automationexercise.com/products');

  const heading = page.locator('.title.text-center');

  // Read it out — useful for logs or building test data
  const text = await heading.textContent();
  console.log('Heading says:', text?.trim());

  // Assert directly — this one auto-retries until it matches
  await expect(heading).toHaveText('All Products');
});

test('working with a locator that matches many elements', async ({ page }) => {
  await page.goto('https://automationexercise.com/products');

  const cards = page.locator('.product-image-wrapper');

  console.log('Products found:', await cards.count());

  const names = await cards.locator('.productinfo p').allTextContents();
  console.log(names); // ['Blue Top', 'Men Tshirt', ...]

  for (const card of await cards.all()) {
    console.log(await card.locator('p').textContent());
  }
});

test('waiting for a search result list to actually render', async ({ page }) => {
  await page.goto('https://automationexercise.com/products');

  await page.locator('#search_product').fill('Top');
  await page.locator('#submit_search').click();

  const results = page.locator('.product-image-wrapper');

  // Waits until the results actually render — a raw count() right
  // after the click would very likely read 0 and be flaky.
  await expect(results).not.toHaveCount(0);

  // Same auto-retry behaviour for a condition with no built-in matcher
  await expect.poll(() => results.count()).toBeGreaterThan(0);
});