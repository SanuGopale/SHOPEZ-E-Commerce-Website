import React from 'react';
import { useNavigate } from 'react-router-dom';

const PLACEHOLDER = 'https://via.placeholder.com/300x300?text=Product';

const ProductCard = ({ product }) => {
  const navigate = useNavigate();
  const discountedPrice = product.price * (1 - product.discount / 100);

  return (
    <div className="product-card" onClick={() => navigate(`/products/${product._id}`)}>
      <img src={product.mainImg || PLACEHOLDER} alt={product.title} onError={e => e.target.src = PLACEHOLDER} />
      <div className="product-card-body">
        <h3>{product.title}</h3>
        <p>{product.description}</p>
        <div className="price-section">
          <span className="price">₹{discountedPrice.toFixed(0)}</span>
          {product.discount > 0 && (
            <>
              <span className="price-original">₹{product.price}</span>
              <span className="discount-badge">{product.discount}% off</span>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
