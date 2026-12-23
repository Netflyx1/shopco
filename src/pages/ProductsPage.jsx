// 5. src/pages/ProductsPage.jsx
import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { initialProducts } from "../data/storeData";
import ProductCard from "../components/ProductCard";
import "./ProductsPage.css";

const prices = [
  { value: "all", label: "Усі ціни" },
  { value: "under1000", label: "До 1000 грн" },
  { value: "1000to2000", label: "1000–2000 грн" },
  { value: "over2000", label: "Понад 2000 грн" },
];

const sizes = ["all", "S", "M", "L", "XL", "40", "41", "42", "43", "44", "One Size"];

function checkPrice(price, selectedPrice) {
  if (selectedPrice === "under1000") return price < 1000;
  if (selectedPrice === "1000to2000") return price >= 1000 && price <= 2000;
  if (selectedPrice === "over2000") return price > 2000;
  return true;
}

export default function ProductsPage({ addToCart }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedPrice, setSelectedPrice] = useState("all");
  const [selectedSize, setSelectedSize] = useState("all");
  const [selectedSeason, setSelectedSeason] = useState("all");
  const [sortBy, setSortBy] = useState("default");
  const [search, setSearch] = useState(searchParams.get("search") || "");

  useEffect(() => {
    setSearch(searchParams.get("search") || "");
  }, [searchParams]);

  const categories = ["all", ...new Set(initialProducts.map((p) => p.category))];
  const seasons = [
    "all",
    ...new Set(initialProducts.map((p) => p.characteristics?.season).filter(Boolean)),
  ];

  const finalProducts = initialProducts
    .filter((item) => {
      const byCategory = selectedCategory === "all" || item.category === selectedCategory;
      const byPrice = checkPrice(item.price, selectedPrice);
      const bySize = selectedSize === "all" || item.sizes.includes(selectedSize);
      const bySeason =
        selectedSeason === "all" || item.characteristics?.season === selectedSeason;
      const q = search.trim().toLowerCase();
      const bySearch =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q);
      return byCategory && byPrice && bySize && bySeason && bySearch;
    })
    .sort((a, b) => {
      if (sortBy === "price-asc") return a.price - b.price;
      if (sortBy === "price-desc") return b.price - a.price;
      if (sortBy === "title-asc") return a.title.localeCompare(b.title, "uk");
      return 0;
    });

  function resetFilters() {
    setSelectedCategory("all");
    setSelectedPrice("all");
    setSelectedSize("all");
    setSelectedSeason("all");
    setSortBy("default");
    setSearch("");
    setSearchParams({});
  }

  return (
    <div className="page-container products-page">
      <section className="catalog-banner">
        <div>
          <span className="catalog-badge">Каталог SHOP.CO</span>
          <h1>ТОВАРИ</h1>
          <p>Фільтри за категорією, ціною, розміром, сезоном та сортуванням.</p>
        </div>
        <div className="catalog-counter">
          <span>Знайдено</span>
          <strong>{finalProducts.length}</strong>
        </div>
      </section>

      <div className="toolbar">
        <div className="toolbar-top">
          <input
            type="text"
            className="search-input"
            placeholder="Пошук за назвою або описом..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <div className="select-filters">
            <select
              className="filter-select"
              value={selectedPrice}
              onChange={(e) => setSelectedPrice(e.target.value)}
            >
              {prices.map((p) => (
                <option key={p.value} value={p.value}>
                  {p.label}
                </option>
              ))}
            </select>
            <select
              className="filter-select"
              value={selectedSize}
              onChange={(e) => setSelectedSize(e.target.value)}
            >
              {sizes.map((s) => (
                <option key={s} value={s}>
                  {s === "all" ? "Усі розміри" : `Розмір ${s}`}
                </option>
              ))}
            </select>
            <select
              className="filter-select"
              value={selectedSeason}
              onChange={(e) => setSelectedSeason(e.target.value)}
            >
              {seasons.map((s) => (
                <option key={s} value={s}>
                  {s === "all" ? "Усі сезони" : s}
                </option>
              ))}
            </select>
            <select
              className="filter-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="default">За замовчуванням</option>
              <option value="price-asc">Ціна: від дешевших</option>
              <option value="price-desc">Ціна: від дорожчих</option>
              <option value="title-asc">Назва: А–Я</option>
            </select>
            <button type="button" className="reset-btn" onClick={resetFilters}>
              Скинути
            </button>
          </div>
        </div>

        <div className="category-pills">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              className={selectedCategory === cat ? "active" : ""}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat === "all" ? "Усі категорії" : cat}
            </button>
          ))}
        </div>
      </div>

      {finalProducts.length === 0 ? (
        <div className="empty-state">
          <h2>Товарів не знайдено</h2>
          <button type="button" className="reset-btn" onClick={resetFilters}>
            Скинути фільтри
          </button>
        </div>
      ) : (
        <div className="products-grid">
          {finalProducts.map((item) => (
            <ProductCard key={item.id} item={item} addToCart={addToCart} />
          ))}
        </div>
      )}
    </div>
  );
}
