import { useEffect } from 'react';
import { useSearchParams } from 'react-router';

export function useCatalogParams() {
  const [searchParams, setSearchParams] = useSearchParams();
  const firstParam = searchParams.get('page');
  const parsedPage = Number(firstParam);
  const page = Number.isInteger(parsedPage) && parsedPage > 0 ? parsedPage : 1;
  const search = searchParams.get('search') ?? '';
  useEffect(() => {
    if (firstParam === String(page)) {
      return;
    }
    const copyParams = new URLSearchParams(searchParams);
    copyParams.set('page', String(page));
    setSearchParams(copyParams, { replace: true });
  }, [firstParam, page, searchParams, setSearchParams]);
  function setPage(nextPage: number) {
    const copyParams = new URLSearchParams(searchParams);
    copyParams.set('page', String(nextPage));
    setSearchParams(copyParams);
  }
  function setSearch(nextSearch: string) {
    const copySearchParams = new URLSearchParams(searchParams);
    copySearchParams.set('page', '1');
    if (nextSearch === '') {
      copySearchParams.delete('search');
    } else {
      copySearchParams.set('search', nextSearch);
    }
    setSearchParams(copySearchParams);
  }
  return { page, search, setSearch, setPage };
}
