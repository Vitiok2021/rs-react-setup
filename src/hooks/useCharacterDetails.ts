import { useState, useEffect } from 'react';
import { fetchCharacterById, type Character } from '../api/charactersApi';

export function useCharacterDetails(id: string) {
  const [character, setCharacter] = useState<Character | null>(null);
  const [loadedId, setLoadedId] = useState('');
  const [error, setError] = useState<string | null>(null);

  const isLoading = loadedId !== id;

  useEffect(() => {
    const controller = new AbortController();

    fetchCharacterById(id, controller.signal)
      .then((response) => {
        if (controller.signal.aborted) return;
        setCharacter(response);
        setError(null);
        setLoadedId(id);
      })
      .catch((err) => {
        if (controller.signal.aborted) return;
        setError(err instanceof Error ? err.message : 'Failed to load character');
        setLoadedId(id);
        setCharacter(null);
      });

    return () => {
      controller.abort();
    };
  }, [id]);
  return { character, isLoading, error };
}
