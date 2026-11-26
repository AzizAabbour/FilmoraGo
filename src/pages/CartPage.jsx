import { useState } from 'react';
import { Link } from 'react-router-dom';
import { TrashIcon, MinusIcon, PlusIcon, CheckCircledIcon } from '@radix-ui/react-icons';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { EmptyState } from '../components/ui/EmptyState';
import { getVintagePosterFallback } from '../utils/posterFallback';
import './CartPage.css';

export function CartPage() {
  const { items, updateQuantity, removeFromCart, clearCart, subtotal, tax, total } = useCart();
  const { showToast } = useToast();
  const [checkedOut, setCheckedOut] = useState(false);

  const handleCheckout = (e) => {
    e.preventDefault();
    clearCart();
    setCheckedOut(true);
    showToast('Order Confirmed', 'Your classic cinema collection is being prepared.');
  };

  if (checkedOut) {
    return (
      <div className="container rf-cart-page animate-fade-in">
        <div className="rf-checkout-success">
          <CheckCircledIcon width={48} height={48} className="rf-success-icon" />
          <h1>Thank You for Your Order</h1>
          <p>
            Your restored classic editions have been reserved in our vault. A confirmation
            dispatch has been prepared.
          </p>
          <Link to="/catalog" className="btn btn-primary">
            Continue Exploring
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container rf-cart-page animate-fade-in">
      <div className="section-header">
        <div>
          <h1 className="section-title">Shopping Cart</h1>
          <p className="section-subtitle">Review your selected collector editions</p>
        </div>
        {items.length > 0 && (
          <button type="button" className="btn btn-secondary btn-sm" onClick={clearCart}>
            Clear Cart
          </button>
        )}
      </div>

      {items.length === 0 ? (
        <EmptyState
          title="Your Cart is Empty"
          description="Explore our classic cinema catalog to add restored 4K editions to your collection."
          action={
            <Link to="/catalog" className="btn btn-primary">
              Browse Catalog
            </Link>
          }
        />
      ) : (
        <div className="rf-cart-layout">
          <div className="rf-cart-items">
            {items.map((item) => (
              <div key={item.id} className="rf-cart-item">
                <img
                  src={item.poster}
                  alt={item.title}
                  className="rf-cart-thumb"
                  onError={(e) => {
                    e.currentTarget.src = getVintagePosterFallback(item.title, item.year);
                  }}
                />
                <div className="rf-cart-item-info">
                  <Link to={`/movie/${item.id}`} className="rf-cart-item-title">
                    {item.title}
                  </Link>
                  <span className="rf-cart-item-meta">
                    {item.year} • {item.genres?.[0] || 'Classic'}
                  </span>
                  <span className="rf-cart-item-price">${item.price.toFixed(2)}</span>
                </div>

                <div className="rf-cart-qty">
                  <button
                    type="button"
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    aria-label="Decrease quantity"
                  >
                    <MinusIcon width={14} height={14} />
                  </button>
                  <span>{item.quantity}</span>
                  <button
                    type="button"
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    aria-label="Increase quantity"
                  >
                    <PlusIcon width={14} height={14} />
                  </button>
                </div>

                <button
                  type="button"
                  className="rf-cart-remove"
                  onClick={() => removeFromCart(item.id)}
                  aria-label={`Remove ${item.title}`}
                >
                  <TrashIcon width={18} height={18} />
                </button>
              </div>
            ))}
          </div>

          <form className="rf-cart-summary" onSubmit={handleCheckout}>
            <h2>Order Summary</h2>
            <div className="rf-summary-row">
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="rf-summary-row">
              <span>Estimated Tax (8%)</span>
              <span>${tax.toFixed(2)}</span>
            </div>
            <div className="rf-summary-row total">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>
            <button type="submit" className="btn btn-primary rf-checkout-btn">
              Complete Checkout
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
