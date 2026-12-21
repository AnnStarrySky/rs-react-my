import { useEffect } from 'react';
import { Outlet, useSearchParams } from 'react-router';
import { useCharacters } from '../hooks/useCharacters.ts';

export function CharacterListPage() {
  const [searchParams, setSearchParams] = useSearchParams();

  const pageParam = searchParams.get('page');
  const parsedPage = Number(pageParam);
  const isValidPage = Boolean(pageParam?.trim()) && Number.isInteger(parsedPage) && parsedPage >= 1;
  const page = isValidPage ? parsedPage : 1;
  const search = searchParams.get('search') ?? '';

  useEffect(() => {
    if (!isValidPage) {
      setSearchParams(
        (prev) => {
          const next = new URLSearchParams(prev);
          next.set('page', '1');
          return next;
        },
        { replace: true },
      );
    }
  }, [isValidPage, setSearchParams]);

  const { characters, info, loading, error } = useCharacters(page, search);

  return (
    <div>
      <h1>Character List</h1>
      {loading && <p>Loading...</p>}
      {error && <p>{error}</p>}
      {!loading && !error && (
        <>
          <p>
            Found {info?.count ?? 0} characters, page {page} of {info?.pages ?? 0}
          </p>
          <ul>
            {characters.map((character) => (
              <li key={character.id}>{character.name}</li>
            ))}
          </ul>
        </>
      )}
      <Outlet />
    </div>
  );
}
