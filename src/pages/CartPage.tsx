import { Link } from 'react-router';
import { useCartStore } from '../stores/useCartStore.ts';
import { CartItem } from '../components/CartItem.tsx';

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
        <CartItem key={item.product.id} item={item} onRemove={removeItem} onUpdate={updateItem} />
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
