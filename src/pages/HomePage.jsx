// 4. src/pages/HomePage.jsx
import { Link } from "react-router-dom";
import { initialProducts } from "../data/storeData";
import ProductCard from "../components/ProductCard";
import "./HomePage.css";

export default function HomePage({ addToCart }) {
  const featuredProducts = initialProducts.filter((p) => p.featured).slice(0, 8);

  return (
    <div className="page-container home-page">
      <section className="hero-section">
        <div className="hero-content">
          <span className="hero-badge">SHOP.CO · Промокоди SHOP10 / WINTER15 / VIP20</span>
          <h1>СТИЛЬНИЙ ОДЯГ НА КОЖЕН ДЕНЬ</h1>
          <p>
            Обирайте розмір прямо на картці та додавайте товари в кошик: кожен
            розмір зберігається як окрема позиція.
          </p>
          <div className="hero-actions">
            <Link to="/products" className="btn-primary">
              Перейти до каталогу →
            </Link>
            <Link to="/cart" className="btn-secondary">
              Кошик
            </Link>
          </div>
          <div className="hero-stats">
            <div className="stat-card">
              <strong>{initialProducts.length}</strong>
              <span>Моделей у каталозі</span>
            </div>
            <div className="stat-card">
              <strong>До 20%</strong>
              <span>Знижка за промокодом</span>
            </div>
            <div className="stat-card">
              <strong>24–48 год</strong>
              <span>Відправка по Україні</span>
            </div>
          </div>
        </div>

        <div className="hero-panel">
          <div className="hero-panel-card">
            <p className="panel-label">Активні промокоди</p>
            <h2>SHOP10 · WINTER15 · VIP20</h2>
            <ul className="panel-list">
              <li>SHOP10 — мінус 10% у кошику та чекауті</li>
              <li>WINTER15 — мінус 15% на сезонні позиції</li>
              <li>VIP20 — мінус 20% на замовлення</li>
            </ul>
          </div>
        </div>
      </section>

      <div className="brands-strip">
        <span>NIKE</span>
        <span>ADIDAS</span>
        <span>PUMA</span>
        <span>ZARA</span>
        <span>H&amp;M</span>
      </div>

      <section className="home-section">
        <div className="section-head">
          <div>
            <h2>Популярні моделі</h2>
            <p>Оберіть розмір перед додаванням у кошик</p>
          </div>
          <Link to="/products" className="section-link">
            Усі {initialProducts.length} товарів →
          </Link>
        </div>

        <div className="home-products-grid">
          {featuredProducts.map((item) => (
            <ProductCard key={item.id} item={item} addToCart={addToCart} />
          ))}
        </div>
      </section>
    </div>
  );
}
