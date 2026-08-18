import { test, expect } from '@playwright/test';

/**
 * SECTION D — Forms, Windows & Interactions (S3.4)
 * The signup form's radio/checkbox/dropdown fields only exist AFTER
 * you submit the short Name+Email form, so every form test below
 * starts by reaching the "Enter Account Information" step first.
 *
 * Run:   npx playwright test section-d-forms-windows
 */

async function startSignup(page: import('@playwright/test').Page) {
  await page.goto('https://automationexercise.com/login');
  await page.getByPlaceholder('Name').fill('Priya Sharma');
  await page.locator('input[data-qa="signup-email"]')
    .fill(`priya.${Date.now()}@example.com`);
  await page.locator('button[data-qa="signup-button"]').click();
  await expect(page.getByText('Enter Account Information')).toBeVisible();
}

test('dynamically waiting for a new tab to open', async ({ page, context }) => {
  await page.goto('https://the-internet.herokuapp.com/windows');

  const [popup] = await Promise.all([
    context.waitForEvent('page'),
    page.getByRole('link', { name: 'Click Here' }).click(),
  ]);

  await popup.waitForLoadState();
  await expect(popup).toHaveTitle('New Window');
  await popup.close();
  
});

test('handling static select dropdowns', async ({ page }) => {
  await startSignup(page);

  const day = page.locator('#days');
  await day.selectOption({ label: '15' });
  await expect(day).toHaveValue('15');

  // Month and year selects work exactly the same way
  await page.locator('#months').selectOption({ label: 'May' });
  await page.locator('#years').selectOption({ label: '1995' });
});

test('selecting a radio button and two checkboxes', async ({ page }) => {
  await startSignup(page);

  const titleMr = page.locator('#id_gender1'); // "Mr."
  await titleMr.check();
  await expect(titleMr).toBeChecked();

  const newsletter = page.locator('#newsletter');
  await newsletter.check();
  await expect(newsletter).toBeChecked();
  await newsletter.setChecked(false);
  await expect(newsletter).not.toBeChecked();

  const offers = page.locator('#optin');
  await offers.check();
  await expect(offers).toBeChecked();

});

test('validating an href attribute', async ({ page }) => {
  await page.goto('https://automationexercise.com/');

  const link = page.getByRole('link', { name: 'Products' });
  await expect(link).toHaveAttribute('href', /products/);

  const raw = await link.getAttribute('href');
  console.log('Resolved href:', raw);
});

test('listing open tabs and switching between them', async ({ page, context }) => {
  await page.goto('https://the-internet.herokuapp.com/windows');

  const [child] = await Promise.all([
    context.waitForEvent('page'),
    page.getByRole('link', { name: 'Click Here' }).click(),
  ]);

  await child.waitForLoadState();
  await child.bringToFront();
  await expect(child).toHaveURL(/windows\/new/);

  await child.close();
  await page.bringToFront();
});

test('textContent() vs. inputValue()', async ({ page }) => {
  await startSignup(page);

  // textContent() reads DOM text of ANY element
  const heading = page.locator('h2.title').first();
  await expect(heading).toHaveText(/Account Information|New User Signup/);

  // inputValue() reads the live value of a form control only —
  // it throws if you call it on a non-form element
  const name = page.locator('#name');
  await expect(name).toHaveValue('Priya Sharma');
});
