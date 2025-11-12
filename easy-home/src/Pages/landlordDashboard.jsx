import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import Modal from '../components/Modal';
import PropertyForm from '../components/PropertyForm';

import LandlordOverview from '../components/Landlord/LandlordOverview';
import LandlordProfile from '../components/Landlord/LandlordProfile';
import LandlordProperties from '../components/Landlord/LandlordProperties';
import LandlordApplications from '../components/Landlord/LandlordApplications';
import LandlordMessages from '../components/Landlord/LandlordMessages';
import LandlordTenants from '../components/Landlord/LandlordTenants';
import LandlordRent from '../components/Landlord/LandlordRent';
import LandlordMaintenance from '../components/Landlord/LandlordMaintenance';

// Simple in-memory / localStorage-backed landlord dashboard
const defaultTabs = ['Overview', 'Profile', 'Properties', 'Tenants', 'Rent', 'Maintenance', 'Applications', 'Messages', 'Settings'];

function useLocalStorage(key, initial) {
    const [state, setState] = useState(() => {
        try {
            const raw = localStorage.getItem(key);
            return raw ? JSON.parse(raw) : initial;
        } catch (e) {
            return initial;
        }
    });
    useEffect(() => {
        try { localStorage.setItem(key, JSON.stringify(state)); } catch (e) {}
    }, [key, state]);
    return [state, setState];
}

const LandlordDashboard = () => {
    const navigate = useNavigate();
    const stored = localStorage.getItem('user');
    const user = stored ? JSON.parse(stored) : null;

    const [tab, setTab] = useState('Overview');
    const [theme, setTheme] = useLocalStorage('theme', 'light');

    // All properties are stored in localStorage under 'properties'
    const [properties, setProperties] = useLocalStorage('properties', []);

    // Applications: { id, propertyId, applicantName, email, phone, status, documents: [{name, data}] }
    const [applications, setApplications] = useLocalStorage('applications', []);

    // Messages: { id, participants: [userId, otherId], messages: [{from, text, at}] }
    const [messages, setMessages] = useLocalStorage('messages', []);

    // Tenants, maintenance requests, payments
    const [tenants, setTenants] = useLocalStorage('tenants', []);
    const [maintenance, setMaintenance] = useLocalStorage('maintenance', []);
    const [payments, setPayments] = useLocalStorage('payments', []);

    // Profile and bank info stored in user object; we keep a local editable copy
    const [profile, setProfile] = useState(() => user || { name: '', email: '', phonenumber: '', role: 'landlord' });
    const [bankInfo, setBankInfo] = useLocalStorage('landlord_bank', { accountName: '', accountNumber: '', bankName: '' });

    // Property modal state for add/edit using PropertyForm
    const [editing, setEditing] = useState(null); // property id or null
    const [modalOpen, setModalOpen] = useState(false);
    const [modalInitial, setModalInitial] = useState(null);

    useEffect(() => {
        applyTheme(theme);
    }, [theme]);

    function applyTheme(t) {
        try {
            if (t === 'dark') document.documentElement.classList.add('dark');
            else document.documentElement.classList.remove('dark');
        } catch (e) {}
    }

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate('/login');
    };

    // Properties CRUD
    function openAddProperty() {
        setEditing(null);
        setModalInitial(null);
        setModalOpen(true);
        setTab('Properties');
    }

    function openEditProperty(p) {
        setEditing(p.id);
        // pass property fields as initial data to form (images are filename placeholders)
        setModalInitial({ title: p.title, description: p.description, price: p.price, location: p.location, amenities: p.amenities, images: p.images || [] });
        setModalOpen(true);
    }

    function handleSaveProperty(prop) {
        // prop.images is an array of filename placeholders (frontend-only)
        if (!prop.title) return toast.error('Title required');
        if (editing) {
            setProperties(prev => prev.map(p => p.id === editing ? { ...p, ...prop } : p));
            setEditing(null);
        } else {
            const id = 'p_' + Date.now();
            setProperties(prev => {
                const next = [{ ...prop, id, ownerId: user?.id || 'me', views: 0 }, ...prev];
                // After adding a property, navigate to public listings so it appears there.
                try { navigate('/listing'); } catch (e) {}
                return next;
            });
        }
        setModalOpen(false);
        setModalInitial(null);
    }

    function removeProperty(id) {
        if (!window.confirm('Remove property?')) return;
        setProperties(prev => prev.filter(p => p.id !== id));
        // remove related applications
        setApplications(prev => prev.filter(a => a.propertyId !== id));
        toast.success('Property removed');
    }

    // Applications
    function approveApplication(id) {
        setApplications(prev => prev.map(a => a.id === id ? { ...a, status: 'Approved' } : a));
        toast.success('Application approved');
    }
    function rejectApplication(id) {
        setApplications(prev => prev.map(a => a.id === id ? { ...a, status: 'Rejected' } : a));
        toast.info('Application rejected');
    }

    // Messages
    function sendMessage(threadId, text) {
        if (!text) return toast.error('Message cannot be empty');
        setMessages(prev => prev.map(t => t.id === threadId ? { ...t, messages: [...t.messages, { from: user?.id || 'me', text, at: Date.now() }] } : t));
        toast.success('Message sent');
    }

    // Quick stats
    const myProperties = properties.filter(p => (p.ownerId || 'me') === (user?.id || 'me'));
    const myApplications = applications.filter(a => myProperties.find(p => p.id === a.propertyId));
    const totalProperties = myProperties.length;
    const totalApplications = myApplications.length;
    const approved = myApplications.filter(a => a.status === 'Approved').length;

    // Additional stats
    const activeTenants = tenants.filter(t => t.status === 'Active' && (t.landlordId || 'me') === (user?.id || 'me')).length;
    const pendingMaintenance = maintenance.filter(m => m.status !== 'Resolved' && (m.landlordId || 'me') === (user?.id || 'me')).length;
    const totalMonthlyEarnings = payments.filter(p => p.month === new Date().getMonth() + 1 && (p.landlordId || 'me') === (user?.id || 'me')).reduce((s,p)=>s + (Number(p.amount)||0),0);

    return (
        <div style={{ display: 'flex', minHeight: '80vh' }}>
            <aside style={{ width: 250, padding: 20, borderRight: '1px solid #e5e7eb', backgroundColor: '#163169' }}>
                <h3 style={{ marginTop: 0 , fontSize: 35, fontStyle: 'revert-layer', fontFamily: 'cursive', color: '#FFD700'}}>Landlord</h3>
                <p style={{ marginTop: 0, fontSize: 25 }}>{user?.name || 'You'}</p>
                <nav style={{ marginTop: 12 }}>
                    {defaultTabs.map(t => (
                        <div key={t} style={{ marginBottom: 10 }}>
                            <button className="btn" style={{ width: '100%'  }} onClick={() => setTab(t)}>{t}</button>
                        </div>
                    ))}
                </nav>

                <div style={{ marginTop: 20 }}>
                    <button className="btn" onClick={openAddProperty}>+ Add property</button>
                </div>

                <div style={{ marginTop: 12 }}>
                    <label style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                        <input type="checkbox" checked={theme === 'dark'} onChange={e => setTheme(e.target.checked ? 'dark' : 'light')} /> Dark mode
                    </label>
                </div>

                <div style={{ marginTop: 20 }}>
                    <button className="btn" onClick={handleLogout}>Logout</button>
                </div>
            </aside>

            <main style={{ flex: 1, padding: 20 }}>
                <h2>{tab}</h2>

                {tab === 'Overview' && (
                    <LandlordOverview totalProperties={totalProperties} totalApplications={totalApplications} approved={approved} recentProperties={myProperties} extra={{ activeTenants, pendingMaintenance, totalMonthlyEarnings }} />
                )}

                {tab === 'Profile' && (
                    <LandlordProfile profile={profile} setProfile={setProfile} bankInfo={bankInfo} setBankInfo={setBankInfo} />
                )}

                {tab === 'Tenants' && (
                    <LandlordTenants tenants={tenants} onMessage={(id)=>{ setTab('Messages'); /* open thread logic could go here */ }} onView={(id)=>{ /* placeholder for tenant detail view */ }} />
                )}

                {tab === 'Rent' && (
                    <LandlordRent payments={payments} onExport={(data)=>{ /* placeholder: implement CSV export */ alert('Export not implemented in MVP'); }} />
                )}

                {tab === 'Maintenance' && (
                    <LandlordMaintenance requests={maintenance} onUpdateStatus={(id,status)=>{ setMaintenance(prev=> prev.map(r => r.id===id ? {...r, status} : r)); toast.success('Request updated'); }} />
                )}

                {tab === 'Properties' && (
                    <LandlordProperties myProperties={myProperties} openEditProperty={openEditProperty} removeProperty={removeProperty} openAddProperty={openAddProperty} editing={editing} />
                )}

                {/* Property modal (add/edit) */}
                <Modal open={modalOpen} title={editing ? 'Edit property' : 'Add property'} onClose={() => { setModalOpen(false); setModalInitial(null); setEditing(null); }}>
                    <PropertyForm initial={modalInitial || {}} onCancel={() => { setModalOpen(false); setModalInitial(null); setEditing(null); }} onSave={handleSaveProperty} />
                </Modal>

                {tab === 'Applications' && (
                    <LandlordApplications myApplications={myApplications} properties={properties} approveApplication={approveApplication} rejectApplication={rejectApplication} />
                )}

                {tab === 'Messages' && (
                    <LandlordMessages messages={messages} user={user} sendMessage={sendMessage} />
                )}

                {tab === 'Settings' && (
                    <section>
                        <h4>Settings</h4>
                        <p>Theme: {theme}</p>
                        <button className="btn" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>Toggle theme</button>
                    </section>
                )}

            </main>
        </div>
    );
};

export default LandlordDashboard;
