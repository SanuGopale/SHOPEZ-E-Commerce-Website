import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const CheckoutPage = () => {
  const { user, authHeader } = useAuth();
  const { cartItems, cartTotal, clearCart } = useCart();
  const navigate = useNavigate();
  const location = useLocation();
  const directProduct = location.state?.product;
  const directSize = location.state?.size || '';
  const directQty = location.state?.quantity || 1;

  const [form, setForm] = useState({
    name: user?.username || '',
    mobile: '',
    email: user?.email || '',
    address: '',
    pincode: '',
    paymentMethod: 'COD',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const items = directProduct ? [{ ...directProduct, sizes: directSize, quantity: directQty }] : cartItems;
  const total = directProduct
    ? directProduct.price * (1 - directProduct.discount / 100) * directQty
    : cartTotal;

  const handleChange = e => setForm(p => ({ ...p, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      for (const item of items) {
        await axios.post('/api/orders', {
          ...form,
          title: item.title,
          description: item.description,
          mainImg: item.mainImg,
          size: item.sizes || item.size || '',
          quantity: item.quantity,
          price: item.price,
          discount: item.discount,
        }, authHeader());
      }
      if (!directProduct) await clearCart();
      navigate('/profile', { state: { orderSuccess: true } });
    } catch (err) {
      setError(err.response?.data?.message || 'Order failed. Try again.');
    }
    setLoading(false);
  };

  return (
    <div className="page">
      <div className="container" style={{maxWidth:'900px'}}>
        <h2 style={{marginBottom:'1.5rem'}}>Checkout</h2>
        <div style={{display:'grid',gridTemplateColumns:'1fr 340px',gap:'2rem'}}>
          <form onSubmit={handleSubmit}>
            <div className="admin-card">
              <h3 style={{marginBottom:'1rem'}}>Delivery Details</h3>
              {error && <div className="alert alert-error">{error}</div>}
              <div className="form-group">
                <label>Full Name</label>
                <input name="name" value={form.name} onChange={handleChange} required />
              </div>
              <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'1rem'}}>
                <div className="form-group">
                  <label>Mobile</label>
                  <input name="mobile" value={form.mobile} onChange={handleChange} required />
                </div>
                <div className="form-group">
                  <label>Email</label>
                  <input name="email" type="email" value={form.email} onChange={handleChange} required />
                </div>
              </div>
              <div className="form-group">
                <label>Address</label>
                <textarea name="address" value={form.address} onChange={handleChange} rows={3} required />
              </div>
              <div className="form-group">
                <label>Pincode</label>
                <input name="pincode" value={form.pincode} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <label>Payment Method</label>
                <select name="paymentMethod" value={form.paymentMethod} onChange={handleChange}>
                  <option value="COD">Cash on Delivery</option>
                  <option value="Online">Online Payment</option>
                </select>
              </div>
            </div>

            <button className="btn btn-secondary" type="submit" disabled={loading}
              style={{width:'100%',padding:'14px',fontSize:'1rem',marginTop:'0.5rem'}}>
              {loading ? 'Placing Order...' : '✅ Place Order'}
            </button>
          </form>

          <div className="cart-summary" style={{height:'fit-content'}}>
            <h3 style={{marginBottom:'1rem'}}>Order Summary</h3>
            {items.map((item, i) => (
              <div key={i} style={{display:'flex',gap:'8px',marginBottom:'12px',alignItems:'center'}}>
                <img src={item.mainImg || 'https://via.placeholder.com/50'} alt={item.title}
                  style={{width:50,height:50,objectFit:'contain',background:'#f5f5f5',borderRadius:4}} />
                <div style={{flex:1}}>
                  <p style={{fontSize:'0.85rem',fontWeight:500}}>{item.title}</p>
                  <p style={{fontSize:'0.8rem',color:'#666'}}>Qty: {item.quantity}</p>
                </div>
                <span style={{fontWeight:600}}>₹{(item.price*(1-item.discount/100)*item.quantity).toFixed(0)}</span>
              </div>
            ))}
            <div className="summary-row summary-total">
              <span>Total</span>
              <span>₹{total.toFixed(0)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
