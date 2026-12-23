// 2. src/components/ProductCard.jsx
import { useState } from "react";
import { Link } from "react-router-dom";
import Swal from "sweetalert2";

export default function ProductCard({ item, addToCart }) {
  const sizes = Array.isArray(item?.sizes) ? item.sizes : [];
  const [selectedSize, setSelectedSize] = useState(
    sizes.length === 1 ? sizes[0] : ""
  );

  if (!item) return null;

  function handleAddToCart() {
    if (!selectedSize) {
      Swal.fire({
        icon: "warning",
        title: "Оберіть розмір",
        text: "Перед додаванням у кошик оберіть розмір.",
        confirmButtonColor: "#0b0b0c",
      });
      return;
    }

    if (typeof addToCart === "function") {
      addToCart(item.id, selectedSize);
    }

    Swal.fire({
      toast: true,
      position: "top-end",
      icon: "success",
      title: `${item.title} (${selectedSize}) у кошику`,
      showConfirmButton: false,
      timer: 1300,
    });
  }

  return (
    <article className="product-card">
      <Link to={`/products/${item.id}`} className="product-img-link">
        <img src={item.img} alt={item.title} />
      </Link>

      <div className="product-body">
        <span className="product-category">КАТЕГОРІЯ: {item.category}</span>

        <h3 className="product-title">
          <Link to={`/products/${item.id}`}>{item.title}</Link>
        </h3>

        <div className="product-sizes-line">
          <span>Розміри:</span>
          <div className="size-picker">
            {sizes.map((size) => (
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

        <div className="product-footer">
          <strong className="product-price">
            {Number(item.price || 0).toLocaleString("uk-UA")} ₴
          </strong>

          <button
            type="button"
            className="cart-icon-btn"
            onClick={handleAddToCart}
            aria-label={`Додати ${item.title} у кошик`}
          >
            🛒
            {selectedSize && <span className="cart-btn-size">{selectedSize}</span>}
          </button>
        </div>
      </div>
    </article>
  );
}
