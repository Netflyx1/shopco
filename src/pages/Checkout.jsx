// 8. src/pages/Checkout.jsx
import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import emailjs from "@emailjs/browser";
import Swal from "sweetalert2";
import { initialProducts } from "../data/storeData";
import "./Checkout.css";

const EMAILJS_SERVICE_ID = "service_ekm1z1u";
const EMAILJS_TEMPLATE_ID = "template_qdwvj2m";
const EMAILJS_PUBLIC_KEY = "KZrDjEShCZ1LeMAmM";

const NP_API_KEY = "5543d3f63a80cde63ab5f229ba09dbda";
const NP_API_URL = "https://api.novaposhta.ua/v2.0/json/";

const DELIVERY_OPTIONS = [
  { id: "nova-poshta", label: "Нова пошта", hint: "Відділення або поштомат", price: 80 },
  { id: "ukrposhta", label: "Укрпошта", hint: "Відділення по Україні", price: 55 },
];

const PAYMENT_OPTIONS = [
  { id: "card-online", label: "Карткою онлайн", hint: "Миттєва оплата" },
  { id: "on-delivery", label: "При отриманні", hint: "Готівкою або карткою" },
];

export default function Checkout({
  cart = [],
  clearCart,
  promoCode = "",
  discountPercent = 0,
}) {
  const navigate = useNavigate();

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [city, setCity] = useState("");
  const [cities, setCities] = useState([]);
  const [selectedCity, setSelectedCity] = useState(null);
  const [deliveryId, setDeliveryId] = useState("nova-poshta");
  const [branchNumber, setBranchNumber] = useState("");
  const [warehouses, setWarehouses] = useState([]);
  const [paymentId, setPaymentId] = useState("card-online");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const selectedDelivery =
    DELIVERY_OPTIONS.find((d) => d.id === deliveryId) || DELIVERY_OPTIONS[0];
  const selectedPayment =
    PAYMENT_OPTIONS.find((p) => p.id === paymentId) || PAYMENT_OPTIONS[0];

  const items = (Array.isArray(cart) ? cart : [])
    .map((entry) => {
      if (!entry?.id) return null;
      const product = initialProducts.find((p) => String(p.id) === String(entry.id));
      if (!product) return null;
      const quantity = Math.max(1, Number(entry.quantity) || 1);
      return {
        ...product,
        size: entry.size || "One Size",
        quantity,
        sum: Number(product.price || 0) * quantity,
      };
    })
    .filter(Boolean);

  const itemsTotal = items.reduce((acc, i) => acc + i.sum, 0);
  const totalCount = items.reduce((acc, i) => acc + i.quantity, 0);
  const discountAmount = Math.round((itemsTotal * (Number(discountPercent) || 0)) / 100);
  const discountedTotal = Math.max(0, itemsTotal - discountAmount);
  const deliveryCost = items.length === 0 ? 0 : selectedDelivery.price;
  const grandTotal = discountedTotal + deliveryCost;

  async function searchCities(value) {
    try {
      const res = await fetch(NP_API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          apiKey: NP_API_KEY,
          modelName: "Address",
          calledMethod: "getCities",
          methodProperties: { FindByString: value, Limit: "10", Page: "1" },
        }),
      });
      const json = await res.json();
      setCities(json && json.success ? json.data || [] : []);
    } catch {
      setCities([]);
    }
  }

  async function loadWarehouses(cityRef) {
    try {
      const res = await fetch(NP_API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          apiKey: NP_API_KEY,
          modelName: "AddressGeneral",
          calledMethod: "getWarehouses",
          methodProperties: { CityRef: cityRef, Limit: "100", Page: "1" },
        }),
      });
      const json = await res.json();
      setWarehouses(json && json.success ? json.data || [] : []);
    } catch {
      setWarehouses([]);
    }
  }

  useEffect(() => {
    if (deliveryId !== "nova-poshta" || selectedCity || city.trim().length < 2) {
      setCities([]);
      return;
    }
    const timer = setTimeout(() => searchCities(city.trim()), 400);
    return () => clearTimeout(timer);
  }, [city, deliveryId, selectedCity]);

  async function handleSubmit(e) {
    e.preventDefault();
    if (items.length === 0) return setError("Кошик порожній.");
    if (fullName.trim().length < 3) return setError("Введіть ім'я та прізвище.");
    if (phone.length !== 10 && phone.length !== 12) {
      return setError("Телефон має містити 10 або 12 цифр.");
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      return setError("Введіть коректний email.");
    }
    if (!city.trim() || !branchNumber.trim()) {
      return setError("Вкажіть місто та відділення.");
    }

    setError("");
    setLoading(true);

    const orderNumber = `SH-${Math.floor(100000 + Math.random() * 900000)}`;
    const itemsList = items
      .map((i) => `• ${i.title} [${i.size}] × ${i.quantity} = ${i.sum} грн`)
      .join("\n");

    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          order_number: orderNumber,
          customer_name: fullName.trim(),
          customer_phone: phone,
          customer_email: email.trim(),
          city: city.trim(),
          delivery_method: selectedDelivery.label,
          branch_number: branchNumber.trim(),
          payment_method: selectedPayment.label,
          promo_code: promoCode || "Не застосовано",
          discount_amount: `${discountAmount} грн`,
          items_list: itemsList,
          grand_total: `${grandTotal} грн`,
        },
        { publicKey: EMAILJS_PUBLIC_KEY }
      );

      if (typeof clearCart === "function") clearCart();
      await Swal.fire({
        icon: "success",
        title: "Замовлення оформлено",
        text: `Номер: ${orderNumber}, сума: ${grandTotal} грн`,
        confirmButtonColor: "#0b0b0c",
      });
      navigate("/products");
    } catch {
      setError("Помилка надсилання замовлення через EmailJS.");
    } finally {
      setLoading(false);
    }
  }

  if (items.length === 0) {
    return (
      <main className="page-container checkout-page">
        <div className="checkout-empty">
          <h1>Кошик порожній</h1>
          <Link to="/products" className="btn-dark">
            До каталогу
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="page-container checkout-page">
      <h1>Оформлення замовлення</h1>

      <div className="checkout-layout">
        <form className="checkout-left" onSubmit={handleSubmit}>
          {error && <p className="checkout-error">{error}</p>}

          <section className="checkout-block">
            <h2>1. Отримувач</h2>
            <div className="form-grid">
              <label className="form-field">
                <span>Ім'я та прізвище *</span>
                <input value={fullName} onChange={(e) => setFullName(e.target.value)} />
              </label>
              <label className="form-field">
                <span>Телефон *</span>
                <input
                  value={phone}
                  onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 12))}
                />
              </label>
              <label className="form-field form-field-full">
                <span>Email *</span>
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
              </label>
            </div>
          </section>

          <section className="checkout-block">
            <h2>2. Доставка</h2>
            <div className="form-grid">
              <label className="form-field delivery">
                <span>Місто *</span>
                <input
                  value={city}
                  onChange={(e) => {
                    setCity(e.target.value);
                    setSelectedCity(null);
                    setWarehouses([]);
                    setBranchNumber("");
                  }}
                />
                {deliveryId === "nova-poshta" && cities.length > 0 && (
                  <div className="cities-list">
                    {cities.map((c) => (
                      <div
                        key={c.Ref}
                        onClick={() => {
                          setSelectedCity(c);
                          setCity(c.Description);
                          setCities([]);
                          loadWarehouses(c.Ref);
                        }}
                      >
                        {c.Description}
                      </div>
                    ))}
                  </div>
                )}
              </label>

              <label className="form-field">
                <span>Відділення *</span>
                {deliveryId === "nova-poshta" ? (
                  <select
                    value={branchNumber}
                    onChange={(e) => setBranchNumber(e.target.value)}
                    disabled={!selectedCity}
                  >
                    <option value="">
                      {selectedCity ? "Оберіть відділення" : "Спочатку місто"}
                    </option>
                    {warehouses.map((w) => (
                      <option key={w.Ref} value={w.Description}>
                        {w.Description}
                      </option>
                    ))}
                  </select>
                ) : (
                  <input
                    value={branchNumber}
                    onChange={(e) => setBranchNumber(e.target.value)}
                  />
                )}
              </label>
            </div>

            <div className="option-list">
              {DELIVERY_OPTIONS.map((opt) => (
                <label
                  key={opt.id}
                  className={`option-card ${deliveryId === opt.id ? "selected" : ""}`}
                >
                  <input
                    type="radio"
                    name="delivery"
                    checked={deliveryId === opt.id}
                    onChange={() => {
                      setDeliveryId(opt.id);
                      setCities([]);
                      setSelectedCity(null);
                      setWarehouses([]);
                      setBranchNumber("");
                    }}
                  />
                  <div>
                    <strong>{opt.label}</strong> ({opt.price} грн)
                    <small>{opt.hint}</small>
                  </div>
                </label>
              ))}
            </div>
          </section>

          <section className="checkout-block">
            <h2>3. Оплата</h2>
            <div className="option-list">
              {PAYMENT_OPTIONS.map((opt) => (
                <label
                  key={opt.id}
                  className={`option-card ${paymentId === opt.id ? "selected" : ""}`}
                >
                  <input
                    type="radio"
                    name="payment"
                    checked={paymentId === opt.id}
                    onChange={() => setPaymentId(opt.id)}
                  />
                  <div>
                    <strong>{opt.label}</strong>
                    <small>{opt.hint}</small>
                  </div>
                </label>
              ))}
            </div>
          </section>

          <button type="submit" className="btn-dark full-btn" disabled={loading}>
            {loading ? "Надсилання..." : "Оформити замовлення"}
          </button>
        </form>

        <aside className="checkout-summary summary-card">
          <h2>Разом</h2>
          {items.map((item) => (
            <div className="summary-line" key={`${item.id}-${item.size}`}>
              <span>
                {item.title} ({item.size}) × {item.quantity}
              </span>
              <span>{item.sum} грн</span>
            </div>
          ))}
          <div className="summary-line">
            <span>Товари ({totalCount})</span>
            <span>{itemsTotal} грн</span>
          </div>
          {discountPercent > 0 && (
            <div className="summary-line">
              <span>Знижка ({promoCode})</span>
              <span>-{discountAmount} грн</span>
            </div>
          )}
          <div className="summary-line">
            <span>Доставка</span>
            <span>{deliveryCost} грн</span>
          </div>
          <div className="summary-total">
            <span>До сплати</span>
            <span>{grandTotal} грн</span>
          </div>
        </aside>
      </div>
    </main>
  );
}
