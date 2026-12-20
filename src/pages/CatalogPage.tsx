import { useSearchParams } from 'react-router';
import { Pagination } from '../components/Pagination';
import { useCharacters } from '../hooks/useCharacters';

export function CatalogPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const firstParam = searchParams.get('page');
  const parsedPage = Number(firstParam);
  const page = Number.isInteger(parsedPage) && parsedPage > 0 ? parsedPage : 1;

  const { characterList, totalPages, isLoading, error } = useCharacters(page);

  return (
    <section className="catalog-page">
      <h1 className="catalog-page__title">Каталог персонажей</h1>

      <Pagination
        page={page}
        totalPages={totalPages}
        onPageChange={(nextPage) => setSearchParams({ page: String(nextPage) })}
      />

      {isLoading ? (
        <p>Идет загрузка персонажей</p>
      ) : error ? (
        <p>{error}</p>
      ) : (
        <ul>
          {characterList.map((el) => (
            <li key={el.id}>{el.name}</li>
          ))}
        </ul>
      )}
    </section>
  );
}
