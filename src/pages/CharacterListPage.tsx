import { Outlet } from 'react-router';
import { useCharacters } from '../hooks/useCharacters.ts';
import { usePageParam } from '../hooks/usePageParam.ts';
import { CharacterList } from '../components/CharacterList.tsx';
import { Pagination } from '../components/Pagination.tsx';

export function CharacterListPage() {
  const { page, search, setSearchParams } = usePageParam();
  const { characters, info, loading, error } = useCharacters(page, search);

  const handlePageChange = (newPage: number) => {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      next.set('page', String(newPage));
      return next;
    });
  };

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
          <CharacterList characters={characters} />
          {info && <Pagination page={page} pages={info.pages} onPageChange={handlePageChange} />}
        </>
      )}
      <Outlet />
    </div>
  );
}
