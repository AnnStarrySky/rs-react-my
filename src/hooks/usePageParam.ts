import { useEffect } from 'react';
import { useSearchParams } from 'react-router';

export function usePageParam() {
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

  return { page, search, setSearchParams };
}
