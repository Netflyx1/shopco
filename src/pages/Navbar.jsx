import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import "./Navbar.css";

export default function Navbar({ cartCount = 0 }) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  function onSubmit(e) {
    e.preventDefault();
    const q = query.trim();
    if (!q) return;
    navigate(`/products?search=${encodeURIComponent(q)}`);
    setSearchOpen(false);
    setQuery("");
  }

  return (
    <header className="shop-header">
      <Link to="/" className="shop-logo">SHOP.CO</Link>

      <nav className="shop-nav">
        <NavLink to="/" end>Главная</NavLink>
        <NavLink to="/products">Товары</NavLink>
        <NavLink to="/about">О нас</NavLink>
        <NavLink to="/contacts">Контакты</NavLink>
      </nav>

      <div className="shop-header-icons">
        <div className="shop-search-wrap">
          <button
            type="button"
            className="shop-icon-btn"
            onClick={() => setSearchOpen((v) => !v)}
            aria-label="Поиск"
          >
            🔍
          </button>
          {searchOpen && (
            <form className="shop-search-form" onSubmit={onSubmit}>
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Поиск товаров..."
                autoFocus
              />
              <button type="submit">Найти</button>
            </form>
          )}
        </div>
        <Link to="/contacts" className="shop-icon-btn" aria-label="Контакты">👤</Link>
        <Link to="/cart" className="shop-cart-btn">
          🛒 <span className="shop-cart-badge">{cartCount}</span>
        </Link>
      </div>
    </header>
  );
}
