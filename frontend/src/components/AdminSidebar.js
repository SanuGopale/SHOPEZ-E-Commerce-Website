import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const AdminSidebar = () => {
  const location = useLocation();
  const isActive = (path) => location.pathname === path ? 'active' : '';

  return (
    <div className="admin-sidebar">
      <h3>Admin Panel</h3>
      <Link to="/admin" className={isActive('/admin')}>📊 Dashboard</Link>
      <Link to="/admin/products" className={isActive('/admin/products')}>📦 Products</Link>
      <Link to="/admin/orders" className={isActive('/admin/orders')}>🛒 Orders</Link>
      <Link to="/admin/users" className={isActive('/admin/users')}>👥 Users</Link>
      <Link to="/" style={{marginTop:'2rem'}}>🏠 Back to Shop</Link>
    </div>
  );
};

export default AdminSidebar;
