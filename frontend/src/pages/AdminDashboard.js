import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import AdminSidebar from '../components/AdminSidebar';

const AdminDashboard = () => {
  const { authHeader } = useAuth();
  const [stats, setStats] = useState({ users: 0, products: 0, orders: 0, revenue: 0 });
  const [recentOrders, setRecentOrders] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [usersRes, productsRes, ordersRes] = await Promise.all([
          axios.get('/api/users', authHeader()),
          axios.get('/api/products'),
          axios.get('/api/orders', authHeader()),
        ]);
        const revenue = ordersRes.data.reduce((acc, o) => acc + o.price * (1 - o.discount / 100) * o.quantity, 0);
        setStats({ users: usersRes.data.length, products: productsRes.data.length, orders: ordersRes.data.length, revenue });
        setRecentOrders(ordersRes.data.slice(0, 5));
      } catch (err) { console.error(err); }
    };
    fetchData();
  }, []);

  return (
    <div className="admin-layout">
      <AdminSidebar />
      <div className="admin-content">
        <h1 style={{marginBottom:'1.5rem'}}>Dashboard</h1>

        <div className="stats-grid">
          {[
            { label: 'Total Users', value: stats.users, icon: '👥' },
            { label: 'Total Products', value: stats.products, icon: '📦' },
            { label: 'Total Orders', value: stats.orders, icon: '🛒' },
            { label: 'Revenue', value: `₹${stats.revenue.toFixed(0)}`, icon: '💰' },
          ].map(s => (
            <div key={s.label} className="stat-card">
              <div style={{fontSize:'2rem',marginBottom:'8px'}}>{s.icon}</div>
              <h3>{s.value}</h3>
              <p>{s.label}</p>
            </div>
          ))}
        </div>

        <div className="admin-card">
          <h2>Recent Orders</h2>
          {recentOrders.length === 0 ? (
            <p style={{color:'#666'}}>No orders yet</p>
          ) : (
            <table className="data-table">
              <thead>
                <tr>
                  <th>Product</th><th>Customer</th><th>Amount</th><th>Payment</th><th>Status</th>
                </tr>
              </thead>
              <tbody>
                {recentOrders.map(order => (
                  <tr key={order._id}>
                    <td>{order.title}</td>
                    <td>{order.name}<br/><span style={{color:'#888',fontSize:'0.8rem'}}>{order.email}</span></td>
                    <td>₹{(order.price*(1-order.discount/100)*order.quantity).toFixed(0)}</td>
                    <td>{order.paymentMethod}</td>
                    <td><span className={`badge badge-${order.status.toLowerCase()}`}>{order.status}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
