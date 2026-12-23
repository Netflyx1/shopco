// 3. src/App.jsx
import React, { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./pages/Navbar";
import HomePage from "./pages/HomePage";
import ProductsPage from "./pages/ProductsPage";
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import AboutPage from "./pages/AboutPage";
import ContactsPage from "./pages/ContactsPage";
import "./App.css";

const CART_STORAGE_KEY = "shopco_cart_v2";

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }
  static getDerivedStateFromError(error) {
    return { error };
  }
  render() {
    if (this.state.error) {
      return (
        <div className="page-container">
          <h2>Помилка рендеру</h2>
          <pre>{this.state.error?.message || String(this.state.error)}</pre>
        </div>
      );
    }
    return this.props.children;
  }
}

function loadCart() {
  try {
    const raw = JSON.parse(localStorage.getItem(CART_STORAGE_KEY) || "[]");
    if (!Array.isArray(raw)) return [];
    return raw.filter(
      (item) =>
        item &&
        item.id !== undefined &&
        item.id !== null &&
        typeof item.size === "string" &&
        item.size.trim() !== "" &&
        Number(item.quantity) > 0
    );
  } catch {
    return [];
  }
}

export default function App() {
  const [loading, setLoading] = useState(true);
  const [cart, setCart] = useState(loadCart);
  const [promoCode, setPromoCode] = useState("");
  const [discountPercent, setDiscountPercent] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 4000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {}
  }, [cart]);

  function addToCart(productOrId, size) {
    const productId =
      typeof productOrId === "object" && productOrId !== null
        ? productOrId.id
        : productOrId;
    const resolvedSize =
      typeof size === "string" && size.trim()
        ? size.trim()
        : typeof productOrId === "object" && productOrId?.selectedSize
        ? String(productOrId.selectedSize).trim()
        : "";

    if (productId === undefined || productId === null || !resolvedSize) {
      return false;
    }

    setCart((prev) => {
      const idx = prev.findIndex(
        (item) =>
          String(item.id) === String(productId) && item.size === resolvedSize
      );
      if (idx > -1) {
        return prev.map((item, i) =>
          i === idx
            ? { ...item, quantity: Number(item.quantity || 0) + 1 }
            : item
        );
      }
      return [...prev, { id: productId, quantity: 1, size: resolvedSize }];
    });
    return true;
  }

  function updateQuantity(productId, size, delta) {
    setCart((prev) =>
      prev
        .map((item) =>
          String(item.id) === String(productId) && item.size === size
            ? { ...item, quantity: Number(item.quantity || 0) + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }

  function removeItem(productId, size) {
    setCart((prev) =>
      prev.filter(
        (item) =>
          !(String(item.id) === String(productId) && item.size === size)
      )
    );
  }

  function clearCart() {
    setCart([]);
    setPromoCode("");
    setDiscountPercent(0);
  }

  const cartCount = cart.reduce(
    (sum, item) => sum + Number(item.quantity || 0),
    0
  );

  if (loading) {
    return (
      <div className="preloader">
        <div className="preloader-box">
          <div className="preloader-logo">SHOP.CO</div>
          <div className="preloader-bar">
            <span />
          </div>
          <p>Завантаження магазину...</p>
        </div>
      </div>
    );
  }

  return (
    <ErrorBoundary>
      <Navbar cartCount={cartCount} />
      <Routes>
        <Route path="/" element={<HomePage addToCart={addToCart} />} />
        <Route path="/products" element={<ProductsPage addToCart={addToCart} />} />
        <Route path="/product/:id" element={<ProductDetails addToCart={addToCart} />} />
        <Route path="/products/:id" element={<ProductDetails addToCart={addToCart} />} />
        <Route
          path="/cart"
          element={
            <Cart
              cart={cart}
              updateQuantity={updateQuantity}
              removeItem={removeItem}
              promoCode={promoCode}
              setPromoCode={setPromoCode}
              discountPercent={discountPercent}
              setDiscountPercent={setDiscountPercent}
            />
          }
        />
        <Route
          path="/checkout"
          element={
            <Checkout
              cart={cart}
              clearCart={clearCart}
              promoCode={promoCode}
              discountPercent={discountPercent}
            />
          }
        />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contacts" element={<ContactsPage />} />
        <Route path="*" element={<HomePage addToCart={addToCart} />} />
      </Routes>
    </ErrorBoundary>
  );
}
