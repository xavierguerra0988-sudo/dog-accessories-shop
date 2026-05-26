import React, { useEffect } from 'react';
import { useCart } from '../context/CartContext';

const PaymentSuccess = ({ onNavigate }) => {
  const { clearCart } = useCart();

  useEffect(() => {
    clearCart();
  }, []);

  return (
    <div className="success-page">
      <div className="success-card">
        <div className="success-icon">✓</div>
        <h2>¡Pago Exitoso!</h2>
        <p>Tu pedido ha sido procesado correctamente</p>
        <p className="order-info">
          Recibirás un email con los detalles de tu compra
        </p>
        <button onClick={() => onNavigate('home')}>
          Volver a la Tienda
        </button>
      </div>
    </div>
  );
};

export default PaymentSuccess;
