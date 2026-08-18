import { test, expect } from '@playwright/test';

/**
 * SECTION G — Debugging Toolkit & Extra Patterns (S3.7)
 *
 * Inspector, Codegen and Trace Viewer are commands you run, not code
 * you write into a spec file — kept here as comments for reference:
 *
 *   PWDEBUG=1 npx playwright test section-g-debugging   # Inspector
 *   npx playwright codegen https://automationexercise.com  # Codegen
 *   npx playwright show-report                              # last HTML report
 *   npx playwright show-trace trace.zip                      # one trace file
 *
 * Run the real tests below:  npx playwright test section-g-debugging
 */

test('visibility assertions on an element that gets removed', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/dynamic_controls');

  const box = page.locator('#checkbox');
  await expect(box).toBeVisible();

  await page.getByRole('button', { name: 'Remove' }).click();
  await expect(box).toBeHidden();
});

test('handling a JavaScript confirm dialog', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/javascript_alerts');

  page.on('dialog', async (dialog) => {
    console.log(dialog.message()); // "I am a JS Confirm"
    await dialog.accept();
  });

  await page.getByRole('button', { name: 'Click for JS Confirm' }).click();
  await expect(page.locator('#result')).toHaveText('You clicked: Ok');
});

test('typing into a rich text editor inside an iframe', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/iframe');

  const editor = page.frameLocator('#mce_0_ifr').locator('#tinymce');

  await editor.click();
  await editor.fill('Hello from Playwright!');
  await expect(editor).toHaveText(/Hello/);
});