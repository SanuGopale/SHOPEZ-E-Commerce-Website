import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const CartPage = () => {
  const { cartItems, cartTotal, removeFromCart, updateQuantity, loading } = useCart();
  const navigate = useNavigate();

  if (loading) return <div className="loading">Loading cart...</div>;

  return (
    <div className="page">
      <div className="container">
        <h2 style={{marginBottom:'1.5rem'}}>Shopping Cart ({cartItems.length} items)</h2>
        {cartItems.length === 0 ? (
          <div className="empty-state">
            <h3>Your cart is empty</h3>
            <p style={{marginBottom:'1rem'}}>Add some products to get started</p>
            <Link to="/products" className="btn btn-primary">Shop Now</Link>
          </div>
        ) : (
          <div className="cart-page">
            <div>
              {cartItems.map(item => {
                const disc = item.price * (1 - item.discount / 100);
                return (
                  <div key={item._id} className="cart-item">
                    <img src={item.mainImg || 'https://via.placeholder.com/90'} alt={item.title}
                      onError={e => e.target.src = 'https://via.placeholder.com/90'} />
                    <div className="cart-item-info">
                      <h3>{item.title}</h3>
                      {item.sizes && <p>Size: {item.sizes}</p>}
                      <div className="price-section">
                        <span className="price">₹{(disc * item.quantity).toFixed(0)}</span>
                        {item.discount > 0 && <span className="discount-badge">{item.discount}% off</span>}
                      </div>
                      <div className="qty-control">
                        <button onClick={() => item.quantity > 1 ? updateQuantity(item._id, item.quantity - 1) : removeFromCart(item._id)}>-</button>
                        <span>{item.quantity}</span>
                        <button onClick={() => updateQuantity(item._id, item.quantity + 1)}>+</button>
                      </div>
                    </div>
                    <button className="btn btn-danger btn-sm" onClick={() => removeFromCart(item._id)}
                      style={{alignSelf:'flex-start'}}>✕</button>
                  </div>
                );
              })}
            </div>

            <div className="cart-summary">
              <h3 style={{marginBottom:'1rem'}}>Order Summary</h3>
              {cartItems.map(item => (
                <div key={item._id} className="summary-row">
                  <span>{item.title} × {item.quantity}</span>
                  <span>₹{(item.price * (1 - item.discount / 100) * item.quantity).toFixed(0)}</span>
                </div>
              ))}
              <div className="summary-row summary-total">
                <span>Total</span>
                <span>₹{cartTotal.toFixed(0)}</span>
              </div>
              <button className="btn btn-secondary" style={{width:'100%',padding:'12px',marginTop:'1rem',fontSize:'1rem'}}
                onClick={() => navigate('/checkout')}>
                Proceed to Checkout →
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CartPage;
