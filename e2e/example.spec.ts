import { test, expect } from '@playwright/test';

// Smoke test — proves the Playwright setup works end-to-end against the built app.
// Replace / expand with real user-journey specs as you build the app (see TASK.md, Feature 9):
// paginate the list, open and close a detail view, search, and hit a 404.
test('app loads and shows the starting heading', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: /character catalog/iu })).toBeVisible();
});
const avatarPlaceholder =
  'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22100%22 height=%22100%22%3E%3C/svg%3E';

const mockRick = {
  id: 1,
  name: 'Rick Sanchez',
  status: 'Alive',
  species: 'Human',
  gender: 'Male',
  image: avatarPlaceholder,
  origin: { name: 'Earth (C-137)' },
  location: { name: 'Citadel of Ricks' },
  episode: ['https://rickandmortyapi.com/api/episode/1'],
};

const mockMorty = {
  id: 2,
  name: 'Morty Smith',
  status: 'Alive',
  species: 'Human',
  gender: 'Male',
  image: avatarPlaceholder,
  origin: { name: 'unknown' },
  location: { name: 'Citadel of Ricks' },
  episode: ['https://rickandmortyapi.com/api/episode/1'],
};

test.beforeEach(async ({ page }) => {
  await page.route(/^https:\/\/rickandmortyapi\.com\/api\/character(?:\/|\?|$)/u, async (route) => {
    const url = new URL(route.request().url());

    if (url.pathname.endsWith('/api/character/1')) {
      await route.fulfill({ json: mockRick });
      return;
    }

    if (url.pathname.endsWith('/api/character/2')) {
      await route.fulfill({ json: mockMorty });
      return;
    }

    const pageParam = url.searchParams.get('page');
    const nameParam = url.searchParams.get('name');

    if (nameParam) {
      const results = nameParam.toLowerCase().includes('rick') ? [mockRick] : [mockMorty];
      await route.fulfill({
        json: {
          info: { count: results.length, pages: 1, next: null, prev: null },
          results,
        },
      });
      return;
    }

    const isSecondPage = pageParam === '2';
    await route.fulfill({
      json: {
        info: {
          count: 25,
          pages: 2,
          next: isSecondPage ? null : 'https://rickandmortyapi.com/api/character?page=2',
          prev: isSecondPage ? 'https://rickandmortyapi.com/api/character?page=1' : null,
        },
        results: isSecondPage ? [mockMorty] : [mockRick],
      },
    });
  });
});

test('paginates the list and supports browser back navigation', async ({ page }) => {
  await page.goto('/');

  await expect(page.getByRole('heading', { name: /character catalog/iu })).toBeVisible();
  await expect(page).toHaveURL(/\?page=1$/u);
  await expect(page.getByRole('link', { name: /rick sanchez/iu })).toBeVisible();

  await page.getByRole('button', { name: 'Next' }).click();
  await expect(page).toHaveURL(/\?page=2$/u);
  await expect(page.getByRole('link', { name: /morty smith/iu })).toBeVisible();

  await page.goBack();
  await expect(page).toHaveURL(/\?page=1$/u);
  await expect(page.getByRole('link', { name: /rick sanchez/iu })).toBeVisible();
});

test('searches characters and resets page to 1', async ({ page }) => {
  await page.goto('/?page=2');
  await expect(page.getByRole('link', { name: /morty smith/iu })).toBeVisible();

  await page.getByLabel('Search characters').fill('Rick');
  await page.getByRole('button', { name: 'Search' }).click();

  await expect(page).toHaveURL(/\?page=1&search=Rick$/u);
  await expect(page.getByRole('link', { name: /rick sanchez/iu })).toBeVisible();
});

test('opens and closes character details preserving query params', async ({ page }) => {
  await page.goto('/?page=2');
  await page.getByRole('link', { name: /morty smith/iu }).click();

  await expect(page).toHaveURL(/\/character\/2\?page=2$/u);
  const panel = page.getByRole('complementary');
  await expect(panel).toBeVisible();
  await expect(panel.getByRole('heading', { name: 'Morty Smith' })).toBeVisible();

  await panel.getByRole('link', { name: /close/iu }).click();
  await expect(panel).toBeHidden();
  await expect(page).toHaveURL(/\/\?page=2$/u);
});

test('renders the 404 page for unknown routes', async ({ page }) => {
  await page.goto('/non-existent-page');

  await expect(page.getByRole('heading', { name: /error 404/iu })).toBeVisible();
  await expect(page.getByRole('link', { name: /back to home/iu })).toBeVisible();
});
