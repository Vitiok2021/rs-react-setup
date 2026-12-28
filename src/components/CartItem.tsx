import type { CartItem as CartItemData } from '../stores/useCartStore.ts';

export interface CartItemProps {
  item: CartItemData;
  onUpdate: (id: number, quantity: number) => void;
  onRemove: (id: number) => void;
}

export function CartItem({ item, onUpdate, onRemove }: CartItemProps) {
  return (
    <article className="cart__item">
      <img src={item.product.image} alt={item.product.title} className="cart__image" />
      <h2 className="cart__item-title">{item.product.title}</h2>
      <span className="cart__price">Price: ${item.product.price.toFixed(2)}</span>
      <div className="cart__actions">
        <button
          aria-label="minus"
          type="button"
          onClick={() => onUpdate(item.product.id, item.quantity - 1)}
          className="cart__quantity-btn"
        >
          -
        </button>
        <span className="cart__quantity">{item.quantity}</span>
        <button
          aria-label="plus"
          type="button"
          onClick={() => onUpdate(item.product.id, item.quantity + 1)}
          className="cart__quantity-btn"
        >
          +
        </button>
      </div>
      <div className="cart__total">${(item.product.price * item.quantity).toFixed(2)}</div>
      <button type="button" onClick={() => onRemove(item.product.id)} className="cart__remove">
        Remove
      </button>
    </article>
  );
}
