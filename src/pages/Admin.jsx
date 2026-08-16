import React, { useState } from 'react';

const Admin = () => {
  const [pin, setPin] = useState('');
  const [clients, setClients] = useState(null);
  const [error, setError] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('http://localhost:5000/api/admin/clients', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ adminPin: pin })
      });

      const data = await res.json();
      if (res.ok) {
        setClients(data);
        setError('');
      } else {
        setError(data.message);
      }
    } catch (err) {
      setError('Ошибка подключения к серверу бэкенда');
    }
  };

  if (!clients) {
    return (
      <div className="container">
        <div className="form-box">
          <h2>Вход в панель админа</h2>
          <form onSubmit={handleLogin}>
            <input 
              type="password" 
              placeholder="Введите ПИН-код админа" 
              value={pin} 
              onChange={(e) => setPin(e.target.value)} 
            />
            <button type="submit">Войти</button>
          </form>
          {error && <p style={{ color: 'red', marginTop: '10px', textAlign: 'center' }}>{error}</p>}
        </div>
      </div>
    );
  }

  return (
    <div className="container" style={{ marginTop: '30px' }}>
      <h2>База клиентов VELV (Всего: {clients.length})</h2>
      <table className="admin-table">
        <thead>
          <tr>
            <th>#</th>
            <th>ФИО Клиента</th>
            <th>Телефон</th>
            <th>Дата регистрации</th>
          </tr>
        </thead>
        <tbody>
          {clients.map((c, i) => (
            <tr key={c._id || i}>
              <td>{i + 1}</td>
              <td>{c.fullName}</td>
              <td>{c.phone}</td>
              <td>{c.createdAt ? new Date(c.createdAt).toLocaleString('ru-RU') : '—'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Admin;