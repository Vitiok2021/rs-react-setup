const API_BASE_URL = 'https://rickandmortyapi.com/api/character';

export interface Character {
  id: number;
  name: string;
  status: string;
  species: string;
  gender: string;
  image: string;
  origin: {
    name: string;
  };
  location: {
    name: string;
  };
  episode: string[];
}

export interface CharacterInfo {
  count: number;
  pages: number;
  next: string | null;
  prev: string | null;
}

export interface CharacterResponse {
  info: CharacterInfo;
  results: Character[];
}

export async function fetchCharacters(
  page: number,
  search: string,
  signal?: AbortSignal,
): Promise<CharacterResponse> {
  const params = new URLSearchParams({ page: String(page) });

  if (search.trim()) {
    params.set('name', search.trim());
  }

  const response = await fetch(API_BASE_URL + '?' + params.toString(), { signal });

  if (response.status === 404) {
    return {
      info: {
        count: 0,
        pages: 0,
        next: null,
        prev: null,
      },
      results: [],
    };
  }
  if (!response.ok) {
    throw new Error('Error: ' + response.status);
  }

  const data: CharacterResponse = await response.json();
  return data;
}
