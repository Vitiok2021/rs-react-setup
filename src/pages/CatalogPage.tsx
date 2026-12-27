import { useEffect } from 'react';
import { useProductsStore } from '../stores/useProductsStore.ts';
import { useCartStore } from '../stores/useCartStore.ts';

export function CatalogPage() {
  const products = useProductsStore((state) => state.products);
  const isLoading = useProductsStore((state) => state.isLoading);
  const error = useProductsStore((state) => state.error);
  const loadProducts = useProductsStore((state) => state.loadProducts);

  const addProduct = useCartStore((state) => state.addItem);

  useEffect(() => {
    loadProducts();
  }, [loadProducts]);
  if (isLoading) return <p>Products are loading...</p>;
  if (error) return <p>{error}</p>;

  return (
    <section className="catalog">
      <h1 className="catalog__title">Catalog</h1>
      <div className="catalog__grid">
        {products.map((product) => (
          <article key={product.id} className="catalog__card">
            <img src={product.image} alt={product.title} className="catalog__image" />
            <h2 className="catalog__card-title">{product.title}</h2>
            <span className="catalog__price">$ {product.price.toFixed(2)}</span>
            <button
              type="button"
              className="catalog__button"
              onClick={() => {
                addProduct(product);
              }}
            >
              Add to Cart
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}
