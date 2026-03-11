import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const ProductDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [selectedSize, setSelectedSize] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [msg, setMsg] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get(`/api/products/${id}`)
      .then(r => { setProduct(r.data); setLoading(false); })
      .catch(() => setLoading(false));
  }, [id]);

  const handleAddToCart = async () => {
    if (!user) { navigate('/login'); return; }
    if (product.sizes?.length > 0 && !selectedSize) { setMsg('Please select a size'); return; }
    const ok = await addToCart(product, selectedSize, quantity);
    setMsg(ok ? '✅ Added to cart!' : '❌ Failed to add');
    setTimeout(() => setMsg(''), 3000);
  };

  const handleBuyNow = () => {
    if (!user) { navigate('/login'); return; }
    navigate('/checkout', { state: { product, size: selectedSize, quantity } });
  };

  if (loading) return <div className="loading">Loading...</div>;
  if (!product) return <div className="container"><h2>Product not found</h2></div>;

  const discountedPrice = product.price * (1 - product.discount / 100);
  const PLACEHOLDER = 'https://via.placeholder.com/500x500?text=Product';

  return (
    <div className="page">
      <div className="container">
        <div className="product-detail">
          <div className="product-detail-img">
            <img src={product.mainImg || PLACEHOLDER} alt={product.title}
              onError={e => e.target.src = PLACEHOLDER} />
          </div>

          <div className="product-detail-info">
            <p style={{color:'#888',fontSize:'0.85rem',marginBottom:'4px'}}>{product.category} · {product.gender}</p>
            <h1>{product.title}</h1>
            <p style={{color:'#666',margin:'1rem 0',lineHeight:'1.6'}}>{product.description}</p>

            <div className="price-section" style={{marginBottom:'1.5rem'}}>
              <span className="big-price">₹{discountedPrice.toFixed(0)}</span>
              {product.discount > 0 && (
                <>
                  <span className="price-original" style={{fontSize:'1.1rem'}}>₹{product.price}</span>
                  <span className="discount-badge" style={{fontSize:'0.9rem'}}>{product.discount}% OFF</span>
                </>
              )}
            </div>

            {product.sizes?.length > 0 && (
              <div style={{marginBottom:'1.5rem'}}>
                <h4 style={{marginBottom:'8px'}}>Select Size</h4>
                <div className="sizes-grid">
                  {product.sizes.map(s => (
                    <button key={s} className={`size-btn ${selectedSize === s ? 'active' : ''}`}
                      onClick={() => setSelectedSize(s)}>{s}</button>
                  ))}
                </div>
              </div>
            )}

            <div style={{display:'flex',alignItems:'center',gap:'1rem',marginBottom:'1.5rem'}}>
              <label style={{fontWeight:500}}>Qty:</label>
              <div className="qty-control">
                <button onClick={() => setQuantity(q => Math.max(1, q - 1))}>-</button>
                <span>{quantity}</span>
                <button onClick={() => setQuantity(q => q + 1)}>+</button>
              </div>
            </div>

            {msg && <div className={`alert ${msg.includes('✅') ? 'alert-success' : 'alert-error'}`}>{msg}</div>}

            <div style={{display:'flex',gap:'1rem',flexWrap:'wrap'}}>
              <button className="btn btn-outline" onClick={handleAddToCart} style={{flex:1}}>🛒 Add to Cart</button>
              <button className="btn btn-secondary" onClick={handleBuyNow} style={{flex:1}}>⚡ Buy Now</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;
