import React, { useState, useMemo } from "react";

const categoryTiles = [
  { id: "all", title: "Все товары", color: "#1a56db", img: "/images/p1.png" },
  {
    id: "kitchen",
    title: "Для кухни",
    color: "#f59e0b",
    img: "/images/p2.png",
  },
  { id: "bath", title: "Для ванной", color: "#06b6d4", img: "/images/p3.png" },
  { id: "home", title: "Для дома", color: "#8b5cf6", img: "/images/p4.png" },
  { id: "auto", title: "Автохимия", color: "#ef4444", img: "/images/p5.png" },
];

const availableColors = [
  { id: "brown", name: "Коричневый", hex: "#795548" },
  { id: "red", name: "Красный", hex: "#ef4444" },
  { id: "green", name: "Зеленый", hex: "#10b981" },
  { id: "purple", name: "Фиолетовый", hex: "#8b5cf6" },
  { id: "pink", name: "Розовый", hex: "#ec4899" },
  { id: "yellow", name: "Желтый", hex: "#eab308" },
  { id: "blue", name: "Синий", hex: "#3b82f6" },
  { id: "white", name: "Белый", hex: "#ffffff" },
];

const products = [
  {
    id: 1,
    title: "Универсальный Антижир VELV для кухни",
    category: "kitchen",
    price: 38000,
    oldPrice: 200000,
    badge: "Хит",
    color: "yellow",
    image: "/images/1.jpg",
  },
  {
    id: 2,
    title: "VELV KAZAN MAX для казанов и посуды",
    category: "kitchen",
    price: 38000,
    oldPrice: 200000,
    badge: "Мощная формула",
    color: "red",
    image: "/images/2.webp",
  },
  {
    id: 3,
    title: "Чистящее средство VELV Антижир MAX",
    category: "kitchen",
    price: 38000,
    oldPrice: 200000,
    badge: "Новинка",
    color: "yellow",
    image: "/images/23.webp",
  },
  {
    id: 4,
    title: "VELV Сильнопенный очиститель салона",
    category: "auto",
    price: 38000,
    oldPrice: 200000,
    badge: "Идеальная чистота",
    color: "blue",
    image: "/images/4.webp",
  },
  {
    id: 5,
    title: "VELV Reflex для стёкол, зеркал и глянца",
    category: "bath",
    price: 38000,
    oldPrice: 200000,
    badge: "Без разводов",
    color: "blue",
    image: "/images/10.webp",
  },
  {
    id: 6,
    title: "VELV Антиржавчина — Без ржавчины и налёта",
    category: "bath",
    price: 38000,
    oldPrice: 200000,
    badge: "Профессиональный",
    color: "purple",
    image: "/images/16.webp",
  },
  {
    id: 7,
    title: "VELV Clean Master Универсальное средство (До/После)",
    category: "kitchen",
    price: 38000,
    oldPrice: 200000,
    badge: "Универсальный",
    color: "green",
    image: "/images/3.webp",
  },
  {
    id: 8,
    title: "VELV Ковролин для глубокой очистки ковров",
    category: "home",
    price: 38000,
    oldPrice: 200000,
    badge: "Глубокая чистка",
    color: "brown",
    image: "/images/8.webp",
  },
  {
    id: 9,
    title: "VELV Пятно-OFF Удаляет пятна и запахи",
    category: "home",
    price: 38000,
    oldPrice: 200000,
    badge: "Удалитель пятен",
    color: "pink",
    image: "/images/11.webp",
  },
  {
    id: 10,
    title: "VELV Clean Step для чистки обуви и кроссовок",
    category: "home",
    price: 38000,
    oldPrice: 200000,
    badge: "Для обуви",
    color: "white",
    image: "/images/15.webp",
  },
  {
    id: 11,
    title: "VELV Гель для стирки белья (Все типы тканей)",
    category: "home",
    price: 38000,
    oldPrice: 200000,
    badge: "Акция",
    color: "purple",
    image: "/images/25.webp",
  },
  {
    id: 12,
    title: "VELV Очиститель салона Сильнопенный (500 мл)",
    category: "auto",
    price: 35630,
    oldPrice: 100000,
    badge: "Акция 3 дня",
    color: "red",
    image: "/images/4.webp",
  },
  {
    id: 13,
    title: "VELV Очиститель салона Слабопенный",
    category: "auto",
    price: 35630,
    oldPrice: 100000,
    badge: "Свежесть",
    color: "blue",
    image: "/images/5.webp",
  },
  {
    id: 14,
    title: "VELV Чернитель шин Матовый (500 мл)",
    category: "auto",
    price: 35630,
    oldPrice: 100000,
    badge: "Защита шин",
    color: "brown",
    image: "/images/6.webp",
  },
  {
    id: 15,
    title: "VELV Чернитель шин Глянцевый",
    category: "auto",
    price: 35630,
    oldPrice: 100000,
    badge: "Глянец",
    color: "brown",
    image: "/images/18.webp",
  },
  {
    id: 16,
    title: "VELV Полироль для пластика Матовый",
    category: "auto",
    price: 35630,
    oldPrice: 100000,
    badge: "Без блеска",
    color: "brown",
    image: "/images/12.webp",
  },
  {
    id: 17,
    title: "VELV Полироль для пластика Глянцевый",
    category: "auto",
    price: 35270,
    oldPrice: 100000,
    badge: "Приятный аромат",
    color: "yellow",
    image: "/images/14.webp",
  },
  {
    id: 18,
    title: "VELV Очиститель стёкол авто (500 мл)",
    category: "auto",
    price: 32070,
    oldPrice: 100000,
    badge: "Антидождь",
    color: "blue",
    image: "/images/13.webp",
  },
  {
    id: 19,
    title: "VELV Очиститель двигателя (Глубокая очистка)",
    category: "auto",
    price: 35630,
    oldPrice: 100000,
    badge: "Мощная формула",
    color: "red",
    image: "/images/19.webp",
  },
  {
    id: 20,
    title: "Гель для стирки VELV, для цветного и белого белья",
    category: "home",
    price: 69290,
    oldPrice: 200000,
    badge: "Долгая свежесть",
    color: "purple",
    image: "/images/20.webp",
  },
  {
    id: 21,
    title: "Гель для стирки VELV, для любых типов ткани",
    category: "home",
    price: 35630,
    oldPrice: 100000,
    badge: "Мята",
    color: "green",
    image: "/images/21.webp",
  },
  {
    id: 22,
    title: "VELV для акриловых поверхностей",
    category: "bath",
    price: 38000,
    oldPrice: 200000,
    badge: "Идеальная чистота",
    color: "blue",
    image: "/images/22.webp",
  },
  {
    id: 23,
    title: "VELV для акриловых поверхностей",
    category: "bath",
    price: 38000,
    oldPrice: 100000,
    badge: "Идеальная чистота",
    color: "blue",
    image: "/images/9.webp",
  },
  {
    id: 24,
    title: "VELV очиститель салона слабопенный",
    category: "auto",
    price: 35630,
    oldPrice: 100000,
    badge: "Слабопенный",
    color: "blue",
    image: "/images/24.webp",
  },
  {
    id: 25,
    title: "VELV гель для стирки",
    category: "home",
    price: 72500,
    oldPrice: 200000,
    badge: "С ароматом",
    color: "purple",
    image: "/images/25.webp",
  },
  {
    id: 26,
    title: "VELV для стирки всех типов ткани",
    category: "home",
    price: 80650,
    oldPrice: 200000,
    badge: "Полная чистота",
    color: "purple",
    image: "/images/26.webp",
  },
  {
    id: 27,
    title: "VELV гель для стирки, для белых и цветных тканей",
    category: "home",
    price: 80650,
    oldPrice: 200000,
    badge: "Концентрированный",
    color: "pink",
    image: "/images/27.webp",
  },
  {
    id: 28,
    title: "VELV гель для стирки, для белых и цветных тканей",
    category: "home",
    price: 80650,
    oldPrice: 200000,
    badge: "Концентрированный",
    color: "blue",
    image: "/images/28.webp",
  },
   {
    id: 29,
    title: "VELV Carpeton, чистота и свежесть",
    category: "home",
    price: 35950,
    oldPrice: 100000,
    badge: "Эффективнный",
    color: "blue",
    image: "/images/29.webp",
  },
  {
    id: 30,
    title: "VELV акрила, блеск и чистота",
    category: "bath",
    price: 35950,
    oldPrice: 100000,
    badge: "Блеск",
    color: "yellow",
    image: "/images/30.webp",
  },
  {
    id: 31,
    title: "VELV акрила, блеск и чистота",
    category: "bath",
    price: 35950,
    oldPrice: 100000,
    badge: "Блеск",
    color: "yellow",
    image: "/images/31.webp",
  },
  {
    id: 32,
    title: "ZYROX KAZAN PRO Мощная чистота без усилий",
    category: "kitchen",
    price: 39590,
    oldPrice: 100000,
    badge: "Мощная формула",
    color: "red",
    image: "/images/32.webp",
  },
  {
    id: 33,
    title: "ZYROX STEP WASH Премиум-очиститель для обуви",
    category: "home",
    price: 39590,
    oldPrice: 100000,
    badge: "Для обуви",
    color: "green",
    image: "/images/33.webp",
  },
  {
    id: 34,
    title: "ZYROX Антижир Universal (Жир и Нагар)",
    category: "kitchen",
    price: 39590,
    oldPrice: 100000,
    badge: "100% Чистота",
    color: "yellow",
    image: "/images/34.webp",
  },
  {
    id: 35,
    title: "VELV Чернитель шин Глянцевый (500 мл)",
    category: "auto",
    price: 35630,
    oldPrice: 100000,
    badge: "Глянец",
    color: "brown",
    image: "/images/35.webp",
  },
  {
    id: 36,
    title: "VELV Очиститель двигателя (Глубокая очистка 500 мл)",
    category: "auto",
    price: 31710,
    oldPrice: 35630,
    badge: "Мощная формула",
    color: "red",
    image: "/images/36.webp",
  },
  {
    id: 37,
    title: "Гель для стирки VELV для цветного и белого белья (Зеленый)",
    category: "home",
    price: 69290,
    oldPrice: 200000,
    badge: "Свежесть",
    color: "green",
    image: "/images/37.webp",
  },
  {
    id: 38,
    title: "Гель для стирки VELV для цветного и белого белья (Фиолетовый)",
    category: "home",
    price: 69290,
    oldPrice: 200000,
    badge: "Акция",
    color: "purple",
    image: "/images/38.webp",
  },
  {
    id: 39,
    title: "Гель для стирки ZYROX для белого и цветного белья (4.5 кг)",
    category: "home",
    price: 91990,
    oldPrice: 300000,
    badge: "Премиум 4.5кг",
    color: "purple",
    image: "/images/39.webp",
  },
  {
    id: 40,
    title: "VELV Полироль для пластика Матовый",
    category: "auto",
    price: 35630,
    oldPrice: 100000,
    badge: "Без блеска",
    color: "green",
    image: "/images/40.webp",
  },
  {
    id: 41,
    title: "VELV Антижир До / После (Результат сразу)",
    category: "kitchen",
    price: 31350,
    oldPrice: 35630,
    badge: "Стало дешевле",
    color: "yellow",
    image: "/images/41.webp",
  },
  {
    id: 42,
    title: "VELV Очиститель стекол авто (500 мл)",
    category: "auto",
    price: 35630,
    oldPrice: 100000,
    badge: "Кристальная чистота",
    color: "blue",
    image: "/images/42.webp",
  },
  {
    id: 43,
    title: "VELV Clean Master для любых поверхностей",
    category: "home",
    price: 38000,
    oldPrice: 200000,
    badge: "Универсальный",
    color: "yellow",
    image: "/images/43.webp",
  },
  {
    id: 44,
    title: "Famy гель для стирки Aqua (4.5 кг)",
    category: "home",
    price: 72500,
    oldPrice: 200000,
    badge: "4.5 кг / 60 стирок",
    color: "blue",
    image: "/images/44.webp",
  },
  {
    id: 45,
    title: "Famy гель для стирки Роза / Ягоды (4.5 кг)",
    category: "home",
    price: 72500,
    oldPrice: 200000,
    badge: "4.5 кг / 60 стирок",
    color: "pink",
    image: "/images/45.webp",
  },
  {
    id: 46,
    title: "Famy гель для стирки Идеальная чистота (4.5 кг)",
    category: "home",
    price: 72500,
    oldPrice: 200000,
    badge: "С первой стирки",
    color: "green",
    image: "/images/46.webp",
  },
  {
    id: 47,
    title: "Famy гель для стирки Indigo (4.5 кг)",
    category: "home",
    price: 72500,
    oldPrice: 200000,
    badge: "4.5 кг / 60 стирок",
    color: "purple",
    image: "/images/47.webp",
  },
  {
    id: 48,
    title: "VELV REFLEX для стекол и гладких поверхностей",
    category: "bath",
    price: 38000,
    oldPrice: 200000,
    badge: "Антидождь",
    color: "blue",
    image: "/images/48.webp",
  },
  {
    id: 49,
    title: "VELV АКРИЛАЙТ для акриловых поверхностей",
    category: "bath",
    price: 38000,
    oldPrice: 200000,
    badge: "Идеальная чистота",
    color: "blue",
    image: "/images/49.webp",
  },
  {
    id: 50,
    title: "ZYROX Антиржавчина — Без ржавчины и налёта",
    category: "bath",
    price: 39590,
    oldPrice: 100000,
    badge: "100% Эффект",
    color: "green",
    image: "/images/50.webp",
  }
];

const Catalog = () => {
  const [selectedCat, setSelectedCat] = useState("all");
  const [selectedProduct, setSelectedProduct] = useState(null);

  const [priceMin, setPriceMin] = useState(31350);
  const [priceMax, setPriceMax] = useState(91990);
  const [selectedColors, setSelectedColors] = useState([]);
  const [showAllColors, setShowAllColors] = useState(false);

  const toggleColor = (colorId) => {
    setSelectedColors((prev) =>
      prev.includes(colorId)
        ? prev.filter((c) => c !== colorId)
        : [...prev, colorId]
    );
  };

  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const matchCat = selectedCat === "all" || p.category === selectedCat;
      const matchPrice = p.price >= priceMin && p.price <= priceMax;
      const matchColor =
        selectedColors.length === 0 || (p.color && selectedColors.includes(p.color));

      return matchCat && matchPrice && matchColor;
    });
  }, [selectedCat, priceMin, priceMax, selectedColors]);

  const visibleColors = showAllColors ? availableColors : availableColors.slice(0, 6);

  return (
    <div className="container catalog-page">
      <div className="hero-banner">
        <div className="hero-text-content">
          <span className="hero-tag">VELV Uzbekistan</span>
          <h1 className="hero-title">
            Премиальная бытовая химия европейского стандарта
          </h1>
          <p className="hero-description">
            Эффективные решения для безупречной чистоты вашего дома, кухни и
            автомобиля. Безопасные формулы, мгновенный результат.
          </p>
          <div className="hero-features">
            <span className="hero-feature-item">✨ Высокое качество</span>
            <span className="hero-feature-item">🚚 Быстрая доставка</span>
            <span className="hero-feature-item">🛡️ Safe-формула</span>
          </div>
        </div>

        <div className="hero-image-wrapper">
          <img
            src="/images/group.png"
            alt="Баннер VELV"
            className="hero-banner-img"
            onError={(e) => {
              e.target.src =
                "https://via.placeholder.com/500x240/1a56db/ffffff?text=Поставьте+сюда+baner.jpg";
            }}
          />
        </div>
      </div>

      <div className="color-cards-grid">
        {categoryTiles.map((tile) => (
          <div
            key={tile.id}
            className={`category-card-block ${selectedCat === tile.id ? "active" : ""}`}
            style={{ backgroundColor: tile.color }}
            onClick={() => setSelectedCat(tile.id)}
          >
            <span className="category-card-title">{tile.title}</span>
            <div className="category-card-img-wrapper">
              <img
                src={tile.img}
                alt={tile.title}
                className="category-card-img"
              />
            </div>
          </div>
        ))}
      </div>

      <div className="catalog-content-layout">
        <aside className="filters-sidebar">
          <div className="filter-group">
            <h3 className="filter-title">Категории</h3>
            <div className="filter-category-text">Бытовая химия</div>
          </div>

          <div className="filter-group">
            <h3 className="filter-title">Цена, сум</h3>
            <div className="price-inputs">
              <div className="price-input-box">
                <span>От</span>
                <input
                  type="number"
                  value={priceMin}
                  onChange={(e) => setPriceMin(Number(e.target.value))}
                />
              </div>
              <div className="price-input-box">
                <span>до</span>
                <input
                  type="number"
                  value={priceMax}
                  onChange={(e) => setPriceMax(Number(e.target.value))}
                />
              </div>
            </div>

            <div className="range-slider-container">
              <input
                type="range"
                min="30000"
                max="200000"
                step="1000"
                value={priceMax}
                onChange={(e) => setPriceMax(Number(e.target.value))}
                className="range-slider"
              />
            </div>
          </div>

          <div className="filter-group">
            <h3 className="filter-title">Цвет</h3>
            <div className="color-list">
              {visibleColors.map((color) => {
                const isChecked = selectedColors.includes(color.id);
                return (
                  <label
                    key={color.id}
                    className={`color-item ${isChecked ? "active" : ""}`}
                    onClick={() => toggleColor(color.id)}
                  >
                    <span
                      className="color-circle"
                      style={{
                        backgroundColor: color.hex,
                        border: color.id === "white" ? "1px solid #ccc" : "none",
                      }}
                    />
                    <span className="color-name">{color.name}</span>
                  </label>
                );
              })}
            </div>

            {availableColors.length > 6 && (
              <button
                className="toggle-more-btn"
                onClick={() => setShowAllColors(!showAllColors)}
              >
                {showAllColors ? "Свернуть ⌃" : `Ещё ${availableColors.length - 6} ⌄`}
              </button>
            )}
          </div>
        </aside>

        <div className="products-container">
          <div className="uzum-grid">
            {filteredProducts.map((item) => (
              <div 
                key={item.id} 
                className="uzum-card"
                onClick={() => setSelectedProduct(item)}
                style={{ cursor: "pointer" }}
              >
                <div className="card-top">
                  {item.badge && <span className="uzum-badge">{item.badge}</span>}
                  <img
                    src={item.image}
                    alt={item.title}
                    className="uzum-img"
                    onError={(e) => {
                      e.target.src = "https://via.placeholder.com/200?text=VELV";
                    }}
                  />
                </div>
                <div className="card-info">
                  <h3 className="uzum-title">{item.title}</h3>
                  <div className="price-block">
                    <span className="uzum-price">
                      {item.price.toLocaleString("ru-RU")} сум
                    </span>
                    {item.oldPrice && (
                      <span className="uzum-old-price">
                        {item.oldPrice.toLocaleString("ru-RU")} сум
                      </span>
                    )}
                  </div>
                  <a
                    href={`https://uzum.uz/ru/shop/zyrox`}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-add-cart"
                    onClick={(e) => e.stopPropagation()}
                  >
                    Заказать
                  </a>
                </div>
              </div>
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <div style={{ textAlign: "center", padding: "40px", color: "#64748b" }}>
              Товары по выбранным фильтрам не найдены
            </div>
          )}
        </div>
      </div>

      {selectedProduct && (
        <div 
          className="modal-overlay" 
          onClick={() => setSelectedProduct(null)}
        >
          <div 
            className="modal-card-content" 
            onClick={(e) => e.stopPropagation()}
          >
            <button 
              className="modal-close-btn" 
              onClick={() => setSelectedProduct(null)}
            >
              ✕
            </button>

            {selectedProduct.badge && (
              <span className="uzum-badge">{selectedProduct.badge}</span>
            )}
            
            <div className="modal-body">
              <img 
                src={selectedProduct.image} 
                alt={selectedProduct.title} 
                className="modal-image" 
                onError={(e) => {
                  e.target.src = "https://via.placeholder.com/300?text=VELV";
                }}
              />
              <div className="modal-info">
                <h2>{selectedProduct.title}</h2>
                <div className="price-block" style={{ marginBottom: "16px" }}>
                  <span className="uzum-price" style={{ fontSize: "22px" }}>
                    {selectedProduct.price.toLocaleString("ru-RU")} сум
                  </span>
                  {selectedProduct.oldPrice && (
                    <span className="uzum-old-price" style={{ fontSize: "16px" }}>
                      {selectedProduct.oldPrice.toLocaleString("ru-RU")} сум
                    </span>
                  )}
                </div>
                
                <p style={{ color: "#64748b", fontSize: "14px", marginBottom: "20px" }}>
                  Премиальная бытовая химия VELV европейского стандарта. Безопасные формулы и мгновенный результат.
                </p>

                <a
                  href={`https://uzum.uz/shop/zyrox`}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-add-cart"
                  style={{ display: "inline-block", textAlign: "center", padding: "12px 24px" }}
                >
                  Заказать в Uzum market
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Catalog;