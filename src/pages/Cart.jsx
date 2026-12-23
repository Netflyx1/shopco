// 7. src/pages/Cart.jsx
import { useState } from "react";
import { Link } from "react-router-dom";
import { initialProducts, PROMO_CODES } from "../data/storeData";
import "./Cart.css";

export default function Cart({
  cart = [],
  updateQuantity,
  removeItem,
  promoCode,
  setPromoCode,
  discountPercent,
  setDiscountPercent,
}) {
  const [promoInput, setPromoInput] = useState(promoCode || "");
  const [promoError, setPromoError] = useState("");

  const items = cart
    .map((entry) => {
      if (!entry?.size) return null;
      const product = initialProducts.find((p) => String(p.id) === String(entry.id));
      if (!product) return null;
      const quantity = Math.max(1, Number(entry.quantity) || 1);
      return {
        ...product,
        size: entry.size,
        quantity,
        sum: product.price * quantity,
      };
    })
    .filter(Boolean);

  const itemsTotal = items.reduce((acc, i) => acc + i.sum, 0);
  const discountAmount = Math.round((itemsTotal * (discountPercent || 0)) / 100);
  const finalTotal = Math.max(0, itemsTotal - discountAmount);

  function applyPromo(e) {
    e.preventDefault();
    const code = promoInput.trim().toUpperCase();
    if (!code || !(code in PROMO_CODES)) {
      setPromoCode("");
      setDiscountPercent(0);
      setPromoError("Невірний промокод. Доступні: SHOP10, WINTER15, VIP20.");
      return;
    }
    setPromoCode(code);
    setDiscountPercent(PROMO_CODES[code]);
    setPromoError("");
  }

  if (items.length === 0) {
    return (
      <main className="page-container empty-box">
        <h1>Кошик порожній</h1>
        <Link to="/products" className="btn-dark">
          До каталогу
        </Link>
      </main>
    );
  }

  return (
    <main className="page-container cart-layout">
      <div className="cart-list">
        {items.map((item) => (
          <div className="cart-row" key={`${item.id}-${item.size}`}>
            <img src={item.img} alt={item.title} />
            <div>
              <h3>
                <Link to={`/products/${item.id}`}>{item.title}</Link>
              </h3>
              <p>
                Розмір: <strong>{item.size}</strong> · {item.price} грн ·{" "}
                {item.characteristics?.color}
              </p>
            </div>
            <div className="cart-qty">
              <button type="button" onClick={() => updateQuantity(item.id, item.size, -1)}>
                -
              </button>
              <span>{item.quantity}</span>
              <button type="button" onClick={() => updateQuantity(item.id, item.size, 1)}>
                +
              </button>
            </div>
            <strong>{item.sum} грн</strong>
            <button
              type="button"
              className="btn-remove"
              onClick={() => removeItem(item.id, item.size)}
            >
              Видалити
            </button>
          </div>
        ))}
      </div>

      <aside className="summary-card">
        <h2>Промокод та підсумок</h2>
        <form className="promo-form" onSubmit={applyPromo}>
          <input
            type="text"
            value={promoInput}
            onChange={(e) => setPromoInput(e.target.value)}
            placeholder="SHOP10, WINTER15, VIP20"
          />
          <button type="submit" className="btn-dark">
            Застосувати
          </button>
        </form>
        {promoError && <p className="promo-error">{promoError}</p>}
        {promoCode && (
          <p className="promo-ok">
            Промокод {promoCode} (-{discountPercent}%)
          </p>
        )}

        <div className="summary-line">
          <span>Товари</span>
          <span>{itemsTotal} грн</span>
        </div>
        {discountPercent > 0 && (
          <div className="summary-line">
            <span>Знижка ({promoCode})</span>
            <span>-{discountAmount} грн</span>
          </div>
        )}
        <div className="summary-total">
          <span>Разом</span>
          <span>{finalTotal} грн</span>
        </div>
        <Link to="/checkout" className="btn-dark full-btn">
          Оформити замовлення
        </Link>
      </aside>
    </main>
  );
}
