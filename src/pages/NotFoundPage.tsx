import { Link } from 'react-router';

export function NotFoundPage() {
  return (
    <section className="not-found">
      <h1 className="not-found__title">Ошибка 404</h1>
      <p className="not-found__text">Страницы не существует.</p>
      <Link to="/?page=1" className="not-found__link">
        На главную
      </Link>
    </section>
  );
}
