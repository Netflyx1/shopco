import { useState } from "react";
import "./PromoBanner.css";

function PromoBanner() {
  const [showPromo, setShowPromo] = useState(true);

  if (!showPromo) {
    return null;
  }

  return (
    <div className="promo">
      <span>
        Знижка 20% на перше замовлення | Промокод: <b>NEW20</b>
      </span>
      <button
        type="button"
        className="promo-close"
        onClick={() => setShowPromo(false)}
      >
        ×
      </button>
    </div>
  );
}

export default PromoBanner;