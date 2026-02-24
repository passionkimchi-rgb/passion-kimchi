"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingCart, Phone, Mail, MapPin, X, Trash2, CreditCard, ShoppingBag } from "lucide-react";
import { loadStripe } from "@stripe/stripe-js";

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!);

export default function Home() {
  const [cart, setCart] = useState<any[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutLoading, setIsCheckoutLoading] = useState(false);

  const products = [
    { id: 1, name: "Traditional Napa Cabbage", desc: "Our signature kimchi made with premium napa cabbage and traditional family recipe.", price: 25000, emoji: "🥬" },
    { id: 2, name: "Radish Kimchi", desc: "Crunchy and refreshing cubed radish kimchi with perfect spice balance.", price: 22000, emoji: "🌶️" },
    { id: 3, name: "Cucumber Kimchi", desc: "Light and crispy summer kimchi with fresh cucumber and aromatic spices.", price: 20000, emoji: "🥒" },
    { id: 4, name: "White Kimchi", desc: "Mild and refreshing non-spicy kimchi with savory broth.", price: 28000, emoji: "🍃" },
    { id: 5, name: "Green Onion Kimchi", desc: "Savory green onion kimchi with rich umami flavor.", price: 18000, emoji: "🌿" },
    { id: 6, name: "Premium Gift Set", desc: "Curated selection of 5 kimchi varieties in elegant packaging.", price: 95000, emoji: "🥗" },
  ];

  const addToCart = (product: any) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (id: number) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const updateQuantity = (id: number, delta: number) => {
    setCart((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, quantity: Math.max(1, item.quantity + delta) } : item
      )
    );
  };

  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleCheckout = async () => {
    setIsCheckoutLoading(true);
    try {
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: cart.map(item => ({
            name: item.name,
            priceAmount: item.price,
            quantity: item.quantity,
            image: "https://passionkimchi.com/placeholder.jpg"
          }))
        }),
      });

      const session = await response.json();
      const stripeObj = (await stripePromise) as any;
      if (session.id && stripeObj) {
        const { error } = await stripeObj.redirectToCheckout({ sessionId: session.id });
        if (error) {
          console.error(error);
          alert(error.message);
        }
      }
    } catch (err) {
      console.error(err);
      alert("Checkout failed. Please try again.");
    } finally {
      setIsCheckoutLoading(false);
    }
  };

  return (
    <main>
      <header>
        <nav>
          <div className="logo">KIMCHI<span>.</span></div>
          <ul className="nav-links">
            <li><a href="#home">Home</a></li>
            <li><a href="#products">Products</a></li>
            <li><a href="#story">Story</a></li>
            <li><a href="#contact">Order</a></li>
          </ul>
          <button className="cart-trigger" onClick={() => setIsCartOpen(true)}>
            <ShoppingCart size={24} />
            {cart.length > 0 && <span className="cart-count">{cart.reduce((a, b) => a + b.quantity, 0)}</span>}
          </button>
        </nav>
      </header>

      {/* Cart Drawer */}
      <AnimatePresence>
        {isCartOpen && (
          <>
            <motion.div
              className="cart-overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCartOpen(false)}
            />
            <motion.div
              className="cart-drawer"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
            >
              <div className="cart-header">
                <h3>Your Cart</h3>
                <button onClick={() => setIsCartOpen(false)}><X size={24} /></button>
              </div>

              <div className="cart-items">
                {cart.length === 0 ? (
                  <div className="empty-cart">
                    <ShoppingBag size={48} color="#ddd" />
                    <p>Your cart is empty</p>
                  </div>
                ) : (
                  cart.map((item) => (
                    <div key={item.id} className="cart-item">
                      <div className="item-info">
                        <div className="item-emoji">{item.emoji}</div>
                        <div>
                          <h4>{item.name}</h4>
                          <p>₩{item.price.toLocaleString()}</p>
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
                  ))
                )}
              </div>

              {cart.length > 0 && (
                <div className="cart-footer">
                  <div className="cart-total">
                    <span>Total</span>
                    <span>₩{totalPrice.toLocaleString()}</span>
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
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <section id="home" className="hero">
        <div className="hero-content">
          <motion.div
            className="hero-text"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1>Pure taste of <span className="highlight">Korean Tradition</span></h1>
            <p>Handcrafted kimchi made with 100% organic ingredients. Experience authentic flavors passed down through three generations.</p>
            <div className="hero-buttons">
              <a href="#products" className="btn-primary">Shop Collection</a>
              <a href="#story" className="btn-secondary">Our Story</a>
            </div>
          </motion.div>
          <motion.div
            className="hero-image"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
          >
            🥬
          </motion.div>
        </div>
      </section>

      <div className="stats">
        <div className="stats-grid">
          {[
            { label: "Organic Ingredients", value: "100%" },
            { label: "Generations of Expertise", value: "3" },
            { label: "Happy Customers", value: "2,500+" },
            { label: "Artificial Additives", value: "0" },
          ].map((stat, i) => (
            <motion.div
              key={i}
              className="stat-item"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
            >
              <div className="stat-number">{stat.value}</div>
              <div className="stat-label">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>

      <section id="products" className="section">
        <div className="section-header">
          <div className="section-label">PRODUCTS</div>
          <h2 className="section-title">Our Kimchi Collection</h2>
          <p className="section-description">Each variety is carefully crafted using traditional methods and the finest Korean ingredients.</p>
        </div>

        <div className="products-grid">
          {products.map((product) => (
            <motion.div
              key={product.id}
              className="product-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
            >
              <div className="product-image">{product.emoji}</div>
              <div className="product-info">
                <h3 className="product-name">{product.name}</h3>
                <p className="product-description">{product.desc}</p>
                <div className="product-footer">
                  <span className="product-price">₩{product.price.toLocaleString()}</span>
                  <button className="add-to-cart" onClick={() => addToCart(product)}>Add to Cart</button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section id="story" className="section story-section">
        <div className="story-content">
          <div className="story-text">
            <h3>Passed Down Through Generations</h3>
            <p>Our story begins in a small village in Korea, where our founder first learned the art of kimchi from her grandmother. For over 60 years, we've preserved the same traditional fermentation methods that make our kimchi truly special.</p>
          </div>
          <div className="story-image">🏺</div>
        </div>
      </section>

      <section id="contact" className="section">
        <div className="contact-grid">
          <div className="contact-info">
            <h3>Get in Touch</h3>
            <div className="contact-details">
              <div className="contact-item">
                <Phone className="contact-icon" size={20} />
                <span className="contact-text">+82 2-1234-5678</span>
              </div>
              <div className="contact-item">
                <Mail className="contact-icon" size={20} />
                <span className="contact-text">hello@passionkimchi.com</span>
              </div>
            </div>
          </div>
          <div className="contact-form">
            <form action="#" method="POST" onSubmit={(e) => e.preventDefault()}>
              <div className="form-group">
                <label>Name</label>
                <input type="text" required />
              </div>
              <div className="form-group">
                <label>Email</label>
                <input type="email" required />
              </div>
              <button type="submit" className="submit-button">Send Message</button>
            </form>
          </div>
        </div>
      </section>

      <footer>
        <div className="footer-bottom">
          <p>&copy; 2026 Passion Kimchi. All rights reserved.</p>
        </div>
      </footer>

      <style jsx>{`
        .cart-trigger {
          background: none;
          border: none;
          cursor: pointer;
          position: relative;
          color: var(--primary);
        }
        .cart-count {
          position: absolute;
          top: -8px;
          right: -8px;
          background: var(--accent);
          color: white;
          font-size: 0.7rem;
          font-weight: 700;
          padding: 2px 6px;
          border-radius: 10px;
        }
        .cart-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0,0,0,0.5);
          z-index: 2000;
          backdrop-filter: blur(4px);
        }
        .cart-drawer {
          position: fixed;
          top: 0;
          right: 0;
          bottom: 0;
          width: 400px;
          background: white;
          z-index: 2001;
          padding: 2rem;
          display: flex;
          flex-direction: column;
        }
        @media (max-width: 480px) {
          .cart-drawer { width: 100%; }
        }
        .cart-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 2rem;
        }
        .cart-items {
          flex: 1;
          overflow-y: auto;
        }
        .empty-cart {
          text-align: center;
          padding-top: 4rem;
          color: #999;
        }
        .cart-item {
          display: flex;
          flex-direction: column;
          gap: 1rem;
          padding: 1.5rem 0;
          border-bottom: 1px solid #eee;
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
          justify-content: space-between;
          align-items: center;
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
        .cart-footer {
          padding-top: 2rem;
          border-top: 2px solid #eee;
        }
        .cart-total {
          display: flex;
          justify-content: space-between;
          font-size: 1.4rem;
          font-weight: 800;
          margin-bottom: 2rem;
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
      `}</style>
    </main>
  );
}
