import { NavLink, Outlet } from 'react-router';
import { useTheme } from '../context/ThemeContext.tsx';
import { useCartStore } from '../stores/useCartStore.ts';

export function Layout() {
  const { theme, toggleTheme } = useTheme();
  const items = useCartStore((state) => state.items);
  const totalCount = items.reduce((acc, item) => acc + item.quantity, 0);
  const totalPrice = items.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  return (
    <>
      <header className="header">
        <nav className="header__nav">
          <NavLink to="/" end>
            Catalog
          </NavLink>
          <NavLink to="/cart">Cart</NavLink>
        </nav>
        <div className="header__cart-summary">
          Quantity: {totalCount} / Total Price: ${totalPrice.toFixed(2)}
        </div>
        <button type="button" onClick={toggleTheme} className="header__button">
          {theme === 'dark' ? 'Light Theme' : 'Dark Theme'}
        </button>
      </header>
      <main className="main">
        <Outlet />
      </main>
    </>
  );
}
