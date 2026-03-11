import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import AdminSidebar from '../components/AdminSidebar';

const STATUSES = ['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'];

const AdminOrders = () => {
  const { authHeader } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetch = async () => {
    try {
      const { data } = await axios.get('/api/orders', authHeader());
      setOrders(data);
    } catch (err) { console.error(err); }
    setLoading(false);
  };

  useEffect(() => { fetch(); }, []);

  const updateStatus = async (id, status) => {
    try {
      await axios.put(`/api/orders/${id}/status`, { status }, authHeader());
      setOrders(prev => prev.map(o => o._id === id ? { ...o, status } : o));
    } catch (err) { console.error(err); }
  };

  const deleteOrder = async (id) => {
    if (!window.confirm('Delete this order?')) return;
    await axios.delete(`/api/orders/${id}`, authHeader());
    setOrders(prev => prev.filter(o => o._id !== id));
  };

  return (
    <div className="admin-layout">
      <AdminSidebar />
      <div className="admin-content">
        <h1 style={{marginBottom:'1.5rem'}}>Orders ({orders.length})</h1>
        {loading ? <div className="loading">Loading...</div> : (
          <div className="admin-card">
            <table className="data-table">
              <thead>
                <tr><th>Product</th><th>Customer</th><th>Address</th><th>Amount</th><th>Payment</th><th>Date</th><th>Status</th><th>Action</th></tr>
              </thead>
              <tbody>
                {orders.map(o => (
                  <tr key={o._id}>
                    <td>
                      <div style={{display:'flex',alignItems:'center',gap:'8px'}}>
                        <img src={o.mainImg||'https://via.placeholder.com/40'} alt={o.title} style={{width:40,height:40,objectFit:'contain'}} />
                        <span>{o.title}</span>
                      </div>
                    </td>
                    <td>{o.name}<br/><span style={{color:'#888',fontSize:'0.75rem'}}>{o.email}</span></td>
                    <td style={{fontSize:'0.8rem'}}>{o.address?.slice(0,30)}... {o.pincode}</td>
                    <td>₹{(o.price*(1-o.discount/100)*o.quantity).toFixed(0)}</td>
                    <td>{o.paymentMethod}</td>
                    <td>{new Date(o.orderDate).toLocaleDateString()}</td>
                    <td>
                      <select value={o.status} onChange={e => updateStatus(o._id, e.target.value)}
                        style={{padding:'4px',borderRadius:4,border:'1px solid #ddd',fontSize:'0.8rem'}}>
                        {STATUSES.map(s => <option key={s}>{s}</option>)}
                      </select>
                    </td>
                    <td>
                      <button className="btn btn-danger btn-sm" onClick={() => deleteOrder(o._id)}>Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminOrders;
