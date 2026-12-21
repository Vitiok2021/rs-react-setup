import { useState, useEffect } from 'react';
import { fetchCharacters, type Character } from '../api/charactersApi';

export function useCharacters(page: number, search: string) {
  const [characterList, setCharacterList] = useState<Character[]>([]);

  const [totalPages, setTotalPages] = useState(0);

  const [loadedKey, setLoadedKey] = useState('');

  const [error, setError] = useState<string | null>(null);

  const requestKey = String(page) + '|' + search;

  const isLoading = loadedKey !== requestKey;

  useEffect(() => {
    const controller = new AbortController();

    fetchCharacters(page, search, controller.signal)
      .then((response) => {
        if (controller.signal.aborted) {
          return;
        }
        setCharacterList(response.results);
        setTotalPages(response.info.pages);
        setError(null);
        setLoadedKey(requestKey);
      })
      .catch((err) => {
        if (controller.signal.aborted) {
          return;
        }
        setError(err instanceof Error ? err.message : 'Failed to load characters');
        setLoadedKey(requestKey);
      });

    return () => {
      controller.abort();
    };
  }, [page, search, requestKey]);

  return { characterList, totalPages, isLoading, error };
}
