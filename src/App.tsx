import { Route, Routes } from 'react-router';
import { Layout } from './components/Layout.tsx';
import { CatalogPage } from './pages/CatalogPage.tsx';
import { CartPage } from './pages/CartPage.tsx';

/**
 * Placeholder starting point.
 *
 * This is a coaching starter, not a finished app. Do NOT ask the AI to build the
 * whole Mini-shop here — read docs/TASK.md, plan the approach with your assistant, and
 * build it in small, understood steps. Replace this component as you go, and
 * record each decision in CHANGELOG.md.
 */
export function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<CatalogPage />} />
        <Route path="cart" element={<CartPage />} />
      </Route>
    </Routes>
  );
}
