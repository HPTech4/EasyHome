import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const SearchBar = ({ initial = '' }) => {
  const [q, setQ] = useState(initial || '');
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    // keep input in sync when location changes (e.g., back button)
    const params = new URLSearchParams(location.search);
    const query = params.get('query') || '';
    setQ(query);
  }, [location.search]);

  const submit = (e) => {
    if (e) e.preventDefault();
    const trimmed = (q || '').trim();
    // navigate to listing with query param
    if (trimmed) navigate(`/listing?query=${encodeURIComponent(trimmed)}`);
    else navigate('/listing');
  };

  return (
    <form onSubmit={submit} style={{ display: 'flex', gap: 8, width: '50%' }}>
      <input
        aria-label="Search listings"
        placeholder="Search by city, neighborhood or address"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        style={{ flex: 1, padding: 15, borderRadius: 10, border: '1px solid rgba(0,0,0,0.08)' }}
      />
      <button type="submit" className="btn" style={{ minWidth: 100 }}>Search</button>
    </form>
  );
};

export default SearchBar;
