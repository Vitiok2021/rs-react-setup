import { useSearchParams } from 'react-router';
import { Pagination } from '../components/Pagination';
import { useCharacters } from '../hooks/useCharacters';
import { useEffect } from 'react';

export function CatalogPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const firstParam = searchParams.get('page');
  const parsedPage = Number(firstParam);
  const page = Number.isInteger(parsedPage) && parsedPage > 0 ? parsedPage : 1;

  useEffect(() => {
    if (firstParam === String(page)) {
      return;
    }
    const copyParams = new URLSearchParams(searchParams);
    copyParams.set('page', String(page));
    setSearchParams(copyParams, { replace: true });
  }, [firstParam, page, searchParams, setSearchParams]);

  const { characterList, totalPages, isLoading, error } = useCharacters(page);

  return (
    <section className="catalog-page">
      <h1 className="catalog-page__title">Character Catalog</h1>

      {isLoading ? (
        <p>Loading characters...</p>
      ) : error ? (
        <p>{error}</p>
      ) : (
        <>
          <Pagination
            page={page}
            totalPages={totalPages}
            onPageChange={(nextPage) => setSearchParams({ page: String(nextPage) })}
          />

          <ul>
            {characterList.map((el) => (
              <li key={el.id}>{el.name}</li>
            ))}
          </ul>
        </>
      )}
    </section>
  );
}
