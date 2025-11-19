import { test, expect } from '@playwright/test';

test('Verify Client Work page visibility', async ({ page }) => {
  // Navigate to the EPAM homepage
  await page.goto('https://www.epam.com/');

  // Navigate directly to the Services section
  await page.goto('https://www.epam.com/services');

  // Click on the "Explore Our Client Work" link
  await page.getByRole('link', { name: 'Explore Our Client Work' }).click();

  // Verify that the "Client Work" text is visible on the page
  const clientWorkText = await page.getByText('Client Work').first();
  await expect(clientWorkText).toBeVisible();
});