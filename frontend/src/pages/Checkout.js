import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import API_URL from '../config';

const Checkout = ({ onNavigate }) => {
  const { cart, total, clearCart } = useCart();
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [shippingAddress, setShippingAddress] = useState({
    street: '',
    city: '',
    state: '',
    zipCode: '',
    country: '',
  });

  const handleMercadoPago = async () => {
    setLoading(true);

    try {
      const token = localStorage.getItem('token');

      const res = await fetch(`${API_URL}/payment/create-preference`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({
          items: cart.map(item => ({
            id: item._id,
            name: item.name,
            price: item.price,
            quantity: item.quantity,
          })),
          shippingAddress,
        }),
      });

      const data = await res.json();

      if (data.sandbox_init_point) {
        window.location.href = data.sandbox_init_point;
      }
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="checkout-page">
      <h2>Finalizar Compra</h2>

      <div className="checkout-container">
        <div className="checkout-form">
          <h3>Dirección de Envío</h3>
          <div className="form-group">
            <label>Calle</label>
            <input
              type="text"
              value={shippingAddress.street}
              onChange={(e) => setShippingAddress({ ...shippingAddress, street: e.target.value })}
              required
            />
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Ciudad</label>
              <input
                type="text"
                value={shippingAddress.city}
                onChange={(e) => setShippingAddress({ ...shippingAddress, city: e.target.value })}
                required
              />
            </div>
            <div className="form-group">
              <label>Estado</label>
              <input
                type="text"
                value={shippingAddress.state}
                onChange={(e) => setShippingAddress({ ...shippingAddress, state: e.target.value })}
                required
              />
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Código Postal</label>
              <input
                type="text"
                value={shippingAddress.zipCode}
                onChange={(e) => setShippingAddress({ ...shippingAddress, zipCode: e.target.value })}
                required
              />
            </div>
            <div className="form-group">
              <label>País</label>
              <input
                type="text"
                value={shippingAddress.country}
                onChange={(e) => setShippingAddress({ ...shippingAddress, country: e.target.value })}
                required
              />
            </div>
          </div>
        </div>

        <div className="checkout-summary">
          <h3>Resumen del Pedido</h3>
          <div className="order-items">
            {cart.map(item => (
              <div key={item._id} className="order-item">
                <span>{item.name} x{item.quantity}</span>
                <span>${(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>
          <div className="order-total">
            <strong>Total: ${total.toFixed(2)}</strong>
          </div>

          <button
            className="mercadopago-btn"
            onClick={handleMercadoPago}
            disabled={loading || cart.length === 0}
          >
            {loading ? 'Procesando...' : 'Pagar con Mercado Pago'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
