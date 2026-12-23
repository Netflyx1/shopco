import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import "./Navbar.css";

function Navbar({ cartCount = 0 }) {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

  function handleSearchSubmit(e) {
    e.preventDefault();
    const query = searchQuery.trim();
    if (!query) return;

    navigate(`/products?search=${encodeURIComponent(query)}`);
    setIsSearchOpen(false);
    setSearchQuery("");
  }

  return (
    <header className="header">
      <Link to="/" className="logo">
        SHOP.CO
      </Link>

      <nav className="nav">
        <NavLink to="/" end>
          Головна
        </NavLink>
        <NavLink to="/products">Товари</NavLink>
        <NavLink to="/about">Про нас</NavLink>
        <NavLink to="/contacts">Контакти</NavLink>
      </nav>

      <div className="header-icons">
        <div className="header-search-wrap">
          <button
            type="button"
            className="header-icon-btn"
            onClick={() => setIsSearchOpen((prev) => !prev)}
            aria-label="Пошук"
          >
            🔍
          </button>

          {isSearchOpen && (
            <form className="header-search-form" onSubmit={handleSearchSubmit}>
              <input
                type="text"
                placeholder="Пошук товарів..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                autoFocus
              />
              <button type="submit">Знайти</button>
            </form>
          )}
        </div>

        <Link
          to="/contacts"
          className="header-icon-btn"
          aria-label="Контакти"
        >
          👤
        </Link>

        <Link to="/cart" className="cart-btn">
          🛒 <span className="cart-badge">{cartCount}</span>
        </Link>
      </div>
    </header>
  );
}

export default Navbar;
