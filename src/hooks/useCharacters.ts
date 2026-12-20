import { useState, useEffect } from 'react';
import { fetchCharacters, type Character } from '../api/charactersApi';

export function useCharacters(page: number) {
  const [characterList, setCharacterList] = useState<Character[]>([]);

  const [totalPages, setTotalPages] = useState(0);

  const [loadedPage, setLoadedPage] = useState(0);

  const [error, setError] = useState<string | null>(null);

  const isLoading = loadedPage !== page;

  useEffect(() => {
    const controller = new AbortController();

    fetchCharacters(page, '', controller.signal)
      .then((response) => {
        if (controller.signal.aborted) {
          return;
        }
        setCharacterList(response.results);
        setTotalPages(response.info.pages);
        setError(null);
        setLoadedPage(page);
      })
      .catch((err) => {
        if (controller.signal.aborted) {
          return;
        }
        setError(err instanceof Error ? err.message : 'Не удалось загрузить персонажей');
        setLoadedPage(page);
      });

    return () => {
      controller.abort();
    };
  }, [page]);

  return { characterList, totalPages, isLoading, error };
}
