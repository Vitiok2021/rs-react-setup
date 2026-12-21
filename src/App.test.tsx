import { render, screen, fireEvent, waitFor, within } from '@testing-library/react';
import { App } from './App';
import { MemoryRouter } from 'react-router';

// Smoke test — proves the Vitest + RTL + jsdom + jest-dom setup works.
// Replace / expand with real behavior tests as you build the app (see TASK.md, Feature 8).
describe('App', () => {
  it('renders the starting heading', () => {
    render(
      <MemoryRouter>
        <App />
      </MemoryRouter>,
    );
    expect(screen.getByRole('heading', { name: /character catalog/iu })).toBeInTheDocument();
  });
});

import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { type Character, type CharacterResponse } from './api/charactersApi';

const mockCharacter: Character = {
  id: 1,
  name: 'Rick Sanchez',
  status: 'Alive',
  species: 'Human',
  gender: 'Male',
  image: 'https://rickandmortyapi.com/api/character/avatar/1.jpeg',
  origin: { name: 'Earth (C-137)' },
  location: { name: 'Citadel of Ricks' },
  episode: ['https://rickandmortyapi.com/api/episode/1'],
};

const mockResponse: CharacterResponse = {
  info: {
    count: 25,
    pages: 2,
    next: 'https://rickandmortyapi.com/api/character?page=2',
    prev: null,
  },
  results: [mockCharacter],
};

function getRequestUrl(input: string | URL | Request): string {
  return input instanceof Request ? input.url : String(input);
}

function createFetchMock(
  handler: (url: string) => Response = (url) => {
    const payload = url.includes('/character/') ? mockCharacter : mockResponse;
    return new Response(JSON.stringify(payload), { status: 200 });
  },
) {
  return vi
    .spyOn(globalThis, 'fetch')
    .mockImplementation((input) => Promise.resolve(handler(getRequestUrl(input))));
}

function renderApp(initialEntry = '/?page=1') {
  return render(
    <MemoryRouter initialEntries={[initialEntry]}>
      <App />
    </MemoryRouter>,
  );
}

beforeEach(() => {
  createFetchMock();
});

afterEach(() => {
  vi.restoreAllMocks();
});

describe('App', () => {
  it('renders catalog and navigates between pages', async () => {
    const fetchSpy = createFetchMock();
    renderApp('/?page=1');

    expect(screen.getByRole('heading', { name: /character catalog/iu })).toBeInTheDocument();
    expect(await screen.findByText('Rick Sanchez')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Previous' })).toBeDisabled();

    fireEvent.click(screen.getByRole('button', { name: 'Next' }));
    await waitFor(() => {
      expect(screen.getByRole('button', { name: 'Previous' })).toBeEnabled();
    });
    expect(fetchSpy).toHaveBeenCalledWith(
      'https://rickandmortyapi.com/api/character?page=2',
      expect.anything(),
    );

    fireEvent.click(screen.getByRole('button', { name: 'Previous' }));
    await waitFor(() => {
      expect(screen.getByRole('button', { name: 'Previous' })).toBeDisabled();
    });
  });

  it('searches characters, resets page to 1, and clears empty search', async () => {
    const fetchSpy = createFetchMock();
    renderApp('/?page=2');

    expect(await screen.findByText('Rick Sanchez')).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText('Search characters'), { target: { value: 'Morty' } });
    fireEvent.click(screen.getByRole('button', { name: 'Search' }));

    expect(await screen.findByText('Rick Sanchez')).toBeInTheDocument();
    expect(fetchSpy).toHaveBeenCalledWith(
      'https://rickandmortyapi.com/api/character?page=1&name=Morty',
      expect.anything(),
    );

    fireEvent.change(screen.getByLabelText('Search characters'), { target: { value: '' } });
    fireEvent.click(screen.getByRole('button', { name: 'Search' }));

    expect(await screen.findByText('Rick Sanchez')).toBeInTheDocument();
    expect(fetchSpy).toHaveBeenCalledWith(
      'https://rickandmortyapi.com/api/character?page=1',
      expect.anything(),
    );
  });

  it('normalizes invalid page param to page 1', async () => {
    const fetchSpy = createFetchMock();
    renderApp('/?page=abc');

    expect(await screen.findByText('Rick Sanchez')).toBeInTheDocument();
    expect(fetchSpy).toHaveBeenCalledWith(
      'https://rickandmortyapi.com/api/character?page=1',
      expect.anything(),
    );
  });

  it('opens and closes character details panel', async () => {
    renderApp('/character/1?page=1');

    const panel = screen.getByRole('complementary');
    expect(await within(panel).findByText('Rick Sanchez')).toBeInTheDocument();
    expect(within(panel).getByText('Status: Alive')).toBeInTheDocument();

    fireEvent.click(within(panel).getByRole('link', { name: /close/iu }));
    expect(screen.queryByRole('complementary')).not.toBeInTheDocument();
    expect(await screen.findByText('Rick Sanchez')).toBeInTheDocument();
  });

  it('shows error when character list request fails', async () => {
    createFetchMock(() => new Response(null, { status: 500 }));
    renderApp('/?page=1');

    expect(await screen.findByText('Error: 500')).toBeInTheDocument();
  });

  it('shows error when character details request fails', async () => {
    createFetchMock((url) =>
      url.includes('/character/')
        ? new Response(null, { status: 404 })
        : new Response(JSON.stringify(mockResponse), { status: 200 }),
    );
    renderApp('/character/999?page=1');

    const panel = screen.getByRole('complementary');
    expect(await within(panel).findByText('Character not found')).toBeInTheDocument();
    expect(await screen.findByText('Rick Sanchez')).toBeInTheDocument();
  });

  it('renders the about page', () => {
    renderApp('/about');
    expect(screen.getByRole('heading', { name: /about the author/iu })).toBeInTheDocument();
  });

  it('renders the 404 page for unknown routes', () => {
    renderApp('/unknown-route');
    expect(screen.getByRole('heading', { name: /error 404/iu })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /back to home/iu })).toBeInTheDocument();
  });
});
