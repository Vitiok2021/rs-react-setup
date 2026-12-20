import { useCatalogParams } from '../hooks/useCatalogParams';
import { Pagination } from '../components/Pagination';
import { useCharacters } from '../hooks/useCharacters';
import { SearchForm } from '../components/SearchForm';
export function CatalogPage() {
  const { page, search, setPage, setSearch } = useCatalogParams();
  const { characterList, totalPages, isLoading, error } = useCharacters(page, search);
  return (
    <section className="catalog-page">
      <h1 className="catalog-page__title">Character Catalog</h1>
      <SearchForm key={search} initialValue={search} onSearch={setSearch} />
      {isLoading ? (
        <p>Loading characters...</p>
      ) : error ? (
        <p>{error}</p>
      ) : (
        <>
          <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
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
