import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const LoginPage = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await login(form.email, form.password);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    }
    setLoading(false);
  };

  return (
    <div className="auth-page">
      <div className="auth-form">
        <h2>Welcome Back</h2>
        <p style={{textAlign:'center',color:'#666',marginBottom:'1.5rem'}}>Login to your ShopEZ account</p>
        {error && <div className="alert alert-error">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Email</label>
            <input type="email" value={form.email} placeholder="you@example.com"
              onChange={e => setForm(p => ({...p, email: e.target.value}))} required />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input type="password" value={form.password} placeholder="••••••••"
              onChange={e => setForm(p => ({...p, password: e.target.value}))} required />
          </div>
          <button className="btn btn-primary" type="submit" disabled={loading}
            style={{width:'100%',padding:'12px',fontSize:'1rem',marginTop:'0.5rem'}}>
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>
        <p style={{textAlign:'center',marginTop:'1.5rem',color:'#666'}}>
          Don't have an account? <Link to="/register" style={{color:'#3f51b5'}}>Register</Link>
        </p>
        <div style={{textAlign:'center',marginTop:'1rem',padding:'10px',background:'#e8eaf6',borderRadius:'6px',fontSize:'0.8rem',color:'#3f51b5'}}>
          Demo Admin: admin@shopez.com / admin123
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
