import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const Navbar = ({ onNavigate, showCart, setShowCart }) => {
  const { user, logout, isAdmin } = useAuth();
  const { itemCount } = useCart();
  const [showMenu, setShowMenu] = useState(false);
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem('theme') === 'dark';
  });

  useEffect(() => {
    if (darkMode) {
      document.body.classList.add('dark-mode');
      localStorage.setItem('theme', 'dark');
    } else {
      document.body.classList.remove('dark-mode');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  const toggleTheme = () => {
    setDarkMode(!darkMode);
  };

  return (
    <nav className="navbar">
      <div className="navbar-brand" onClick={() => onNavigate('home')}>
        <div className="logo-container">
            {/* Logo SVG: Huella de Perro */}
            <svg width="180" height="50" viewBox="0 0 180 50" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* Dedos de la Huella */}
              <ellipse cx="15" cy="10" rx="6" ry="9" fill="#FF6F61" transform="rotate(-20 15 10)" />
              <ellipse cx="30" cy="5" rx="6" ry="9" fill="#FF8E53" />
              <ellipse cx="45" cy="10" rx="6" ry="9" fill="#FFB7B2" transform="rotate(20 45 10)" />
              
              {/* Almohadilla Principal */}
              <path d="M30 35C20 35 12 25 15 18C18 11 25 15 30 15C35 15 42 11 45 18C48 25 40 35 30 35Z" fill="url(#paint0_linear)" />
              
              {/* Texto PawParadise */}
              <text x="55" y="32" fontFamily="'Comic Sans MS', cursive, sans-serif" fontSize="22" fontWeight="bold" fill="#FF6F61">
                Paw<tspan fill="#FF8E53">Paradise</tspan>
              </text>
              
              {/* Definición de degradado */}
              <defs>
                <linearGradient id="paint0_linear" x1="15" y1="15" x2="45" y2="35" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#FF6F61" />
                  <stop offset="1" stopColor="#FFB7B2" />
                </linearGradient>
              </defs>
            </svg>
        </div>
      </div>

      <div className="navbar-links">
        <button onClick={() => onNavigate('home')}>Inicio</button>
        {isAdmin && (
          <button onClick={() => onNavigate('admin')}>Admin</button>
        )}
      </div>

      <div className="navbar-actions">
        <button className="theme-toggle" onClick={toggleTheme}>
          {darkMode ? '☀️' : '🌙'}
        </button>
        <button className="cart-btn" onClick={() => setShowCart(!showCart)}>
           ({itemCount})
        </button>

        {user ? (
          <div className="user-menu">
            <button onClick={() => setShowMenu(!showMenu)}>
              👤 {user.name}
            </button>
            {showMenu && (
              <div className="dropdown">
                <button onClick={() => onNavigate('profile')}>Perfil</button>
                <button onClick={logout}>Cerrar Sesión</button>
              </div>
            )}
          </div>
        ) : (
          <button onClick={() => onNavigate('login')}>Iniciar Sesión</button>
        )}
      </div>
    </nav>
  );
};

export default Navbar;