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

// This test verifies that GitHub Actions passes repository variables and secrets to Playwright.
test('Practice CI environment variables and secrets', async ({ page }) => {

  // Read the application URL from the environment, with a local fallback.
  const baseURL = process.env.BASE_URL || 'https://example.com';

  // Verify that GitHub Actions supplied both configuration values.
  if (process.env.CI) {
    expect(process.env.BASE_URL).toBe('https://example.com');
    expect(process.env.DEMO_TOKEN).toBeTruthy();
  }

  // Navigate using the configured application URL.
  await page.goto(baseURL);

  // Verify that the application loaded successfully.
  await expect(page).toHaveTitle('Example Domain');

});

// This test verifies that the selected environment is accessible.
test('Verify selected environment', async ({ page, baseURL }) => {

  // Navigate to the configured environment.
  await page.goto('/');

  // Verify that the configured URL is being used.
  expect(page.url()).toBe(`${baseURL}/`);

  // Verify that the website loaded successfully.
  await expect(page).toHaveTitle('Example Domain');

});

// This test deliberately fails to verify GitHub Actions failure handling.
test('Practice failure handling', async ({ page }) => {

  // Open the Example Domain website.
  await page.goto('https://example.com');

  // Verify the page title using an intentionally incorrect value.
  await expect(page).toHaveTitle('Incorrect Heading');

});