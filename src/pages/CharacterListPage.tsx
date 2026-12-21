import { useEffect } from 'react';
import { Outlet, useSearchParams } from 'react-router';

export function CharacterListPage() {
  const [searchParams, setSearchParams] = useSearchParams();

  useEffect(() => {
    const raw = searchParams.get('page');
    const isValid = raw !== null && /^\d+$/u.test(raw) && Number(raw) >= 1;
    if (!isValid) {
      const next = new URLSearchParams(searchParams);
      next.set('page', '1');
      setSearchParams(next, { replace: true });
    }
  }, [searchParams, setSearchParams]);

  return (
    <div>
      <h1>Character List</h1>
      <p>List will be here</p>
      <Outlet />
    </div>
  );
}
