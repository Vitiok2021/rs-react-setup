import { Link, Outlet, useLocation } from 'react-router';
import { useCatalogParams } from '../hooks/useCatalogParams';
import { Pagination } from '../components/Pagination';
import { useCharacters } from '../hooks/useCharacters';
import { SearchForm } from '../components/SearchForm';
export function CatalogPage() {
  const { page, search, setPage, setSearch } = useCatalogParams();
  const location = useLocation();
  const { characterList, totalPages, isLoading, error } = useCharacters(page, search);
  return (
    <section className="catalog-page">
      <h1 className="catalog-page__title">Character Catalog</h1>
      <SearchForm key={search} initialValue={search} onSearch={setSearch} />
      <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
      <div className="catalog-layout">
        <div>
          {isLoading ? (
            <p>Loading characters...</p>
          ) : error ? (
            <p>{error}</p>
          ) : (
            <ul className="catalog-list">
              {characterList.map((el) => (
                <li key={el.id} className="character-card">
                  <Link
                    to={'/character/' + el.id + location.search}
                    className="character-card__link"
                  >
                    <img src={el.image} alt={el.name} />
                    <div className="character-card__body">
                      <h2 className="character-card__name">{el.name}</h2>
                      <p className="character-card__meta">
                        Status: {el.status} Species: {el.species}
                      </p>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
        <div>
          <Outlet />
        </div>
      </div>
    </section>
  );
}
