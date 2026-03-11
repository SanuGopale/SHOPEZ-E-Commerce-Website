import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

const statusClass = (s) => ({
  Pending: 'badge-pending', Processing: 'badge-processing',
  Shipped: 'badge-shipped', Delivered: 'badge-delivered', Cancelled: 'badge-cancelled',
}[s] || '');

const ProfilePage = () => {
  const { user, authHeader } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const location = useLocation();
  const success = location.state?.orderSuccess;

  useEffect(() => {
    axios.get('/api/orders/myorders', authHeader())
      .then(r => { setOrders(r.data); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  return (
    <div className="page">
      <div className="container">
        {success && <div className="alert alert-success" style={{marginBottom:'1rem'}}>🎉 Order placed successfully! Estimated delivery in 7 days.</div>}
        <div className="profile-section">
          <div>
            <div className="profile-card">
              <div className="profile-avatar">
                {user?.username?.[0]?.toUpperCase() || 'U'}
              </div>
              <h3>{user?.username}</h3>
              <p style={{color:'#666',fontSize:'0.9rem'}}>{user?.email}</p>
              <span className="badge" style={{background:'#e8eaf6',color:'#3f51b5',marginTop:'8px',display:'inline-block'}}>
                {user?.usertype === 'admin' ? '👑 Admin' : '🛍️ Customer'}
              </span>
            </div>
          </div>

          <div>
            <div className="admin-card">
              <h2>My Orders ({orders.length})</h2>
              {loading ? (
                <div className="loading">Loading orders...</div>
              ) : orders.length === 0 ? (
                <div className="empty-state"><h3>No orders yet</h3></div>
              ) : (
                <div>
                  {orders.map(order => (
                    <div key={order._id} style={{
                      border:'1px solid #f0f0f0', borderRadius:8, padding:'1rem',
                      marginBottom:'1rem', display:'flex', gap:'1rem'
                    }}>
                      <img src={order.mainImg || 'https://via.placeholder.com/80'} alt={order.title}
                        style={{width:80,height:80,objectFit:'contain',background:'#f5f5f5',borderRadius:6}} />
                      <div style={{flex:1}}>
                        <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start'}}>
                          <h4>{order.title}</h4>
                          <span className={`badge ${statusClass(order.status)}`}>{order.status}</span>
                        </div>
                        <p style={{color:'#666',fontSize:'0.8rem',margin:'4px 0'}}>{order.description?.slice(0,60)}...</p>
                        <div style={{display:'flex',gap:'1rem',fontSize:'0.85rem',flexWrap:'wrap'}}>
                          <span>Qty: {order.quantity}</span>
                          {order.size && <span>Size: {order.size}</span>}
                          <span style={{fontWeight:600}}>₹{(order.price*(1-order.discount/100)*order.quantity).toFixed(0)}</span>
                          <span style={{color:'#666'}}>{order.paymentMethod}</span>
                        </div>
                        <p style={{fontSize:'0.8rem',color:'#888',marginTop:'4px'}}>
                          Ordered: {new Date(order.orderDate).toLocaleDateString()} |
                          Expected: {new Date(order.deliveryDate).toLocaleDateString()}
                        </p>
                        <p style={{fontSize:'0.8rem',color:'#666',marginTop:'4px'}}>
                          📍 {order.address}, {order.pincode}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
