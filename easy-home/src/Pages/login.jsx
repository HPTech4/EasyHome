import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

const Login = () => {
  const [form, setForm] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
  };

  // Submit to backend
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.email || !form.password) {
      toast.error('Please enter email and password');
      return;
    }

    setLoading(true);
    try {
      const res = await axios.post('http://localhost:5000/api/auth/login', { email: form.email, password: form.password });
      // Expect backend to return { token, user }
      const token = res.data?.token;
      const user = res.data?.user;
      if (token) localStorage.setItem('token', token);
      if (user) localStorage.setItem('user', JSON.stringify(user));

      toast.success( 'Login successful');

      const role = user?.role || 'tenant';
      if (role === 'landlord') navigate('/landlord');
      else navigate('/tenant');
    } catch (err) {
      console.error('Login error', err?.response?.data || err.message);
      toast.error('Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ display:'flex', minHeight:'100vh', alignItems:'center', justifyContent:'center', backgroundColor:'#f7fafc' }}>
      <form onSubmit={handleSubmit} className="form-card" style={{ width:'100%', maxWidth:460, background:'#fff', borderRadius:12, boxShadow:'0 2px 10px rgba(0,0,0,0.1)' }}>
        <div className="card-header" style={{ marginBottom: 16 }}>
          <h2 style={{ margin: 0 }}>Sign in to EasyHome</h2>
        </div>

        <div style={{ marginBottom: 12 }}>
          <label className="form-label">Email</label>
          <input name='email' type='email' value={form.email} onChange={handleChange} className="form-input" placeholder='you@example.com' required />
        </div>

        <div style={{ marginBottom: 12 }}>
          <label className="form-label">Password</label>
          <input name='password' type='password' value={form.password} onChange={handleChange} className="form-input" required />
        </div>

        <div style={{ marginTop: 18, display:'flex', gap:8 }}>
          <button type='submit' className="btn" style={{ flex:1 }} disabled={loading}>{loading ? 'Signing in...' : 'Sign In'}</button>
          <a href='/register' className="btn secondary" style={{ padding:'8px 12px' }}>Register</a>
        </div>

      </form>
    </div>
  );
};

export default Login;
