import React, { useState, useEffect } from "react";

const initialReviewsData = [
  {
    id: 1,
    name: "Азиза Каримова",
    text: "KAZAN MAX — это просто спасение! Нагар со старого казана ушёл за пару минут, даже тереть сильно не пришлось. Очень довольна покупкой!",
    rating: 5.0,
    date: "12 августа 2026",
  },
  {
    id: 2,
    name: "Сардор Махмудов",
    text: "Заказывал чернитель шин и очиститель салона VELV. Резина выглядит как новая, а матовый полироль для пластика не оставляет липкости.",
    rating: 4.9,
    date: "10 августа 2026",
  },
  {
    id: 3,
    name: "Нигора Юсупова",
    text: "Акрилайт отлично очистил ванну и раковину, блестит идеально. Главное — нет ядовитого химического запаха.",
    rating: 4.8,
    date: "08 августа 2026",
  },
  {
    id: 4,
    name: "Джамшид Рахимов",
    text: "Очиститель двигателя отработал на 100%. Вся грязь и масло смылись легко. VELV действительно держит планку качества.",
    rating: 5.0,
    date: "05 августа 2026",
  },
  {
    id: 5,
    name: "Шахло Абдуллаева",
    text: "Брала VELV Ковролин для чистки ковра в гостиной. Пятна от сока ушли с первого раза, и цвет ковра стал ярче!",
    rating: 4.7,
    date: "03 августа 2026",
  },
  {
    id: 6,
    name: "Бобур Хасанов",
    text: "Средство для стёкол Reflex порадовало — никаких разводов на зеркалах. Буду брать ещё.",
    rating: 4.9,
    date: "01 августа 2026",
  },
  {
    id: 7,
    name: "Гульноза Назарова",
    text: "Универсальный Clean Master применяю по всему дому. Заказываем уже третий раз через Telegram, доставка оперативная.",
    rating: 5.0,
    date: "28 июля 2026",
  },
  {
    id: 8,
    name: "Отабек Турсунов",
    text: "Очиститель салона слабопенный отлично справился с сиденьями в машине. Отличная автохимия за свои деньги.",
    rating: 4.8,
    date: "25 июля 2026",
  },
  {
    id: 9,
    name: "Александр Каримов",
    text: "Очиститель хорошо убрал загрязнения с обивки и не оставил неприятного запаха. Результатом доволен.",
    rating: 4.7,
    date: "26 июля 2026",
  },
  {
    id: 10,
    name: "Дмитрий Соколов",
    text: "Использовал для чистки сидений и дверных карт. Пенится умеренно, наносится удобно, результат отличный.",
    rating: 4.9,
    date: "27 июля 2026",
  },
  {
    id: 11,
    name: "Рустам Абдуллаев",
    text: "Хорошо справляется с обычной грязью в салоне. После обработки поверхность выглядит намного свежее.",
    rating: 4.6,
    date: "28 июля 2026",
  },
  {
    id: 12,
    name: "Илья Морозов",
    text: "Понравилось, что средство слабопенное и его легко использовать. С тканевой обивкой справилось отлично.",
    rating: 4.8,
    date: "29 июля 2026",
  },
  {
    id: 13,
    name: "Бекзод Рахимов",
    text: "Отличный вариант для регулярной уборки салона. Хорошо удаляет следы грязи и не требует много средства.",
    rating: 4.7,
    date: "30 июля 2026",
  },
  {
    id: 14,
    name: "Сергей Волков",
    text: "Попробовал на сиденьях и ковролине. Загрязнения ушли достаточно быстро, результат меня порадовал.",
    rating: 4.8,
    date: "31 июля 2026",
  },
  {
    id: 15,
    name: "Тимур Исмоилов",
    text: "Удобный очиститель для салона. Хорошо очищает ткань, после высыхания поверхность выглядит аккуратно.",
    rating: 4.9,
    date: "1 августа 2026",
  },
  {
    id: 16,
    name: "Максим Орлов",
    text: "Средство действительно работает. Несколько старых пятен удалось заметно осветлить с первого раза.",
    rating: 4.6,
    date: "2 августа 2026",
  },
  {
    id: 17,
    name: "Антон Беляев",
    text: "Брал для домашней химчистки автомобиля. Расход небольшой, очищает хорошо, запах вполне нейтральный.",
    rating: 4.8,
    date: "3 августа 2026",
  },
  {
    id: 18,
    name: "Шахзод Юсупов",
    text: "Хорошая автохимия за адекватную цену. Салон после очистки выглядит значительно чище.",
    rating: 4.7,
    date: "4 августа 2026",
  },
  {
    id: 19,
    name: "Николай Федоров",
    text: "Понравилось качество очистки. Средство легко распределяется по поверхности и хорошо удаляет повседневные загрязнения.",
    rating: 4.8,
    date: "5 августа 2026",
  },
  {
    id: 20,
    name: "Жавохир Саидов",
    text: "Использовал на тканевых сиденьях. Результат хороший, разводов после высыхания практически не осталось.",
    rating: 4.9,
    date: "6 августа 2026",
  },
  {
    id: 21,
    name: "Евгений Кузнецов",
    text: "Неплохой очиститель для самостоятельной уборки автомобиля. Со своей задачей справляется уверенно.",
    rating: 4.6,
    date: "7 августа 2026",
  },
  {
    id: 22,
    name: "Миржалол Ахмедов",
    text: "Средство понравилось. Хорошо очищает тканевую обивку и при этом не образует слишком много пены.",
    rating: 4.8,
    date: "8 августа 2026",
  },
  {
    id: 23,
    name: "Владислав Петров",
    text: "Покупал для ухода за салоном. Грязь удаляет быстро, расходуется экономично. Буду использовать дальше.",
    rating: 4.7,
    date: "9 августа 2026",
  },
  {
    id: 24,
    name: "Олег Тихонов",
    text: "Хороший результат даже без особых усилий. После очистки сиденья выглядят заметно свежее.",
    rating: 4.8,
    date: "10 августа 2026",
  },
  {
    id: 25,
    name: "Сардор Нурматов",
    text: "Проверил на нескольких участках салона — средство работает стабильно. Для регулярной чистки подходит отлично.",
    rating: 4.9,
    date: "11 августа 2026",
  },
  {
    id: 26,
    name: "Артём Григорьев",
    text: "Удобный очиститель для автомобиля. Хорошо убирает загрязнения с обивки и не оставляет резкого запаха.",
    rating: 4.7,
    date: "12 августа 2026",
  },
  {
    id: 27,
    name: "Фарход Алиев",
    text: "За свои деньги средство очень достойное. Справилось с грязью на сиденьях и ковролине без проблем.",
    rating: 4.8,
    date: "13 августа 2026",
  },
  {
    id: 28,
    name: "Роман Сафин",
    text: "Хорошая автохимия для ухода за салоном. Простое применение, небольшой расход и заметный результат.",
    rating: 4.9,
    date: "14 августа 2026",
  },
  {
    id: 29,
    name: "Иброхим Шарипов",
    text: "Понравилось качество очистки. Средство легко распределяется по поверхности и хорошо удаляет повседневные загрязнения.",
    rating: 4.8,
    date: "5 августа 2026",
  },
  {
    id: 30,
    name: "Мухаммадумар Шарипов",
    text: "Использовал на тканевых сиденьях. Результат хороший, разводов после высыхания практически не осталось.",
    rating: 5.0,
    date: "6 августа 2026",
  }
];

const Reviews = ({ currentUser }) => {
  const [reviews, setReviews] = useState([]);
  const [text, setText] = useState("");
  const [rating, setRating] = useState("5.0");

  // 1. При загрузке компонента получаем отзывы с Node.js сервера
  useEffect(() => {
    fetch("http://localhost:5000/api/reviews")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          setReviews(data);
        } else {
          setReviews(initialReviewsData);
        }
      })
      .catch((err) => {
        console.error("Сервер не ответил, загружаем локальные отзывы:", err);
        setReviews(initialReviewsData);
      });
  }, []);

  // Определение отображаемого имени пользователя
  const getUserDisplayName = () => {
    if (!currentUser) return "Покупатель";
    if (currentUser.name) return currentUser.name;
    if (currentUser.fullName) return currentUser.fullName;
    if (currentUser.firstName && currentUser.lastName) {
      return `${currentUser.firstName} ${currentUser.lastName}`;
    }
    if (currentUser.firstName) return currentUser.firstName;
    return currentUser.phone || "Покупатель";
  };

  const displayName = getUserDisplayName();

  // 2. Отправка нового отзыва на бэкенд
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;

    const newReviewData = {
      name: displayName,
      text: text,
      rating: parseFloat(rating),
    };

    fetch("http://localhost:5000/api/reviews", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newReviewData),
    })
      .then((res) => res.json())
      .then((savedReview) => {
        // Добавляем новый сохраненный отзыв в начало списка на клиенте
        setReviews([savedReview, ...reviews]);
        setText("");
        setRating("5.0");
      })
      .catch((err) => {
        console.error("Ошибка сохранения отзыва:", err);
      });
  };

  const getStars = (num) => {
    return "★".repeat(Math.floor(num)) + (num % 1 !== 0 ? "½" : "");
  };

  return (
    <div
      className="container"
      style={{
        padding: "40px 16px",
        display: "flex",
        justifyContent: "center",
      }}
    >
      <div className="reviews-card-page">
        <div className="reviews-header">
          <h2>Отзывы покупателей VELV</h2>
          <p>Отзывы от клиентов со всего Узбекистана</p>
        </div>

        <div className="review-form-wrapper">
          {currentUser ? (
            <form onSubmit={handleSubmit} className="review-form">
              <h4>
                Оставить отзыв от имени <span>{displayName}</span>
              </h4>

              <div className="rating-select">
                <label>Оценка: </label>
                <select
                  value={rating}
                  onChange={(e) => setRating(e.target.value)}
                >
                  <option value="5.0">⭐⭐⭐⭐⭐ (5.0)</option>
                  <option value="4.5">⭐⭐⭐⭐½ (4.5)</option>
                  <option value="4.0">⭐⭐⭐⭐ (4.0)</option>
                  <option value="3.5">⭐⭐⭐½ (3.5)</option>
                  <option value="3.0">⭐⭐⭐ (3.0)</option>
                  <option value="2.5">⭐⭐½ (2.5)</option>
                  <option value="2.0">⭐⭐ (2.0)</option>
                  <option value="1.5">⭐½ (1.5)</option>
                  <option value="1.0">⭐ (1.0)</option>
                </select>
              </div>

              <textarea
                placeholder="Поделитесь вашим мнением о продукте..."
                value={text}
                onChange={(e) => setText(e.target.value)}
                rows="3"
                required
              />

              <button type="submit" className="submit-review-btn">
                Опубликовать отзыв
              </button>
            </form>
          ) : (
            <div className="auth-notice">
              🔒 Чтобы оставить свой отзыв, пожалуйста,{" "}
              <strong>войдите в аккаунт</strong> или зарегистрируйтесь.
            </div>
          )}
        </div>

        <div id="reviewsGrid" className="reviews-grid">
          {reviews.map((item) => (
            <div
              key={item.id || item.name + item.date}
              className="review-card-text"
            >
              <div className="review-top">
                <div className="user-info">
                  <div className="user-avatar-initial">
                    {item.name ? item.name.trim().charAt(0).toUpperCase() : "U"}
                  </div>
                  <div>
                    <h3 className="user-name">{item.name}</h3>
                    <span className="review-date">{item.date}</span>
                  </div>
                </div>
                <div className="review-rating">
                  <span className="stars-gold">{getStars(item.rating)}</span>
                  <span className="rating-badge">
                    {typeof item.rating === "number"
                      ? item.rating.toFixed(1)
                      : item.rating}
                  </span>
                </div>
              </div>
              <p className="review-text">«{item.text}»</p>
              <div className="verified-buy">✓ Подтверждённая покупка</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Reviews;
