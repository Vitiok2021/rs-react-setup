import { Link } from 'react-router';
import { useCartStore } from '../stores/useCartStore.ts';

export function CartPage() {
  const items = useCartStore((state) => state.items);
  const removeItem = useCartStore((state) => state.removeItem);
  const updateItem = useCartStore((state) => state.updateQuantity);
  const clearCart = useCartStore((state) => state.clearCart);

  const totalPrice = items.reduce((acc, item) => acc + item.quantity * item.product.price, 0);

  if (items.length === 0)
    return (
      <section className="cart">
        <h1 className="cart__title">Cart is empty...</h1>
        <Link to="/">Back to Catalog</Link>
      </section>
    );

  return (
    <section className="cart">
      <h1 className="cart__title">Cart</h1>
      {items.map((item) => (
        <article className="cart__item" key={item.product.id}>
          <img src={item.product.image} alt={item.product.title} className="cart__image" />
          <h2 className="cart__item-title">{item.product.title}</h2>
          <span className="cart__price">Price: ${item.product.price.toFixed(2)}</span>
          <div className="cart__actions">
            <button
              aria-label="minus"
              type="button"
              onClick={() => updateItem(item.product.id, item.quantity - 1)}
              className="cart__quantity-btn"
            >
              -
            </button>
            <span className="cart__quantity">{item.quantity}</span>
            <button
              aria-label="plus"
              type="button"
              onClick={() => updateItem(item.product.id, item.quantity + 1)}
              className="cart__quantity-btn"
            >
              +
            </button>
          </div>
          <div className="cart__total">${(item.product.price * item.quantity).toFixed(2)}</div>
          <button
            type="button"
            onClick={() => removeItem(item.product.id)}
            className="cart__remove"
          >
            Remove
          </button>
        </article>
      ))}
      <div className="cart__footer">
        <div className="cart__all-price">Total Price: ${totalPrice.toFixed(2)}</div>
        <button type="button" onClick={clearCart} className="cart__clear">
          Clear Cart
        </button>
      </div>
    </section>
  );
}
