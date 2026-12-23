// 6. src/pages/ProductDetails.jsx
import { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import Swal from "sweetalert2";
import { initialProducts } from "../data/storeData";
import "./ProductDetails.css";

export default function ProductDetails({ addToCart }) {
  const { id } = useParams();
  const product = initialProducts.find((item) => String(item.id) === String(id));
  const [selectedSize, setSelectedSize] = useState("");

  useEffect(() => {
    setSelectedSize("");
  }, [id]);

  if (!product) {
    return (
      <div className="product-details-empty">
        <h2>Товар не знайдено</h2>
        <Link to="/products" className="back-link">
          ← Повернутися до каталогу
        </Link>
      </div>
    );
  }

  function handleAdd() {
    if (!selectedSize) {
      Swal.fire({
        icon: "warning",
        title: "Оберіть розмір",
        text: "Додавання заблоковано, доки не обрано розмір.",
        confirmButtonColor: "#0b0b0c",
      });
      return;
    }

    if (typeof addToCart === "function") {
      addToCart(product.id, selectedSize);
    }

    Swal.fire({
      toast: true,
      position: "top-end",
      icon: "success",
      title: `${product.title} (${selectedSize}) додано`,
      showConfirmButton: false,
      timer: 1300,
    });
  }

  const ch = product.characteristics || {};

  return (
    <div className="product-details">
      <Link to="/products" className="back-link">
        ← Назад до товарів
      </Link>

      <div className="product-details-content">
        <img src={product.img} alt={product.title} />

        <div className="product-details-info">
          <p className="details-category">Категорія: {product.category}</p>
          <h1>{product.title}</h1>
          <p className="details-price">{Number(product.price || 0).toLocaleString("uk-UA")} грн</p>
          <p className="details-description">{product.description}</p>

          <div className="details-sizes">
            <strong>Розмір (обов'язково):</strong>
            <div className="size-picker">
              {(product.sizes || []).map((size) => (
                <button
                  key={size}
                  type="button"
                  className={`size-btn ${selectedSize === size ? "active" : ""}`}
                  onClick={() => setSelectedSize(size)}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <button type="button" className="add-to-cart-btn" onClick={handleAdd}>
            {selectedSize ? `До кошика (${selectedSize})` : "Оберіть розмір"}
          </button>

          <h3>Характеристики</h3>
          <ul className="details-characteristics">
            <li>Матеріал: {ch.material || "—"}</li>
            <li>Колір: {ch.color || "—"}</li>
            <li>Сезон: {ch.season || "—"}</li>
            <li>Стиль: {ch.style || "—"}</li>
            <li>Країна: {ch.country || "—"}</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
