import { render, screen } from '@testing-library/react';
import { App } from './App';
import { beforeEach, afterEach, vi } from 'vitest';
import { userEvent } from '@testing-library/user-event';

// Smoke test — proves the Vitest + RTL + jsdom + jest-dom setup works.
// Replace / expand with real behavior tests as you build the app (see TASK.md, Feature 8).
describe('App', () => {
  it('renders the starting heading', () => {
    render(<App />);
    expect(screen.getByRole('heading', { name: /weather dashboard/iu })).toBeInTheDocument();
  });
  beforeEach(() => localStorage.clear());
  afterEach(() => vi.restoreAllMocks());
  it('searches for a city and displays weather forecast', async () => {
    const user = userEvent.setup();
    vi.spyOn(globalThis, 'fetch').mockImplementation(async (url) => {
      const urlString = String(url);
      if (urlString.includes('geocoding-api')) {
        return {
          ok: true,
          json: async () => ({
            results: [
              { id: 1, name: 'Lutsk', latitude: 50.75, longitude: 25.34, country: 'Ukraine' },
            ],
          }),
        } as unknown as Response;
      }
      return {
        ok: true,
        json: async () => ({ current: { temperature_2m: 18, weather_code: 61 } }),
      } as unknown as Response;
    });
    render(<App />);
    await user.type(screen.getByPlaceholderText(/enter city/i), 'Lutsk');
    await user.selectOptions(screen.getByRole('combobox'), 'imperial');
    await user.click(screen.getByRole('button', { name: /send/i }));
    expect(await screen.findByText(/lutsk/i)).toBeInTheDocument();
    expect(screen.getByText(/18/)).toBeInTheDocument();
  });
  it('saves, refreshes, and removes a location', async () => {
    let currentTemp = 18;
    let currentCode = 1;
    const user = userEvent.setup();
    vi.spyOn(globalThis, 'fetch').mockImplementation(async (url) => {
      const urlString = String(url);
      if (urlString.includes('geocoding-api')) {
        return {
          ok: true,
          json: async () => ({
            results: [
              { id: 1, name: 'Lutsk', latitude: 50.75, longitude: 25.34, country: 'Ukraine' },
            ],
          }),
        } as unknown as Response;
      }
      return {
        ok: true,
        json: async () => ({ current: { temperature_2m: currentTemp, weather_code: currentCode } }),
      } as unknown as Response;
    });
    render(<App />);
    await user.type(screen.getByPlaceholderText(/enter city/i), 'Lutsk');
    await user.click(screen.getByRole('button', { name: /send/i }));
    const saveButton = await screen.findByRole('button', { name: /save/i });
    await user.click(saveButton);
    expect(screen.getByRole('button', { name: /refresh/i })).toBeInTheDocument();

    currentTemp = 25;
    currentCode = 95;
    await user.click(screen.getByRole('button', { name: /refresh/i }));
    expect(await screen.findByText(/25/)).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /remove/i }));
    expect(screen.queryByRole('button', { name: /refresh/i })).not.toBeInTheDocument();
  });
  it('displays an error message when city search fails', async () => {
    const user = userEvent.setup();
    vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: false,
      status: 500,
    } as unknown as Response);
    render(<App />);
    await user.type(screen.getByPlaceholderText(/enter city/i), 'Unknown city');
    await user.click(screen.getByRole('button', { name: /send/i }));
    expect(await screen.findByText(/error:/i)).toBeInTheDocument();
  });
});
