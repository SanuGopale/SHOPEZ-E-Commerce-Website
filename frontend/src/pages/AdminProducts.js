import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import AdminSidebar from '../components/AdminSidebar';

const EMPTY = { title:'', description:'', mainImg:'', category:'Mobiles', sizes:'', gender:'Unisex', price:'', discount:'0' };

const AdminProducts = () => {
  const { authHeader } = useAuth();
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState(EMPTY);
  const [editing, setEditing] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [msg, setMsg] = useState('');

  const fetch = async () => {
    const { data } = await axios.get('/api/products');
    setProducts(data);
  };

  useEffect(() => { fetch(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = { ...form, price: Number(form.price), discount: Number(form.discount),
      sizes: form.sizes ? form.sizes.split(',').map(s => s.trim()) : [] };
    try {
      if (editing) {
        await axios.put(`/api/products/${editing}`, payload, authHeader());
        setMsg('Product updated!');
      } else {
        await axios.post('/api/products', payload, authHeader());
        setMsg('Product added!');
      }
      setForm(EMPTY); setEditing(null); setShowForm(false);
      fetch();
    } catch (err) { setMsg(err.response?.data?.message || 'Error'); }
    setTimeout(() => setMsg(''), 3000);
  };

  const handleEdit = (p) => {
    setForm({ ...p, sizes: p.sizes?.join(', ') || '' });
    setEditing(p._id); setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this product?')) return;
    await axios.delete(`/api/products/${id}`, authHeader());
    fetch();
  };

  return (
    <div className="admin-layout">
      <AdminSidebar />
      <div className="admin-content">
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:'1.5rem'}}>
          <h1>Products</h1>
          <button className="btn btn-primary" onClick={() => { setShowForm(!showForm); setEditing(null); setForm(EMPTY); }}>
            {showForm ? 'Cancel' : '+ Add Product'}
          </button>
        </div>

        {msg && <div className="alert alert-success">{msg}</div>}

        {showForm && (
          <div className="admin-card">
            <h2>{editing ? 'Edit Product' : 'Add New Product'}</h2>
            <form onSubmit={handleSubmit}>
              <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'1rem'}}>
                <div className="form-group"><label>Title</label>
                  <input value={form.title} onChange={e => setForm(p=>({...p,title:e.target.value}))} required /></div>
                <div className="form-group"><label>Category</label>
                  <select value={form.category} onChange={e => setForm(p=>({...p,category:e.target.value}))}>
                    {['Mobiles','Electronics','Fashion','Groceries','Sports-Equipment'].map(c => <option key={c}>{c}</option>)}
                  </select></div>
                <div className="form-group"><label>Price (₹)</label>
                  <input type="number" value={form.price} onChange={e => setForm(p=>({...p,price:e.target.value}))} required /></div>
                <div className="form-group"><label>Discount (%)</label>
                  <input type="number" value={form.discount} onChange={e => setForm(p=>({...p,discount:e.target.value}))} /></div>
                <div className="form-group"><label>Gender</label>
                  <select value={form.gender} onChange={e => setForm(p=>({...p,gender:e.target.value}))}>
                    <option>Men</option><option>Women</option><option>Unisex</option>
                  </select></div>
                <div className="form-group"><label>Sizes (comma-separated)</label>
                  <input value={form.sizes} onChange={e => setForm(p=>({...p,sizes:e.target.value}))} placeholder="S, M, L, XL" /></div>
              </div>
              <div className="form-group"><label>Image URL</label>
                <input value={form.mainImg} onChange={e => setForm(p=>({...p,mainImg:e.target.value}))} placeholder="https://..." /></div>
              <div className="form-group"><label>Description</label>
                <textarea value={form.description} onChange={e => setForm(p=>({...p,description:e.target.value}))} rows={3} required /></div>
              <button className="btn btn-primary" type="submit">{editing ? 'Update' : 'Add Product'}</button>
            </form>
          </div>
        )}

        <div className="admin-card">
          <h2>All Products ({products.length})</h2>
          <table className="data-table">
            <thead><tr><th>Image</th><th>Title</th><th>Category</th><th>Price</th><th>Discount</th><th>Actions</th></tr></thead>
            <tbody>
              {products.map(p => (
                <tr key={p._id}>
                  <td><img src={p.mainImg||'https://via.placeholder.com/50'} alt={p.title} style={{width:50,height:50,objectFit:'contain'}} /></td>
                  <td>{p.title}</td>
                  <td>{p.category}</td>
                  <td>₹{p.price}</td>
                  <td>{p.discount}%</td>
                  <td style={{display:'flex',gap:'8px'}}>
                    <button className="btn btn-outline btn-sm" onClick={() => handleEdit(p)}>Edit</button>
                    <button className="btn btn-danger btn-sm" onClick={() => handleDelete(p._id)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminProducts;
