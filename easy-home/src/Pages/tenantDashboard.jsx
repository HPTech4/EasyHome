import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import TenantProfile from '../components/Tenant/TenantProfile';



// Import your dashboard subcomponents
import TenantOverview from '../components/Tenant/TenantOverview';
import TenantProperty from '../components/Tenant/TenantProperty';
import TenantRent from '../components/Tenant/TenantRent';


import './landlordDashboard.css';


const tabs = ['Overview', 'My Property', 'Rent','Notifications', 'Profile',  'Settings'];

// Reusable hook for persisting state in localStorage
function useLocalStorage(key, initial) {
  const [state, setState] = useState(() => {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : initial;
    } catch {
      return initial;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(state));
    } catch {}
  }, [key, state]);

  return [state, setState];
}

const TenantDashboard = () => {
  const navigate = useNavigate();

  const stored = localStorage.getItem('user');
  const user = stored ? JSON.parse(stored) : null;

  const [tab, setTab] = useState('Overview');
  const [theme, setTheme] = useLocalStorage('theme', 'light');

  const [properties] = useLocalStorage('properties', []);
  const [favorites, setFavorites] = useLocalStorage('favorites', []); // property IDs
  const [rentedProperty, setRentedProperty] = useLocalStorage('rentedProperty', null);
  const [payments, setPayments] = useLocalStorage('payments', []);
  const [notifications, setNotifications] = useLocalStorage('notifications', []);

  const [profile, setProfile] = useState(() => user || { name: '', email: '', phonenumber: '' });

  useEffect(() => {
    if (theme === 'dark') document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
  }, [theme]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };


  // Pay rent - mock transaction saved to payments
  function payRent({ amount, month }) {
    const id = 'p_' + Date.now();
    const tx = { id, amount, month, date: new Date().toISOString(), status: 'Paid', tenantEmail: profile.email };
    setPayments((prev) => [tx, ...prev]);
    setNotifications((prev) => [
      { id: 'n_' + Date.now(), type: 'payment', text: `Rent paid: $${amount} for ${month}`, read: false, createdAt: new Date().toISOString() },
      ...prev,
    ]);
    toast.success('Payment recorded (mock)');
  }



  function markNotificationRead(id) {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  }

  return (
    <div style={{ display: 'flex', minHeight: '80vh' }}>
      {/* Sidebar */}
      <aside className='dashboard-aside' >
        <h3 style={{ marginTop: 0 }}>Tenant</h3>
        <nav style={{ marginTop: 12 }}>
          {tabs.map((t) => (
            <div key={t} style={{ marginBottom: 8 }}>
              <p className="btn-aside" onClick={() => setTab(t)}>
                {t}
              </p>
            </div>
          ))}
        </nav>

        <div style={{ marginTop: 120 }}>
          <p style={{ marginTop: 0, fontSize: 17, color: '#1E3A8A', fontFamily: 'bold'}}> Signed in as <br /> {user?.name || 'You'}</p>
          <button className="btn-logout" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main style={{ flex: 1, padding: 20 }}>
        <h2>{tab}</h2>

        {tab === 'Overview' && <TenantOverview  favorites={favorites} payments={payments} notifications={notifications} rentedProperty={rentedProperty} onPay={() => setTab('Rent')} onView={() => setTab('My Property')} />}
        {tab === 'My Property' && <TenantProperty rentedProperty={rentedProperty} landlord={properties.find(p=>p.id===rentedProperty?.id)?.landlord} payments={payments} onDownloadReceipt={(tx)=>{
          // create simple JSON receipt download
          const blob = new Blob([JSON.stringify(tx, null, 2)], { type: 'application/json' });
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = `receipt_${tx.id}.json`;
          a.click();
        }} />}
        {tab === 'Rent' && <TenantRent rentedProperty={rentedProperty} payments={payments} onPay={payRent} />}
    

        {tab === 'Notifications' && <section><h4>Notifications</h4><div style={{display:'flex',flexDirection:'column',gap:8}}>{notifications.length===0 && <p>No notifications</p>}{notifications.map(n=> <div key={n.id} className="card" style={{padding:8}}><div style={{display:'flex',justifyContent:'space-between'}}><small>{n.type}</small><small>{new Date(n.createdAt).toLocaleString()}</small></div><p style={{margin:6}}>{n.text}</p><div style={{display:'flex',gap:8}}><button className="btn" onClick={()=>markNotificationRead(n.id)}>{n.read? 'Mark read' : 'Mark read'}</button></div></div>)}</div></section>}
        {tab === 'Profile' && <TenantProfile profile={profile} setProfile={setProfile} />}
        
        {tab === 'Settings' && (
          <section>
            <h4>Settings</h4>
            <button className="btn" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>
              Toggle theme
            </button>
          </section>
        )}
      </main>
    </div>
  );
};

export default TenantDashboard;
