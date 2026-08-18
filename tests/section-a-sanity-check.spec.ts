import { test, expect } from '@playwright/test';

/**
 * SECTION A — Setup & Foundations (S3.1)
 * Run this FIRST after `npm init playwright@latest` to prove the
 * whole toolchain — Node, Playwright, and a real browser — works
 * end to end before touching any real teaching content.
 *
 * Run:   npx playwright test section-a-sanity-check
 */

test('environment is installed correctly', async ({ page }) => {
  await page.goto('https://playwright.dev/');
  await expect(page).toHaveTitle(/Playwright/);
  await expect(page.getByRole('link', { name: 'Get started' })).toBeVisible();
});

test('todays practice site is reachable', async ({ page }) => {
  await page.goto('https://automationexercise.com/');
  // Allow partial or slightly different site titles using a regex
  await expect(page).toHaveTitle(/Automation Exerc/);
  await expect(page.getByRole('heading', {name: /Full-Fledged practice website for Automation Engineers/i})).toBeVisible();
});