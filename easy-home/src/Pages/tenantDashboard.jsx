import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import TenantProfile from '../components/Tenant/TenantProfile';
import TenantListings from '../components/Tenant/TenantListings';
import TenantApplications from '../components/Tenant/TenantApplications';
import TenantMessages from '../components/Tenant/TenantMessages';

// Import your dashboard subcomponents
import TenantOverview from '../components/Tenant/TenantOverview';
import TenantProperty from '../components/Tenant/TenantProperty';
import TenantRent from '../components/Tenant/TenantRent';
import TenantMaintenance from '../components/Tenant/TenantMaintenance';
// helper: simple file picker prompt returning FileList via input element
function promptFiles() {
  return new Promise((res) => {
    const input = document.createElement('input');
    input.type = 'file';
    input.multiple = true;
    input.onchange = () => res(input.files);
    input.click();
  });
}



const tabs = ['Overview', 'My Property', 'Rent', 'Maintenance', 'Messages', 'Notifications', 'Profile', 'Applications', 'Listings', 'Settings'];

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
  const [applications, setApplications] = useLocalStorage('applications', []);
  const [messages] = useLocalStorage('messages', []);
  const [favorites, setFavorites] = useLocalStorage('favorites', []); // property IDs
  const [rentedProperty, setRentedProperty] = useLocalStorage('rentedProperty', null);
  const [payments, setPayments] = useLocalStorage('payments', []);
  const [maintenance, setMaintenance] = useLocalStorage('maintenance', []);
  const [notifications, setNotifications] = useLocalStorage('notifications', []);

  const [profile, setProfile] = useState(() => user || { name: '', email: '', phonenumber: '' });
  const [filter, setFilter] = useState({ location: '', minPrice: '', maxPrice: '', amenities: '' });

  useEffect(() => {
    if (theme === 'dark') document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
  }, [theme]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  function toggleFavorite(propId) {
    setFavorites((prev) => {
      const exists = prev.includes(propId);
      const next = exists ? prev.filter((id) => id !== propId) : [propId, ...prev];
      toast.success(exists ? 'Removed from favorites' : 'Saved to favorites');
      return next;
    });
  }

  async function applyForProperty(propertyId, docs = []) {
    const id = 'a_' + Date.now();
    const newApp = {
      id,
      propertyId,
      applicantName: profile.name || 'Applicant',
      email: profile.email,
      phone: profile.phonenumber,
      status: 'Pending',
      documents: docs,
    };
    setApplications((prev) => [newApp, ...prev]);
    toast.success('Application submitted');
  }

  function uploadDocs(files) {
    const fileList = Array.from(files || []);
    return Promise.resolve(fileList.map((f) => ({ name: f.name })));
  }

  const filtered = properties.filter((p) => {
    if (filter.location && !p.location?.toLowerCase().includes(filter.location.toLowerCase())) return false;
    const price = Number(p.price || 0);
    if (filter.minPrice && price < Number(filter.minPrice)) return false;
    if (filter.maxPrice && price > Number(filter.maxPrice)) return false;
    if (filter.amenities) {
      const want = filter.amenities
        .split(',')
        .map((s) => s.trim().toLowerCase())
        .filter(Boolean);
      const has = (p.amenities || '').toLowerCase();
      if (!want.every((w) => has.includes(w))) return false;
    }
    return true;
  });

  const myApps = applications.filter((a) => a.email === profile.email);

  // Submit a maintenance request (saves to local 'maintenance' and notifies landlord)
  function submitMaintenance({ title, description, photos = [] }) {
    const id = 'm_' + Date.now();
    const item = {
      id,
      title,
      description,
      photos: photos.map((p) => ({ name: p.name || p })),
      status: 'Pending',
      tenantEmail: profile.email,
      createdAt: new Date().toISOString(),
    };
    setMaintenance((prev) => [item, ...prev]);
    setNotifications((prev) => [
      { id: 'n_' + Date.now(), type: 'maintenance', text: `Maintenance request submitted: ${title}`, read: false, createdAt: new Date().toISOString() },
      ...prev,
    ]);
    toast.success('Maintenance request submitted');
  }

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

  // Simple message send helper adds to messages list and notification
  function sendMessage(threadId, to, text) {
    const mid = 'msg_' + Date.now();
    const next = messages ? [...messages] : [];
    let thread = next.find((t) => t.id === threadId);
    if (!thread) {
      thread = { id: threadId || 't_' + Date.now(), participants: [profile.email, to], messages: [] };
      next.unshift(thread);
    }
    thread.messages.push({ id: mid, from: profile.email, to, text, date: new Date().toISOString() });
    try {
      localStorage.setItem('messages', JSON.stringify(next));
    } catch {}
    toast.success('Message sent');
    setNotifications((prev) => [
      { id: 'n_' + Date.now(), type: 'message', text: `New message: ${text.slice(0, 60)}`, read: false, createdAt: new Date().toISOString() },
      ...prev,
    ]);
  }

  function markNotificationRead(id) {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  }

  return (
    <div style={{ display: 'flex', minHeight: '80vh' }}>
      {/* Sidebar */}
      <aside style={{ width: 220, padding: 18, borderRight: '1px solid #e5e7eb' }}>
        <h3 style={{ marginTop: 0 }}>Tenant</h3>
        <p style={{ marginTop: 0 }}>{user?.name || 'You'}</p>

        <nav style={{ marginTop: 12 }}>
          {tabs.map((t) => (
            <div key={t} style={{ marginBottom: 8 }}>
              <button className="btn" style={{ width: '100%' }} onClick={() => setTab(t)}>
                {t}
              </button>
            </div>
          ))}
        </nav>

        <div style={{ marginTop: 12 }}>
          <label style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            <input
              type="checkbox"
              checked={theme === 'dark'}
              onChange={(e) => setTheme(e.target.checked ? 'dark' : 'light')}
            />
            Dark mode
          </label>
        </div>

        <div style={{ marginTop: 12 }}>
          <button className="btn" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main style={{ flex: 1, padding: 20 }}>
        <h2>{tab}</h2>

        {tab === 'Overview' && <TenantOverview myApps={myApps} favorites={favorites} messages={messages} payments={payments} maintenance={maintenance} notifications={notifications} rentedProperty={rentedProperty} onPay={() => setTab('Rent')} onView={() => setTab('My Property')} />}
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
        {tab === 'Maintenance' && <TenantMaintenance maintenance={maintenance} onSubmit={async (data) => {
            // handle file prompt if photos include FileList
            let photos = data.photos || [];
            if (photos && photos.length && photos[0] instanceof File) {
              photos = Array.from(photos).map((f)=>({ name: f.name }));
            }
            submitMaintenance({ title: data.title, description: data.description, photos });
        }} />}
        {tab === 'Messages' && <TenantMessages messages={messages} user={user} onSend={sendMessage} />}
        {tab === 'Notifications' && <section><h4>Notifications</h4><div style={{display:'flex',flexDirection:'column',gap:8}}>{notifications.length===0 && <p>No notifications</p>}{notifications.map(n=> <div key={n.id} className="card" style={{padding:8}}><div style={{display:'flex',justifyContent:'space-between'}}><small>{n.type}</small><small>{new Date(n.createdAt).toLocaleString()}</small></div><p style={{margin:6}}>{n.text}</p><div style={{display:'flex',gap:8}}><button className="btn" onClick={()=>markNotificationRead(n.id)}>{n.read? 'Mark read' : 'Mark read'}</button></div></div>)}</div></section>}
        {tab === 'Profile' && <TenantProfile profile={profile} setProfile={setProfile} />}
        {tab === 'Applications' && <TenantApplications myApps={myApps} properties={properties} />}
        {tab === 'Listings' && (
          <TenantListings
            properties={properties}
            filtered={filtered}
            filter={filter}
            setFilter={setFilter}
            favorites={favorites}
            toggleFavorite={toggleFavorite}
            onApply={async (propId) => {
              const files = await promptFiles();
              const docs = await uploadDocs(files);
              applyForProperty(propId, docs);
            }}
          />
        )}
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
