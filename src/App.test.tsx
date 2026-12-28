import { render, screen, fireEvent } from '@testing-library/react';
import { App } from './App';
import { vi } from 'vitest';
import { MemoryRouter } from 'react-router';
import { ThemeProvider } from './context/ThemeContext.tsx';
import { useCartStore } from './stores/useCartStore.ts';
import { fetchProducts } from './api/productsApi.ts';

// Smoke test — proves the Vitest + RTL + jsdom + jest-dom setup works.
// Replace / expand with real behavior tests as you build the app (see docs/TASK.md, Feature 8).
vi.mock('./api/productsApi.ts', () => ({
  fetchProducts: vi.fn().mockResolvedValue([
    {
      id: 1,
      title: 'abc',
      price: 10,
      image: 'asfas/',
      description: 'descr',
      category: 'asd',
      rating: { rate: 10, count: 2 },
    },
  ]),
}));
const renderApp = () =>
  render(
    <MemoryRouter>
      <ThemeProvider>
        <App />
      </ThemeProvider>
    </MemoryRouter>,
  );

describe('App', () => {
  beforeEach(() => {
    localStorage.clear();
    useCartStore.getState().clearCart();
  });
  it('renders the starting heading', async () => {
    renderApp();
    expect(await screen.findByRole('heading', { name: /Catalog/iu })).toBeInTheDocument();
  });
  it('add similar products', async () => {
    renderApp();
    const addButton = await screen.findByRole('button', { name: /add to cart/iu });
    fireEvent.click(addButton);
    fireEvent.click(addButton);
    expect(screen.getByText(/20\.00/u)).toBeInTheDocument();
    const toggleThemeButton = screen.getByRole('button', { name: /dark theme/iu });
    fireEvent.click(toggleThemeButton);
    expect(document.documentElement).toHaveAttribute('data-theme', 'dark');
    fireEvent.click(toggleThemeButton);
    expect(document.documentElement).toHaveAttribute('data-theme', 'light');
    const cartLink = screen.getByRole('link', { name: /cart/iu });
    fireEvent.click(cartLink);
    expect(screen.getByRole('heading', { name: /^cart$/iu })).toBeInTheDocument();
    const plusButton = screen.getByRole('button', { name: 'plus' });
    fireEvent.click(plusButton);
    expect(screen.getByText('Total Price: $30.00')).toBeInTheDocument();
    const minusButton = screen.getByRole('button', { name: 'minus' });
    fireEvent.click(minusButton);
    expect(screen.getByText('Total Price: $20.00')).toBeInTheDocument();
    const removeButton = screen.getByRole('button', { name: /remove/iu });
    fireEvent.click(removeButton);
    expect(screen.getByRole('heading', { name: /cart is empty/iu })).toBeInTheDocument();
  });
  it('request error', async () => {
    vi.mocked(fetchProducts).mockRejectedValueOnce(new Error('Network error'));
    renderApp();
    expect(await screen.findByText(/Network error/iu)).toBeInTheDocument();
  });
});
