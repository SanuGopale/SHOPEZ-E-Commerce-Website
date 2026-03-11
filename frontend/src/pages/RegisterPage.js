import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const RegisterPage = () => {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: '', email: '', password: '', confirm: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password !== form.confirm) { setError('Passwords do not match'); return; }
    setLoading(true);
    setError('');
    try {
      await register(form.username, form.email, form.password);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    }
    setLoading(false);
  };

  return (
    <div className="auth-page">
      <div className="auth-form">
        <h2>Create Account</h2>
        <p style={{textAlign:'center',color:'#666',marginBottom:'1.5rem'}}>Join ShopEZ today</p>
        {error && <div className="alert alert-error">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Username</label>
            <input value={form.username} placeholder="Your name"
              onChange={e => setForm(p => ({...p, username: e.target.value}))} required />
          </div>
          <div className="form-group">
            <label>Email</label>
            <input type="email" value={form.email} placeholder="you@example.com"
              onChange={e => setForm(p => ({...p, email: e.target.value}))} required />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input type="password" value={form.password} placeholder="Min 6 characters"
              onChange={e => setForm(p => ({...p, password: e.target.value}))} required minLength={6} />
          </div>
          <div className="form-group">
            <label>Confirm Password</label>
            <input type="password" value={form.confirm} placeholder="Repeat password"
              onChange={e => setForm(p => ({...p, confirm: e.target.value}))} required />
          </div>
          <button className="btn btn-primary" type="submit" disabled={loading}
            style={{width:'100%',padding:'12px',fontSize:'1rem',marginTop:'0.5rem'}}>
            {loading ? 'Creating Account...' : 'Register'}
          </button>
        </form>
        <p style={{textAlign:'center',marginTop:'1.5rem',color:'#666'}}>
          Already have an account? <Link to="/login" style={{color:'#3f51b5'}}>Login</Link>
        </p>
      </div>
    </div>
  );
};

export default RegisterPage;
