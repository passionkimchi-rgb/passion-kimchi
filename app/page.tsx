"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ShoppingCart, Phone, Mail } from "lucide-react";
import { useCart } from "@/lib/use-cart";

export default function Home() {
  const { addToCart, itemCount } = useCart();

  const products = [
    { id: 1, name: "Traditional Napa Cabbage", desc: "Our signature kimchi made with premium napa cabbage and traditional family recipe.", price: 25, emoji: "🥬" },
    { id: 2, name: "Radish Kimchi", desc: "Crunchy and refreshing cubed radish kimchi with perfect spice balance.", price: 22, emoji: "🌶️" },
    { id: 3, name: "Cucumber Kimchi", desc: "Light and crispy summer kimchi with fresh cucumber and aromatic spices.", price: 20, emoji: "🥒" },
    { id: 4, name: "White Kimchi", desc: "Mild and refreshing non-spicy kimchi with savory broth.", price: 28, emoji: "🍃" },
    { id: 5, name: "Green Onion Kimchi", desc: "Savory green onion kimchi with rich umami flavor.", price: 18, emoji: "🌿" },
    { id: 6, name: "Premium Gift Set", desc: "Curated selection of 5 kimchi varieties in elegant packaging.", price: 95, emoji: "🥗" },
  ];

  return (
    <main>
      <header>
        <nav>
          <div className="logo">PASSIONKIMCHI<span>.</span></div>
          <ul className="nav-links">
            <li><a href="#home">Home</a></li>
            <li><a href="#products">Products</a></li>
            <li><a href="#story">Story</a></li>
            <li><a href="#contact">Order</a></li>
          </ul>
          <Link className="cart-trigger" href="/cart">
            <ShoppingCart size={24} />
            {itemCount > 0 && <span className="cart-count">{itemCount}</span>}
          </Link>
        </nav>
      </header>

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
                  <span className="product-price">${product.price.toLocaleString()}</span>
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
          display: inline-flex;
          align-items: center;
          background: none;
          border: none;
          cursor: pointer;
          position: relative;
          color: var(--primary);
          text-decoration: none;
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
      `}</style>
    </main>
  );
}
