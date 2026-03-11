import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import ProductCard from '../components/ProductCard';

const BANNER = 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=1200&h=400&fit=crop';
const CATEGORIES = [
  { name: 'Fashion', img: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=200&h=150&fit=crop' },
  { name: 'Electronics', img: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=200&h=150&fit=crop' },
  { name: 'Mobiles', img: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=200&h=150&fit=crop' },
  { name: 'Groceries', img: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=200&h=150&fit=crop' },
  { name: 'Sports-Equipment', img: 'https://images.unsplash.com/photo-1517649763962-0c623066013b?w=200&h=150&fit=crop' },
];

const HomePage = () => {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    axios.get('/api/products').then(r => setProducts(r.data.slice(0, 8))).catch(console.error);
  }, []);

  return (
    <div className="page">
      <div className="container">
        {/* Banner */}
        <div className="banner-container">
          <img src={BANNER} alt="Super Sale" style={{width:'100%',height:'280px',objectFit:'cover',borderRadius:'8px'}} />
        </div>

        {/* Categories */}
        <div className="categories-section">
          <h2>Shop by Category</h2>
          <div className="categories-grid">
            {CATEGORIES.map(cat => (
              <div key={cat.name} className="category-card" onClick={() => navigate(`/products?category=${cat.name}`)}>
                <img src={cat.img} alt={cat.name} onError={e => e.target.src='https://via.placeholder.com/200x150'} />
                <span>{cat.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Featured Products */}
        <div style={{marginTop:'2rem'}}>
          <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:'1rem'}}>
            <h2>Featured Products</h2>
            <Link to="/products" className="btn btn-outline">View All</Link>
          </div>
          {products.length > 0 ? (
            <div className="products-grid">
              {products.map(p => <ProductCard key={p._id} product={p} />)}
            </div>
          ) : (
            <div className="empty-state">
              <h3>No products yet</h3>
              <p>Check back soon for amazing deals!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default HomePage;
