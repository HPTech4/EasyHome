import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import img from '../Assets/house2.jpg';

const Register = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', phonenumber: '', password: '', confirmPassword: '', role: 'tenant', acceptTerms: false });
  const [loading, setLoading] = useState(false);
  const [profilePicFile, setProfilePicFile] = useState(null);
  const [profilePicName, setProfilePicName] = useState('');

  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    if (type === 'checkbox') {
      setForm((p) => ({ ...p, [name]: checked }));
      return;
    }
    setForm((p) => ({ ...p, [name]: value }));
  }

  function handleFileChange(e) {
    const f = e.target.files && e.target.files[0];
    setProfilePicFile(f || null);
    setProfilePicName(f?.name || '');
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (form.password !== form.confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }

    setLoading(true);
    try {
      // If a profile picture is selected, send multipart/form-data.
      let res;
      if (profilePicFile) {
        const fd = new FormData();
        fd.append('profilePic', profilePicFile);
        fd.append('name', form.name);
        fd.append('email', form.email);
        fd.append('password', form.password);
        fd.append('role', form.role);
        fd.append('phonenumber', form.phonenumber);
        res = await axios.post('http://localhost:5000/api/auth/register', fd, { headers: { 'Content-Type': 'multipart/form-data' } });
      } else {
        const payload = {
          name: form.name,
          email: form.email,
          password: form.password,
          role: form.role,
          phonenumber: form.phonenumber,
        };
        res = await axios.post('http://localhost:5000/api/auth/register', payload);
      }

      toast.success(res.data?.msg || 'Registered successfully');
      navigate('/login');
    } catch (err) {
      console.error('Register error', err?.response?.data || err.message);
      toast.error(err?.response?.data?.msg || 'Registration failed');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={styles.page} className="container">
      <div style={styles.grid} className="register-grid">
        <div className="card register-side" style={styles.side}>
          <img alt="home" src={img} style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: 12 }} />
        </div>

        <div style={{ ...styles.formWrap }} className="register-form-wrap">
          <form onSubmit={handleSubmit} className="form-card" style={{ width: '100%', maxWidth: 640 }}>
            <div className="card-header">
              <h2 style={{ margin: 0 }}>Create your EasyHome account</h2>
            </div>

            <div className="form-row">
              <div style={{ flex: 1 }}>
                <label className="form-label" htmlFor="name">Full name</label>
                <input id="name" name="name" value={form.name} onChange={handleChange} placeholder="John Doe" className="form-input" required />
              </div>
              <div style={{ flex: 1 }}>
                <label className="form-label">Role</label>
                <div style={{ display: 'flex', gap: 12 }}>
                  <label style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <input type="radio" name="role" value="tenant" checked={form.role === 'tenant'} onChange={handleChange} /> Tenant
                  </label>
                  <label style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <input type="radio" name="role" value="landlord" checked={form.role === 'landlord'} onChange={handleChange} /> Landlord
                  </label>
                </div>
              </div>
            </div>

            <div style={{ marginTop: 12 }}>
              <label className="form-label">Email</label>
              <input id="email" name="email" type="email" value={form.email} onChange={handleChange} placeholder="you@example.com" className="form-input" required />
            </div>

            <div style={{ marginTop: 12 }}>
              <label className="form-label">Phone number</label>
              <input id="phonenumber" name="phonenumber" type="tel" value={form.phonenumber} onChange={handleChange} placeholder="+234 901 234 5678" className="form-input" />
            </div>

            <div className="form-row">
              <div style={{ flex: 1 }}>
                <label className="form-label">Password</label>
                <input id="password" name="password" type="password" value={form.password} onChange={handleChange} placeholder="••••••••" className="form-input" required />
              </div>
              <div style={{ flex: 1 }}>
                <label className="form-label">Confirm Password</label>
                <input id="confirmPassword" name="confirmPassword" type="password" value={form.confirmPassword} onChange={handleChange} placeholder="••••••••" className="form-input" required />
              </div>
            </div>

            <div style={{ marginTop: 12 }}>
              <label className="form-label">Profile picture (optional)</label>
              <input id="profilePic" name="profilePic" type="file" accept="image/*" onChange={handleFileChange} />
              {profilePicName ? <div className="small-muted" style={{ marginTop: 6 }}>Selected: {profilePicName} (will be uploaded)</div> : null}
            </div>

            <div style={{ display: 'flex', alignItems: 'center', marginTop: 12, gap: 8 }}>
              <input id="acceptTerms" name="acceptTerms" checked={form.acceptTerms} type="checkbox" onChange={handleChange} />
              <label htmlFor="acceptTerms" className="small-muted">I agree to the <a href="#" style={{ color: 'var(--primary)' }}>terms and conditions</a></label>
            </div>

            <div style={{ marginTop: 18, display: 'flex', gap: 8 }}>
              <button type="submit" className="btn" style={{ flex: 1 }} disabled={loading}>{loading ? 'Creating...' : 'Create account'}</button>
              <a href="/login" className="btn secondary" style={{ padding: '8px 12px' }}>Sign in</a>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

const styles = {
  page: { padding: '40px 0' },
  grid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 },
  formWrap: { display: 'flex', alignItems: 'center' },
  side: { minHeight: 420 },
};

export default Register;
