import { useState } from "react";
import "./ContactsPage.css";

function ContactsPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  function handleContactSubmit(e) {
    e.preventDefault();

    if (!name.trim() || !email.trim() || !message.trim()) {
      setError("Будь ласка, заповніть усі поля форми.");
      setSent(false);
      return;
    }

    setError("");
    setSent(true);
    setName("");
    setEmail("");
    setMessage("");
  }

  return (
    <div className="page-container contacts-page">
      <div className="contacts-header">
        <h1>КОНТАКТИ</h1>
        <p>
          Маєте запитання щодо розмірів, статусу замовлення або співпраці?
          Напишіть нам або скористайтеся зручним каналом зв’язку нижче.
        </p>
      </div>

      <div className="contacts-grid">
        <div className="contacts-info-col">
          <div className="contact-card">
            <h2>Служба підтримки SHOP.CO</h2>
            <p className="contact-desc">
              Допомагаємо підібрати розмір, уточнити наявність моделей і
              супроводжуємо замовлення до моменту отримання.
            </p>

            <div className="contact-details">
              <div>
                <strong>Телефон:</strong>
                <span>+38 (067) 450-18-90</span>
              </div>
              <div>
                <strong>Email:</strong>
                <span>support@shop.co.ua</span>
              </div>
              <div>
                <strong>Локація шоуруму:</strong>
                <span>м. Кривий Ріг, пр. Гагаріна, 2</span>
              </div>
              <div>
                <strong>Графік роботи:</strong>
                <span>Пн–Сб: 10:00–19:00 · Нд: вихідний</span>
              </div>
            </div>
          </div>

          <div className="contact-card">
            <h3>Доставка та повернення</h3>
            <p className="contact-desc">
              Надсилаємо замовлення щодня по всій Україні через Нову пошту та
              Укрпошту. Якщо розмір не підійшов — підкажемо щодо обміну чи
              повернення у встановлені строки.
            </p>
          </div>
        </div>

        <form className="contact-form-card" onSubmit={handleContactSubmit}>
          <h2>Надіслати повідомлення</h2>
          <p className="contact-desc">
            Заповніть форму, і ми відповімо на вказану електронну пошту
            найближчим часом.
          </p>

          {error && <p className="contact-alert error">{error}</p>}
          {sent && (
            <p className="contact-alert success">
              Повідомлення надіслано! Дякуємо за звернення до SHOP.CO.
            </p>
          )}

          <label className="contact-field">
            <span>Ваше ім’я *</span>
            <input
              type="text"
              placeholder="Введіть ім’я"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </label>

          <label className="contact-field">
            <span>Email *</span>
            <input
              type="email"
              placeholder="name@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </label>

          <label className="contact-field">
            <span>Повідомлення *</span>
            <textarea
              rows="5"
              placeholder="Опишіть ваше запитання або побажання..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
          </label>

          <button type="submit" className="contact-submit-btn">
            Надіслати звернення
          </button>
        </form>
      </div>
    </div>
  );
}

export default ContactsPage;
