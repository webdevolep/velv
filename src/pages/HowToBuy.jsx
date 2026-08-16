import React from 'react';

const HowToBuy = () => {
  return (
    <div className="container" style={{ padding: '40px 16px', display: 'flex', justifyContent: 'center' }}>
      <div className="help-card-page">
        <div className="help-header">
          <h2>Как оформить заказ</h2>
          <p>Простая и понятная инструкция по покупке</p>
        </div>

        <div className="help-steps">
          <div className="help-step-item">
            <div className="help-step-num">1</div>
            <div className="help-step-text">
              <h4>Выберите товар</h4>
              <p>Найдите нужный товар в каталоге и нажмите кнопку «Заказать».</p>
            </div>
          </div>

          <div className="help-step-item">
            <div className="help-step-num">2</div>
            <div className="help-step-text">
              <h4>Оформление через Telegram</h4>
              <p>Вас автоматически перенаправит к менеджеру в Telegram с уже заполненной заявкой на выбранный товар.</p>
            </div>
          </div>

          <div className="help-step-item">
            <div className="help-step-num">3</div>
            <div className="help-step-text">
              <h4>Подтверждение и доставка</h4>
              <p>Менеджер уточнит ваш адрес и удобный способ оплаты, после чего отправка будет осуществлена в кратчайшие сроки.</p>
            </div>
          </div>
        </div>

        <div className="help-contacts">
          <div className="help-phone">
            <span>Как связаться с нами</span>
            <a href="tel:+998977890809">+998 (97) 789-08-09</a>
          </div>
          <a
            href="https://t.me/guzal_velv"
            target="_blank"
            rel="noreferrer"
            className="help-tg-btn"
          >
            Написать в Telegram
          </a>
        </div>
      </div>
    </div>
  );
};

export default HowToBuy;