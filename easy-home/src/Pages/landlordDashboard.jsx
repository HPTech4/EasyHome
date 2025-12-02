import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import Modal from '../components/Modal';
import PropertyForm from '../components/PropertyForm';

import LandlordOverview from '../components/Landlord/LandlordOverview';
import LandlordProfile from '../components/Landlord/LandlordProfile';
import LandlordProperties from '../components/Landlord/LandlordProperties';
import LandlordTenants from '../components/Landlord/LandlordTenants';
import LandlordRent from '../components/Landlord/LandlordRent';

import './landlordDashboard.css';


// Simple in-memory / localStorage-backed landlord dashboard
const defaultTabs = ['Overview', 'Profile', 'Properties', 'Tenants', 'Rent', 'Settings'];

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


    // Tenants, maintenance requests, payments
    const [tenants, setTenants] = useLocalStorage('tenants', []);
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
    
    }
    // Quick stats
    const myProperties = properties.filter(p => (p.ownerId || 'me') === (user?.id || 'me'));
    const totalProperties = myProperties.length;

    // Additional stats
    const activeTenants = tenants.filter(t => t.status === 'Active' && (t.landlordId || 'me') === (user?.id || 'me')).length;

    const totalMonthlyEarnings = payments.filter(p => p.month === new Date().getMonth() + 1 && (p.landlordId || 'me') === (user?.id || 'me')).reduce((s,p)=>s + (Number(p.amount)||0),0);

    return (
        <div style={{ display: 'flex', minHeight: '80vh' }}>
            <aside className='dashboard-aside' >
                <h3 style={{ marginTop: 0 }}>Landlord</h3>
                <nav style={{ marginTop: 12 }}>
                    {defaultTabs.map(t => (
                        <div key={t} style={{ marginBottom: 10 }}>
                            <p className="btn-aside" onClick={() => setTab(t)}>{t}</p>
                        </div>
                    ))}
                </nav>
                
                <div style={{ marginTop: 120}}>
                    <p style={{ marginTop: 0, fontSize: 15, color: 'grey', fontFamily: 'bold'}}> Signed in as <br /> {user?.name || 'You'}</p>
                    <button className="btn-logout" onClick={handleLogout}>Logout</button>
                </div>
            </aside>

            <main style={{ flex: 1, padding: 20 }}>
                <h2>{tab}</h2>

                {tab === 'Overview' && (
                    <LandlordOverview totalProperties={totalProperties}  recentProperties={myProperties} extra={{ activeTenants,totalMonthlyEarnings }} />
                )}

                {tab === 'Profile' && (
                    <LandlordProfile profile={profile} setProfile={setProfile} bankInfo={bankInfo} setBankInfo={setBankInfo} />
                )}

                {tab === 'Tenants' && (
                    <LandlordTenants tenants={tenants} onMessage={(id)=>{ setTab('Messages'); /* open thread logic could go here */ }} onView={(id)=>{ /* placeholder for tenant detail view */ }} />
                )}

                {tab === 'Rent' && (
                    <LandlordRent payments={payments} onExport={(data)=>{ /* placeholder: implement CSV export */ toast.info('Export not implemented in MVP'); }} />
                )}

                {tab === 'Properties' && (
                    <LandlordProperties myProperties={myProperties} openEditProperty={openEditProperty} removeProperty={removeProperty} openAddProperty={openAddProperty} editing={editing} />
                )}

                {/* Property modal (add/edit) */}
                <Modal open={modalOpen} title={editing ? 'Edit property' : 'Add property'} onClose={() => { setModalOpen(false); setModalInitial(null); setEditing(null); }}>
                    <PropertyForm initial={modalInitial || {}} onCancel={() => { setModalOpen(false); setModalInitial(null); setEditing(null); }} onSave={handleSaveProperty} />
                </Modal>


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
