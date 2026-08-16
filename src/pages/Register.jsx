import React, { useState, useEffect } from 'react';

const ADMIN_PHONE = "+998901234567";

const Register = () => {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [phone, setPhone] = useState('');
  
  const [currentUser, setCurrentUser] = useState(null);
  const [clients, setClients] = useState([]);
  const [showAdminPanel, setShowAdminPanel] = useState(false);

  // Загрузка данных при старте
  useEffect(() => {
    const savedClients = JSON.parse(localStorage.getItem('velv_clients')) || [];
    const savedUser = JSON.parse(localStorage.getItem('velv_current_user')) || null;
    setClients(savedClients);
    setCurrentUser(savedUser);
  }, []);

  // Регистрация / Вход
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!firstName.trim() || !lastName.trim() || !phone.trim()) {
      alert('Заполните все поля!');
      return;
    }

    const userData = {
      id: Date.now(),
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      phone: phone.trim(),
      isAdmin: phone.trim() === ADMIN_PHONE,
      date: new Date().toLocaleDateString('ru-RU')
    };

    // Сохраняем пользователя
    const existingClients = JSON.parse(localStorage.getItem('velv_clients')) || [];
    
    // Проверяем, есть ли уже такой номер
    const isAlreadyClient = existingClients.some(c => c.phone === userData.phone);
    let updatedClients = existingClients;
    
    if (!isAlreadyClient) {
      updatedClients = [userData, ...existingClients];
      localStorage.setItem('velv_clients', JSON.stringify(updatedClients));
    }

    localStorage.setItem('velv_current_user', JSON.stringify(userData));
    setClients(updatedClients);
    setCurrentUser(userData);

    // Сброс полей
    setFirstName('');
    setLastName('');
    setPhone('');
  };

  // Выход из аккаунта
  const handleLogout = () => {
    localStorage.removeItem('velv_current_user');
    setCurrentUser(null);
    setShowAdminPanel(false);
  };

  return (
    <div className="container register-page">
      {!currentUser ? (
        /* ФОРМА РЕГИСТРАЦИИ */
        <div className="auth-card">
          <div className="auth-header">
            <h2>Вход / Регистрация</h2>
            <p>Введите свои данные для доступа к сервису VELV</p>
          </div>

          <form onSubmit={handleSubmit} className="auth-form">
            <div className="form-group">
              <label>Имя</label>
              <input 
                type="text" 
                placeholder="Ism" 
                value={firstName} 
                onChange={(e) => setFirstName(e.target.value)} 
                required 
              />
            </div>

            <div className="form-group">
              <label>Фамилия</label>
              <input 
                type="text" 
                placeholder="Familiya" 
                value={lastName} 
                onChange={(e) => setLastName(e.target.value)} 
                required 
              />
            </div>

            <div className="form-group">
              <label>Номер телефона</label>
              <input 
                type="tel" 
                placeholder="Telefon raqami" 
                value={phone} 
                onChange={(e) => setPhone(e.target.value)} 
                required 
              />
            </div>

            <button type="submit" className="btn-auth-submit">
              Продолжить
            </button>
          </form>
        </div>
      ) : (
        /* КАБИНЕТ ПОЛЬЗОВАТЕЛЯ / АДМИНА */
        <div className="auth-card profile-card">
          <div className="profile-info">
            <div className="avatar">
              {currentUser.firstName[0]}
            </div>
            <h2>{currentUser.firstName} {currentUser.lastName}</h2>
            <p className="user-phone">{currentUser.phone}</p>
            {currentUser.isAdmin && <span className="admin-badge">Администратор</span>}
          </div>

          <div className="profile-actions">
            {/* КНОПКА АДМИНКИ ПОЯВЛЯЕТСЯ ТОЛЬКО ДЛЯ СПЕЦИАЛЬНОГО НОМЕРА */}
            {currentUser.isAdmin && (
              <button 
                className="btn-admin-toggle" 
                onClick={() => setShowAdminPanel(!showAdminPanel)}
              >
                {showAdminPanel ? 'Закрыть панель админа' : 'Панель администратора'}
              </button>
            )}

            <button className="btn-logout" onClick={handleLogout}>
              Выйти из аккаунта
            </button>
          </div>

          {/* ПАНЕЛЬ АДМИНА С СПИСКОМ КЛИЕНТОВ */}
          {currentUser.isAdmin && showAdminPanel && (
            <div className="admin-panel">
              <h3>База клиентов ({clients.length})</h3>
              {clients.length === 0 ? (
                <p>База пуста</p>
              ) : (
                <div className="table-responsive">
                  <table className="clients-table">
                    <thead>
                      <tr>
                        <th>Имя и Фамилия</th>
                        <th>Телефон</th>
                        <th>Дата регистрации</th>
                      </tr>
                    </thead>
                    <tbody>
                      {clients.map((client) => (
                        <tr key={client.id}>
                          <td>{client.firstName} {client.lastName}</td>
                          <td><strong>{client.phone}</strong></td>
                          <td>{client.date}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Register;