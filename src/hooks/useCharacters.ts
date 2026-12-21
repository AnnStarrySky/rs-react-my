import { useEffect, useState } from 'react';
import { getCharacters } from '../api/characters.ts';
import type { Character, CharacterListInfo } from '../types/character.ts';

export function useCharacters(page: number, search: string) {
  const [characters, setCharacters] = useState<Character[]>([]);
  const [info, setInfo] = useState<CharacterListInfo | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    // eslint-disable-next-line react/set-state-in-effect
    setLoading(true);
    // eslint-disable-next-line react/set-state-in-effect
    setError(null);

    getCharacters(page, search, controller.signal)
      .then((data) => {
        setCharacters(data.results);
        setInfo(data.info);
      })
      .catch((err: unknown) => {
        if (err instanceof Error && err.name !== 'AbortError') {
          setError('Failed to load characters');
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      });

    return () => controller.abort();
  }, [page, search]);

  return { characters, info, loading, error };
}
