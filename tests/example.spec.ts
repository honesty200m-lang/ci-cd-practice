import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Playwright/);
});

test('get started link', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Click the get started link.
  await page.getByRole('link', { name: 'Get started' }).click();

  // Expects page to have a heading with the name of Installation.
  await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
});

// This test verifies that the Example Domain website displays
// the expected description. We are adding it to practise
// making and committing changes on a feature branch.

test('Verify example website description', async ({ page }) => {

  // Navigate to the website.
  await page.goto('https://example.com');

  // Verify that the expected description is visible.
  await expect(
    page.getByText(/This domain is for use in documentation examples/)
  ).toBeVisible();

});


test('Verify Example Domain page heading', async ({ page }) => {
  await page.goto('https://example.com');
  await expect(page).toHaveTitle('Example Domain');
});


// This test deliberately fails so we can observe Playwright's retry behaviour in GitHub Actions.
test('Practice retry behaviour', async ({ page }) => {

  // Navigate to the Example Domain website.
  await page.goto('https://example.com');

  // Log the actual page URL and title for debugging.
  console.log('Page URL:', page.url());
  console.log('Page Title:', await page.title());

  // Verify the page title using an intentionally incorrect expectation.
  await expect(page).toHaveTitle('Incorrect Heading');

});