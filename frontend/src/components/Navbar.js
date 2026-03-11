import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const { cartCount } = useCart();
  const [search, setSearch] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (search.trim()) navigate(`/products?search=${search}`);
  };

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">ShopEZ</Link>

      <form className="navbar-search" onSubmit={handleSearch}>
        <input
          type="text"
          placeholder="Search Electronics, Fashion, mobiles, etc.,"
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
        <button type="submit">🔍</button>
      </form>

      <div className="navbar-links">
        <Link to="/products">Products</Link>
        {user ? (
          <>
            <Link to="/cart">🛒 Cart {cartCount > 0 && <span style={{background:'#ff6f00',color:'white',borderRadius:'50%',padding:'1px 6px',fontSize:'0.75rem'}}>{cartCount}</span>}</Link>
            <Link to="/profile">Profile</Link>
            {user.usertype === 'admin' && <Link to="/admin">Admin</Link>}
            <button onClick={() => { logout(); navigate('/'); }} className="btn btn-outline" style={{color:'white',borderColor:'white'}}>Logout</button>
          </>
        ) : (
          <Link to="/login" className="btn" style={{background:'white',color:'#3f51b5'}}>Login</Link>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
