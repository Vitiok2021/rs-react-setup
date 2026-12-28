import { test, expect } from '@playwright/test';

// Smoke test — proves the Playwright setup works end-to-end against the built app.
// Replace / expand with real user-journey specs as you build the app (see docs/TASK.md, Feature 9):
// add to cart, change quantity, the cart persists across navigation and reload, toggle the theme.
test('app loads and shows the starting heading', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: /Catalog/iu })).toBeVisible();
});
test('cart persistence and theme toggle journey', async ({ page }) => {
  await page.route('**/products', async (route) => {
    await route.fulfill({
      json: [
        {
          id: 1,
          title: 'abc',
          price: 10,
          image: 'asfas/',
          description: 'descr',
          category: 'asd',
          rating: { rate: 10, count: 2 },
        },
      ],
    });
  });
  await page.goto('/');
  await expect(page.getByRole('button', { name: /add to cart/iu })).toBeVisible();

  const addButton = page.getByRole('button', { name: /add to cart/iu });
  await addButton.click();
  await addButton.click();
  await expect(page.getByText(/20\.00/u)).toBeVisible();

  await page.getByRole('button', { name: /dark theme/iu }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await page.getByRole('button', { name: /light theme/iu }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');

  await page.getByRole('link', { name: /cart/iu }).click();
  await expect(page.getByRole('heading', { name: /^cart$/iu })).toBeVisible();
  await expect(page.getByText('Total Price: $20.00', { exact: true })).toBeVisible();

  await page.getByRole('button', { name: 'plus', exact: true }).click();
  await expect(page.getByText('Total Price: $30.00', { exact: true })).toBeVisible();

  await page.reload();
  await expect(page.getByRole('heading', { name: /^cart$/iu })).toBeVisible();
  await expect(page.getByText('Total Price: $30.00', { exact: true })).toBeVisible();

  await page.getByRole('button', { name: 'minus', exact: true }).click();
  await expect(page.getByText('Total Price: $20.00', { exact: true })).toBeVisible();

  await page.getByRole('button', { name: /remove/iu }).click();
  await expect(page.getByRole('heading', { name: /cart is empty/iu })).toBeVisible();
});
