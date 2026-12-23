import { Link } from "react-router-dom";
import "./ProductCard.css";

function ProductCard({ item, addToCart }) {
  return (
    <div className="product-card">
      <Link to={`/product/${item.id}`} className="product-img">
        <img src={item.img} alt={item.title} />
      </Link>

      <Link to={`/product/${item.id}`} className="product-title">
        {item.title}
      </Link>

      <p className="product-category">Категорія: {item.category}</p>
      <p className="product-sizes">Розміри: {item.sizes.join(", ")}</p>

      <div className="product-bottom">
        <span className="product-price">
          {Number(item.price).toLocaleString("uk-UA")} ₴
        </span>
        <button
          type="button"
          className="product-btn"
          onClick={() => addToCart && addToCart(item)}
        >
          🛒
        </button>
      </div>
    </div>
  );
}

export default ProductCard;
