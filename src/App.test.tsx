import { render, screen } from '@testing-library/react';
import { App } from './App';
import { vi } from 'vitest';
import { MemoryRouter } from 'react-router';
import { ThemeProvider } from './context/ThemeContext.tsx';

// Smoke test — proves the Vitest + RTL + jsdom + jest-dom setup works.
// Replace / expand with real behavior tests as you build the app (see docs/TASK.md, Feature 8).

vi.mock('./api/productsApi.ts', () => ({
  fetchProducts: vi.fn().mockResolvedValue([]),
}));

describe('App', () => {
  it('renders the starting heading', async () => {
    render(
      <MemoryRouter>
        <ThemeProvider>
          <App />
        </ThemeProvider>
      </MemoryRouter>,
    );
    expect(await screen.findByRole('heading', { name: /Catalog/iu })).toBeInTheDocument();
  });
});
