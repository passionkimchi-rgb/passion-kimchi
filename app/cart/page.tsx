"use client";

import Link from "next/link";
import { CreditCard, ShoppingBag, Trash2 } from "lucide-react";
import { useState } from "react";
import { startCheckout } from "@/lib/checkout";
import { useCart } from "@/lib/use-cart";

export default function CartPage() {
  const { cart, removeFromCart, updateQuantity, totalPrice } = useCart();
  const [isCheckoutLoading, setIsCheckoutLoading] = useState(false);

  const handleCheckout = async () => {
    setIsCheckoutLoading(true);
    try {
      await startCheckout(cart);
    } catch (err) {
      console.error(err);
      alert("Checkout failed. Please try again.");
    } finally {
      setIsCheckoutLoading(false);
    }
  };

  return (
    <main className="cart-page">
      <header className="cart-header">
        <div className="logo">PASSIONKIMCHI<span>.</span></div>
        <Link className="back-link" href="/">Back to shop</Link>
      </header>

      <section className="cart-content">
        <div className="cart-title">
          <h1>Your Cart</h1>
          <p>Review your items before checkout.</p>
        </div>

        {cart.length === 0 ? (
          <div className="empty-cart">
            <ShoppingBag size={56} color="#ddd" />
            <p>Your cart is empty</p>
            <Link className="btn-secondary" href="/">Shop products</Link>
          </div>
        ) : (
          <div className="cart-grid">
            <div className="cart-items">
              {cart.map((item) => (
                <div key={item.id} className="cart-item">
                  <div className="item-info">
                    <div className="item-emoji">{item.emoji}</div>
                    <div>
                      <h4>{item.name}</h4>
                      <p>${item.price.toLocaleString()}</p>
                    </div>
                  </div>
                  <div className="item-controls">
                    <div className="quantity-controls">
                      <button onClick={() => updateQuantity(item.id, -1)}>-</button>
                      <span>{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.id, 1)}>+</button>
                    </div>
                    <button className="remove-btn" onClick={() => removeFromCart(item.id)}>
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <aside className="cart-summary">
              <div className="summary-card">
                <h3>Order Summary</h3>
                <div className="summary-row">
                  <span>Subtotal</span>
                  <span>${totalPrice.toLocaleString()}</span>
                </div>
                <div className="summary-row">
                  <span>Shipping</span>
                  <span>Calculated at checkout</span>
                </div>
                <div className="summary-total">
                  <span>Total</span>
                  <span>${totalPrice.toLocaleString()}</span>
                </div>
                <button
                  className="checkout-btn"
                  onClick={handleCheckout}
                  disabled={isCheckoutLoading}
                >
                  {isCheckoutLoading ? "Processing..." : (
                    <>
                      <CreditCard size={20} />
                      Checkout Now
                    </>
                  )}
                </button>
              </div>
            </aside>
          </div>
        )}
      </section>

      <style jsx>{`
        .cart-page {
          min-height: 100vh;
          background: var(--bg-light);
          color: var(--text-dark);
        }
        .cart-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 2rem;
          background: white;
          border-bottom: 1px solid #eee;
        }
        .logo {
          font-size: 1.5rem;
          font-weight: 900;
          letter-spacing: -1px;
          color: var(--primary);
        }
        .logo span {
          color: var(--accent);
        }
        .back-link {
          color: var(--text-dark);
          text-decoration: none;
          font-weight: 600;
        }
        .back-link:hover {
          color: var(--accent);
        }
        .cart-content {
          max-width: 1200px;
          margin: 0 auto;
          padding: 3rem 2rem 6rem;
        }
        .cart-title h1 {
          font-size: 2.5rem;
          margin-bottom: 0.5rem;
        }
        .cart-title p {
          color: var(--text-gray);
        }
        .cart-grid {
          display: grid;
          grid-template-columns: 2fr 1fr;
          gap: 2.5rem;
          margin-top: 2.5rem;
        }
        .cart-items {
          background: white;
          border: 1px solid #eee;
          padding: 2rem;
        }
        .cart-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 1.5rem 0;
          border-bottom: 1px solid #f0f0f0;
          gap: 1.5rem;
        }
        .cart-item:last-child {
          border-bottom: none;
        }
        .item-info {
          display: flex;
          gap: 1rem;
          align-items: center;
        }
        .item-emoji {
          font-size: 2rem;
          background: var(--bg-light);
          padding: 1rem;
          border-radius: 8px;
        }
        .item-controls {
          display: flex;
          align-items: center;
          gap: 1rem;
        }
        .quantity-controls {
          display: flex;
          align-items: center;
          gap: 1rem;
          border: 1px solid #eee;
          padding: 4px 12px;
        }
        .quantity-controls button {
          background: none;
          border: none;
          cursor: pointer;
          font-size: 1.2rem;
        }
        .remove-btn {
          color: #999;
          background: none;
          border: none;
          cursor: pointer;
        }
        .remove-btn:hover { color: var(--accent); }
        .cart-summary {
          position: sticky;
          top: 2rem;
          height: fit-content;
        }
        .summary-card {
          background: white;
          border: 1px solid #eee;
          padding: 2rem;
        }
        .summary-card h3 {
          margin-bottom: 1.5rem;
          font-size: 1.4rem;
        }
        .summary-row {
          display: flex;
          justify-content: space-between;
          color: var(--text-gray);
          margin-bottom: 1rem;
          gap: 1rem;
        }
        .summary-total {
          display: flex;
          justify-content: space-between;
          font-size: 1.3rem;
          font-weight: 800;
          margin: 1.5rem 0;
        }
        .checkout-btn {
          width: 100%;
          background: var(--primary);
          color: white;
          padding: 1.2rem;
          border: none;
          font-weight: 700;
          font-size: 1.1rem;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          transition: all 0.3s;
        }
        .checkout-btn:hover { background: var(--accent); }
        .checkout-btn:disabled { opacity: 0.5; cursor: not-allowed; }
        .empty-cart {
          text-align: center;
          background: white;
          border: 1px solid #eee;
          padding: 4rem 2rem;
          margin-top: 2.5rem;
          color: #999;
        }
        .btn-secondary {
          display: inline-block;
          margin-top: 1.5rem;
          background: transparent;
          color: var(--primary);
          padding: 0.9rem 2.5rem;
          text-decoration: none;
          font-weight: 600;
          border: 2px solid var(--primary);
          transition: all 0.3s;
        }
        .btn-secondary:hover {
          background: var(--primary);
          color: white;
        }
        @media (max-width: 960px) {
          .cart-grid {
            grid-template-columns: 1fr;
          }
          .cart-summary {
            position: static;
          }
        }
        @media (max-width: 640px) {
          .cart-item {
            flex-direction: column;
            align-items: flex-start;
          }
          .item-controls {
            width: 100%;
            justify-content: space-between;
          }
        }
      `}</style>
    </main>
  );
}
