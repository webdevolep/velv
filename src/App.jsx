import React, { useState } from 'react';
import Header from './components/Header';
import Catalog from './pages/Catalog';
import HowToBuy from './pages/HowToBuy';
import Reviews from './pages/Reviews'; // 1. Импортируем отзывы (или из './components/Reviews')
import Footer from './components/Footer';
import AuthModal from './components/AuthModal';

function App() {
  const [view, setView] = useState('catalog');
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [user, setUser] = useState(null);

  return (
    <div className="app">
      <Header 
        setView={setView} 
        onOpenAuth={() => setIsAuthOpen(true)}
        user={user}
        onLogout={() => setUser(null)}
      />

      {/* 2. Обновленное переключение страниц */}
      <main>
        {view === 'catalog' && <Catalog />}
        {view === 'help' && <HowToBuy />}
        {view === 'reviews' && <Reviews currentUser={user} />}
      </main>

      <Footer setView={setView} />

      <AuthModal 
        isOpen={isAuthOpen} 
        onClose={() => setIsAuthOpen(false)} 
        onLogin={(userData) => setUser(userData)} 
      />
    </div>
  );
}

export default App;