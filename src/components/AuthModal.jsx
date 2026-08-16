import React, { useState, useEffect } from "react";

const AuthModal = ({ isOpen, onClose, onLogin }) => {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phone, setPhone] = useState("+998 ");
  const [clients, setClients] = useState([]);
  const [showClientsList, setShowClientsList] = useState(false);

  // Загружаем список клиентов из localStorage
  useEffect(() => {
    const savedClients = JSON.parse(
      localStorage.getItem("velv_clients") || "[]",
    );
    setClients(savedClients);
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!firstName.trim()) {
      alert("Пожалуйста, введите имя");
      return;
    }

    if (phone.trim().length < 13) {
      alert("Введите полный номер телефона (+998)");
      return;
    }

    // Чистим номер от пробелов для точной проверки
    const cleanPhone = phone.replace(/\s+/g, "");
    const isAdmin = cleanPhone === "+998946528337";

    const userData = {
      firstName,
      lastName,
      phone,
      role: isAdmin ? "admin" : "client",
      registeredAt: new Date().toLocaleString("ru-RU"),
    };

    const existingClients = JSON.parse(
      localStorage.getItem("velv_clients") || "[]",
    );
    if (
      !existingClients.some((c) => c.phone.replace(/\s+/g, "") === cleanPhone)
    ) {
      existingClients.push(userData);
      localStorage.setItem("velv_clients", JSON.stringify(existingClients));
    }

    onLogin(userData);

    const handleAuthSubmit = (e) => {
      e.preventDefault();

      const userData = {
        name: `${firstName} ${lastName}`,
        phone: phone,
      };

      onLogin(userData);
      onClose();
    };

    if (isAdmin) {
      setShowClientsList(true);
    } else {
      onClose();
    }
  };

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: "rgba(0,0,0,0.6)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 1000,
      }}
    >
      <div
        style={{
          background: "#fff",
          padding: "32px",
          borderRadius: "16px",
          width: "400px",
          position: "relative",
          maxHeight: "90vh",
          overflowY: "auto",
        }}
      >
        <button
          onClick={onClose}
          style={{
            position: "absolute",
            top: "12px",
            right: "16px",
            border: "none",
            background: "none",
            fontSize: "22px",
            cursor: "pointer",
            color: "#666",
          }}
        >
          ✕
        </button>

        {!showClientsList ? (
          <>
            <h2
              style={{
                marginBottom: "24px",
                textAlign: "center",
                fontSize: "22px",
                color: "#1e293b",
              }}
            >
              Вход / Регистрация
            </h2>

            <form
              onSubmit={handleSubmit}
              style={{ display: "flex", flexDirection: "column", gap: "14px" }}
            >
              <div>
                <label
                  style={{
                    fontSize: "13px",
                    fontWeight: "600",
                    color: "#475569",
                    marginBottom: "4px",
                    display: "block",
                  }}
                >
                  Имя
                </label>
                <input
                  type="text"
                  placeholder="Введите имя"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  style={{
                    width: "100%",
                    padding: "10px 12px",
                    borderRadius: "8px",
                    border: "1px solid #cbd5e1",
                    outline: "none",
                    boxSizing: "border-box",
                  }}
                />
              </div>

              <div>
                <label
                  style={{
                    fontSize: "13px",
                    fontWeight: "600",
                    color: "#475569",
                    marginBottom: "4px",
                    display: "block",
                  }}
                >
                  Фамилия (необязательно)
                </label>
                <input
                  type="text"
                  placeholder="Введите фамилию"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  style={{
                    width: "100%",
                    padding: "10px 12px",
                    borderRadius: "8px",
                    border: "1px solid #cbd5e1",
                    outline: "none",
                    boxSizing: "border-box",
                  }}
                />
              </div>

              <div>
                <label
                  style={{
                    fontSize: "13px",
                    fontWeight: "600",
                    color: "#475569",
                    marginBottom: "4px",
                    display: "block",
                  }}
                >
                  Номер телефона
                </label>
                <input
                  type="text"
                  value={phone}
                  onChange={(e) => {
                    const val = e.target.value;
                    if (val.startsWith("+998")) {
                      setPhone(val);
                    }
                  }}
                  style={{
                    width: "100%",
                    padding: "10px 12px",
                    borderRadius: "8px",
                    border: "1px solid #cbd5e1",
                    outline: "none",
                    boxSizing: "border-box",
                  }}
                />
              </div>

              <button
                type="submit"
                style={{
                  width: "100%",
                  padding: "12px",
                  background: "#2563eb",
                  color: "#fff",
                  border: "none",
                  borderRadius: "8px",
                  fontWeight: "600",
                  cursor: "pointer",
                  marginTop: "10px",
                }}
              >
                Войти
              </button>
            </form>
          </>
        ) : (
          <div>
            <h2
              style={{
                marginBottom: "16px",
                textAlign: "center",
                fontSize: "20px",
                color: "#1e293b",
              }}
            >
              👑 Панель Администратора
            </h2>
            <p
              style={{
                fontSize: "14px",
                color: "#64748b",
                marginBottom: "16px",
              }}
            >
              Список заходивших пользователей:
            </p>

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "10px",
                maxHeight: "300px",
                overflowY: "auto",
              }}
            >
              {clients.length === 0 ? (
                <p style={{ fontSize: "13px", color: "#94a3b8" }}>
                  База клиентов пуста
                </p>
              ) : (
                clients.map((client, idx) => (
                  <div
                    key={idx}
                    style={{
                      padding: "10px",
                      background: "#f8fafc",
                      borderRadius: "8px",
                      border: "1px solid #e2e8f0",
                    }}
                  >
                    <div style={{ fontWeight: "600", fontSize: "14px" }}>
                      {client.firstName} {client.lastName}
                    </div>
                    <div style={{ fontSize: "13px", color: "#2563eb" }}>
                      {client.phone}
                    </div>
                    <div
                      style={{
                        fontSize: "11px",
                        color: "#94a3b8",
                        marginTop: "4px",
                      }}
                    >
                      {client.registeredAt}
                    </div>
                  </div>
                ))
              )}
            </div>

            <button
              onClick={onClose}
              style={{
                width: "100%",
                padding: "10px",
                background: "#475569",
                color: "#fff",
                border: "none",
                borderRadius: "8px",
                marginTop: "16px",
                cursor: "pointer",
              }}
            >
              Закрыть
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default AuthModal;
