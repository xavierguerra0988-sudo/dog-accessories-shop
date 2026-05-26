import React, { useState, useEffect } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import { ToastProvider } from './context/ToastContext';
import Navbar from './components/Navbar';
import CartSidebar from './components/CartSidebar';
import ProductCard from './components/ProductCard';
import Filters from './components/Filters';
import Login from './pages/Login';
import Register from './pages/Register';
import Checkout from './pages/Checkout';
import PaymentSuccess from './pages/PaymentSuccess';
import AdminPanel from './pages/AdminPanel';
import WhatsAppButton from './components/WhatsAppButton';
import './App.css';

const API_URL = 'http://localhost:5000/api';

function AppContent() {
  const [page, setPage] = useState('home');
  const [products, setProducts] = useState([]);
  const [showCart, setShowCart] = useState(false);
  const [filters, setFilters] = useState({
    search: '',
    category: 'all',
    minPrice: '',
    maxPrice: '',
    sort: 'newest',
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProducts();
  }, [filters]);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (filters.search) params.append('search', filters.search);
      if (filters.category !== 'all') params.append('category', filters.category);
      if (filters.minPrice) params.append('minPrice', filters.minPrice);
      if (filters.maxPrice) params.append('maxPrice', filters.maxPrice);
      if (filters.sort) params.append('sort', filters.sort);

      const res = await fetch(`${API_URL}/products?${params}`);
      const data = await res.json();
      setProducts(data);
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  const renderPage = () => {
    switch (page) {
      case 'login':
        return <Login onNavigate={setPage} />;
      case 'register':
        return <Register onNavigate={setPage} />;
      case 'checkout':
        return <Checkout onNavigate={setPage} />;
      case 'success':
        return <PaymentSuccess onNavigate={setPage} />;
      case 'admin':
        return <AdminPanel onNavigate={setPage} />;
      default:
        return (
          <main className="main-content">
            <Filters filters={filters} setFilters={setFilters} />

            {loading ? (
              <div className="loading">Cargando productos...</div>
            ) : products.length === 0 ? (
              <div className="no-products">
                <p>No se encontraron productos</p>
              </div>
            ) : (
              <div className="products-grid">
                {products.map(product => (
                  <ProductCard key={product._id} product={product} />
                ))}
              </div>
            )}
          </main>
        );
    }
  };

  return (
    <div className="App">
      <Navbar onNavigate={setPage} showCart={showCart} setShowCart={setShowCart} />
      <CartSidebar showCart={showCart} setShowCart={setShowCart} onNavigate={setPage} />
      {renderPage()}
      <WhatsAppButton phoneNumber="+542622340326" />
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <ToastProvider>
        <CartProvider>
          <AppContent />
        </CartProvider>
      </ToastProvider>
    </AuthProvider>
  );
}

export default App;
