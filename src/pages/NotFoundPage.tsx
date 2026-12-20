import { Link } from 'react-router';

export function NotFoundPage() {
  return (
    <section className="not-found">
      <h1 className="not-found__title">Error 404</h1>
      <p className="not-found__text">This page does not exist.</p>
      <Link to="/?page=1" className="not-found__link">
        Back to Home
      </Link>
    </section>
  );
}
