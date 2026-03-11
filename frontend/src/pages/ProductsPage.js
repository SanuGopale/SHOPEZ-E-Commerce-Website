import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import axios from 'axios';
import ProductCard from '../components/ProductCard';

const CATEGORIES = ['Mobiles', 'Electronics', 'Sports-Equipment', 'Fashion', 'Groceries'];

const ProductsPage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchParams, setSearchParams] = useSearchParams();
  
  const [filters, setFilters] = useState({
    sort: searchParams.get('sort') || '',
    category: searchParams.get('category') || '',
    gender: searchParams.get('gender') || '',
    search: searchParams.get('search') || '',
  });

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const params = new URLSearchParams();
        if (filters.sort) params.set('sort', filters.sort);
        if (filters.category) params.set('category', filters.category);
        if (filters.gender) params.set('gender', filters.gender);
        if (filters.search) params.set('search', filters.search);
        const { data } = await axios.get(`/api/products?${params}`);
        setProducts(data);
      } catch (err) { console.error(err); }
      setLoading(false);
    };
    fetchProducts();
  }, [filters]);

  const updateFilter = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: prev[key] === value ? '' : value }));
  };

  return (
    <div className="page">
      <div className="container">
        <div className="products-page-layout">
          {/* Sidebar Filters */}
          <div className="filters-sidebar">
            <h3>Filters</h3>
            <div className="filter-group">
              <h4>Sort By</h4>
              {[
                { label: 'Popular', value: '' },
                { label: 'Price (low to high)', value: 'price_asc' },
                { label: 'Price (high to low)', value: 'price_desc' },
                { label: 'Discount', value: 'discount' },
              ].map(opt => (
                <label key={opt.value}>
                  <input type="radio" name="sort" checked={filters.sort === opt.value}
                    onChange={() => setFilters(p => ({ ...p, sort: opt.value }))} />
                  {opt.label}
                </label>
              ))}
            </div>

            <div className="filter-group">
              <h4>Categories</h4>
              {CATEGORIES.map(cat => (
                <label key={cat}>
                  <input type="checkbox" checked={filters.category === cat}
                    onChange={() => updateFilter('category', cat)} />
                  {cat}
                </label>
              ))}
            </div>

            <div className="filter-group">
              <h4>Gender</h4>
              {['Men', 'Women', 'Unisex'].map(g => (
                <label key={g}>
                  <input type="checkbox" checked={filters.gender === g}
                    onChange={() => updateFilter('gender', g)} />
                  {g}
                </label>
              ))}
            </div>

            <button className="btn btn-outline" style={{width:'100%',marginTop:'0.5rem'}}
              onClick={() => setFilters({ sort: '', category: '', gender: '', search: '' })}>
              Clear Filters
            </button>
          </div>

          {/* Products */}
          <div>
            <h2 style={{marginBottom:'0.5rem'}}>All Products</h2>
            {filters.search && <p style={{color:'#666',marginBottom:'0.5rem'}}>Results for: "<strong>{filters.search}</strong>"</p>}
            {loading ? (
              <div className="loading">Loading products...</div>
            ) : products.length > 0 ? (
              <div className="products-grid">
                {products.map(p => <ProductCard key={p._id} product={p} />)}
              </div>
            ) : (
              <div className="empty-state">
                <h3>No products found</h3>
                <p>Try adjusting your filters</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductsPage;
