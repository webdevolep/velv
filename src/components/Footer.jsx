import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="site-footer">
      <div className="container footer-content">
        {/* Колонка 1: О компании */}
        <div className="footer-col">
          <h3 className="footer-brand">VELV Uzbekistan</h3>
          <p className="footer-desc">
            Премиальная бытовая химия европейского стандарта.
          </p>
        </div>

        {/* Колонка 2: Заказ и Доставка */}
        <div className="footer-col footer-contacts">
          <h4>Заказ и Доставка</h4>

          <div className="contact-item">
            <span className="contact-label">Telegram: </span>
            <a href="https://t.me/guzal_velv" target="_blank" rel="noreferrer">
              @guzal_velv
            </a>
          </div>

          <div className="contact-item">
            <span className="contact-label">Instagram: </span>
            <a
              href="https://www.instagram.com/velv_uzb?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw=="
              target="_blank"
              rel="noreferrer"
            >
              @velv_uzb
            </a>
          </div>

          <div className="contact-item">
            <span className="contact-label">Uzum market: </span>
            <a href="https://uzum.uz/shop/zyrox" target="_blank" rel="noreferrer">
              @zyrox
            </a>

<p>+998(97)789-08-09</p>
             
          </div>

          <p className="delivery-text">Доставка по всему Узбекистану</p>
        </div>

        <div className="footer-col footer-nav">
          <h4>Навигация</h4>
          <Link to="/">Главная</Link>
          <Link to="/catalog">Ассортимент</Link>
          <Link to="/how-to-buy">Помощь</Link>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container">
          <p>© 2026 VELV Uzbekistan. Все права защищены.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;