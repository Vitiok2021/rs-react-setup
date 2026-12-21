import { NavLink, Outlet } from 'react-router';

export function Layout() {
  return (
    <div className="layout">
      <header className="header">
        <nav className="header__nav">
          <NavLink to="/?page=1" className="header__link" end>
            Catalog
          </NavLink>
          <NavLink to="/about" className="header__link">
            About the Author
          </NavLink>
        </nav>
      </header>
      <main className="main">
        <Outlet />
      </main>
    </div>
  );
}
