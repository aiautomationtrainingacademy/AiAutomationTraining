import { test, expect } from '@playwright/test';

test.describe('Login page', () => {
  test('Page loads with login and signup forms', async ({ page }) => {
    // Open the login page.
    await page.goto('https://www.automationexercise.com/login');

    // Verify the page title is 'Automation Exercise - Signup / Login'.
    await expect(page).toHaveTitle('Automation Exercise - Signup / Login');

    // Verify the login form with email/password fields and Login button is visible.
    const loginEmail = page.locator('input[data-qa="login-email"]');
    const loginPassword = page.locator('input[data-qa="login-password"]');
    const loginButton = page.locator('button[data-qa="login-button"]');

    await expect(loginEmail).toBeVisible();
    await expect(loginPassword).toBeVisible();
    await expect(loginButton).toBeVisible();

    // Verify the signup form with Name and Email Address and Signup button is visible.
    const signupName = page.locator('input[data-qa="signup-name"]');
    const signupEmail = page.locator('input[data-qa="signup-email"]');
    const signupButton = page.locator('button[data-qa="signup-button"]');

    await expect(signupName).toBeVisible();
    await expect(signupEmail).toBeVisible();
    await expect(signupButton).toBeVisible();
  });

  test('Login with invalid credentials fails gracefully', async ({ page }) => {
    // Enter an unregistered email and password.
    await page.goto('https://www.automationexercise.com/login');
    await page.locator('input[data-qa="login-email"]').fill('bad@example.com');
    await page.locator('input[data-qa="login-password"]').fill('wrongpass');

    // Click Login.
    await page.locator('button[data-qa="login-button"]').click();
    // Verify an error message is shown and the user remains on the login page.
    await expect(page.locator('body')).toContainText(/email or password is inrect|Your email or password is incorrt/i);
    await expect(page).toHaveURL(/\/login$/);
  });

  test('Signup with blank values validates input', async ({ page }) => {
    // Try to submit the signup form without values.
    await page.goto('https://www.automationexercise.com/login');
    await page.locator('button[data-qa="signup-button"]').click();

    // Verify validation errors appear.
    const signupName = page.locator('input[data-qa="signup-name"]');
    const signupEmail = page.locator('input[data-qa="signup-email"]');
    await expect(signupName).toBeFocused();
    await expect(signupEmail).toBeVisible();

    // Verify the user does not continue to account creation.
    await expect(page).toHaveURL(/\/login$/);
  });
});
