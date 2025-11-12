import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../App.css';
import { useTheme } from '../contexts/ThemeContext';

// Navbar is simplified and role-aware. It reads auth from localStorage (frontend-only).
const Navbar = () => {
  const navigate = useNavigate();
  const [isHovered, setIsHovered] = useState(false);
  const { theme, setTheme } = useTheme();

  const stored = localStorage.getItem('user');
  const user = stored ? JSON.parse(stored) : null;
  const isAuthenticated = !!(localStorage.getItem('token') || user);
  const role = user?.role;

  function handleLogout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  }

  return (
    <header className="navbar">
      <div className="nav-left">
        <Link to="/" className="logo">EasyHome</Link>
      </div>

      <nav className="nav-links">
        <Link to="/" className="nav-link">Home</Link>
        <Link to="/listing" className="nav-link">Listings</Link>
        {/* show dashboard link when authenticated */}
        {isAuthenticated && role === 'landlord' && <Link to="/landlord" className="nav-link">Dashboard</Link>}
        {isAuthenticated && role === 'tenant' && <Link to="/tenant" className="nav-link">Dashboard</Link>}
      </nav>

      <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
        <button className="btn" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>{theme === 'dark' ? '☀️' : '🌙'}</button>

        {!isAuthenticated ? (
          <Link
            to="/login"
            className="btn"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            style={{ background: isHovered ? 'var(--primary)' : undefined }}
          >
            Sign in
          </Link>
        ) : (
          <button onClick={handleLogout} className="btn secondary">Logout</button>
        )}
      </div>
    </header>
  );
};

export default Navbar;
