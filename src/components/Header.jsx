import React from 'react';

const Header = ({ setView, onOpenAuth, user, onLogout }) => {
  return (
    <header className="site-header">
      <div className="container header-container">
        {/* ЛОГОТИП */}
        <div className="logo-brand" onClick={() => setView('catalog')} style={{ cursor: 'pointer' }}>
          <img 
            src="/images/velv.logo.jpg" 
            alt="VELV Logo" 
            className="logo-icon" 
            onError={(e) => { e.target.style.display = 'none'; }}
          />
          <div className="logo-text-block">
            <span className="logo-title">VELV</span>
            <span className="logo-subtitle">ЕВРОПЕЙСКОЕ КАЧЕСТВО</span>
          </div>
        </div>

        {/* КНОПКА КАТАЛОГА */}
        <button 
          className="btn-catalog-header" 
          onClick={() => setView('catalog')}
        >
          <span className="catalog-icon">☰</span>
          Каталог
        </button>

        {/* ПОИСК */}
        <div className="header-search">
          <input 
            type="text" 
            placeholder="Искать бытовую химию VELV..." 
            className="search-input"
          />
          <button className="search-btn">🔍</button>
        </div>

        {/* ДЕЙСТВИЯ СПРАВА */}
        <div className="header-actions">
          {/* ОТЗЫВЫ (Самая первая) */}
          <button 
            className="nav-link"
            onClick={() => setView('reviews')}
            style={{ border: 'none', background: 'transparent', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}
          >
            Отзывы
          </button>

          {/* ПОМОЩЬ */}
          <button 
            className="nav-link"
            onClick={() => setView('help')}
            style={{ border: 'none', background: 'transparent', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}
          >
            Помощь
          </button>

          {/* АВТОРИЗАЦИЯ / ПОЛЬЗОВАТЕЛЬ */}
          {user ? (
            <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
              <span style={{ fontWeight: '600', fontSize: '14px' }}>{user.phone}</span>
              <button 
                onClick={onLogout}
                style={{ border: 'none', background: 'transparent', cursor: 'pointer', color: '#ef4444' }}
              >
                Выйти
              </button>
            </div>
          ) : (
            <button 
              onClick={onOpenAuth}
              className="nav-link user-link"
              style={{ border: 'none', background: 'transparent', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}
            >
              Войти
            </button>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;