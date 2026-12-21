import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  fetchCharacterById,
  fetchCharacters,
  type Character,
  type CharacterResponse,
} from './charactersApi';

const mockCharacter: Character = {
  id: 1,
  name: 'John',
  status: 'success',
  species: 'abc',
  gender: 'male',
  image: 'img',
  origin: {
    name: 'Rick',
  },
  location: {
    name: 'loc',
  },
  episode: [],
};

const mockResponse: CharacterResponse = {
  info: {
    count: 2,
    pages: 1,
    next: null,
    prev: null,
  },
  results: [mockCharacter],
};

afterEach(() => {
  vi.restoreAllMocks();
});

describe('fetchCharacters', () => {
  it('fetches characters with page and trimmed search query', async () => {
    const fetchSpy = vi
      .spyOn(globalThis, 'fetch')
      .mockResolvedValueOnce(new Response(JSON.stringify(mockResponse), { status: 200 }));

    const result = await fetchCharacters(2, '  rick  ');

    expect(result).toEqual(mockResponse);
    expect(fetchSpy).toHaveBeenCalledWith(
      'https://rickandmortyapi.com/api/character?page=2&name=rick',
      { signal: undefined },
    );
  });

  it('omits name param when search is empty or whitespace', async () => {
    const fetchSpy = vi
      .spyOn(globalThis, 'fetch')
      .mockResolvedValueOnce(new Response(JSON.stringify(mockResponse), { status: 200 }));

    await fetchCharacters(1, '   ');

    expect(fetchSpy).toHaveBeenCalledWith('https://rickandmortyapi.com/api/character?page=1', {
      signal: undefined,
    });
  });

  it('returns empty result on 404 response', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce(new Response(null, { status: 404 }));

    const result = await fetchCharacters(1, 'nobody');

    expect(result).toEqual({
      info: { count: 0, pages: 0, next: null, prev: null },
      results: [],
    });
  });

  it('throws error on non-ok response', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce(new Response(null, { status: 500 }));

    await expect(fetchCharacters(1, '')).rejects.toThrow('Error: 500');
  });
});

describe('fetchCharacterById', () => {
  it('fetches a character by id', async () => {
    const fetchSpy = vi
      .spyOn(globalThis, 'fetch')
      .mockResolvedValueOnce(new Response(JSON.stringify(mockCharacter), { status: 200 }));

    const result = await fetchCharacterById('1');

    expect(result).toEqual(mockCharacter);
    expect(fetchSpy).toHaveBeenCalledWith('https://rickandmortyapi.com/api/character/1', {
      signal: undefined,
    });
  });

  it('throws Character not found on 404 response', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce(new Response(null, { status: 404 }));

    await expect(fetchCharacterById('999')).rejects.toThrow('Character not found');
  });

  it('throws Failed to load character on non-ok response', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce(new Response(null, { status: 500 }));

    await expect(fetchCharacterById('1')).rejects.toThrow('Failed to load character');
  });
});
