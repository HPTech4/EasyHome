import React, { useState } from 'react';
import { toast } from 'react-toastify';

const TenantProfile = ({ profile, setProfile }) => {
    const [password, setPassword] = useState('');
    const [photoName, setPhotoName] = useState(profile?.photo || '');

    if (!profile) return null;

    function saveProfile() {
        const next = { ...profile, photo: photoName };
        setProfile(next);
        localStorage.setItem('user', JSON.stringify(next));
        toast.success('Profile saved');
    }

    function changePassword() {
        // Placeholder: save to localStorage for demo only (do NOT use in production)
        const u = { ...profile, password: password ? '***' : profile.password };
        setProfile(u);
        localStorage.setItem('user', JSON.stringify(u));
        setPassword('');
        toast.success('Password updated (demo)');
    }

    function handleFile(e) {
        const f = e.target.files && e.target.files[0];
        if (f) setPhotoName(f.name);
    }

    return (
        <section>
            <label className="form-label">Name</label>
            <input className="form-input" value={profile.name} onChange={e => setProfile(p => ({ ...p, name: e.target.value }))} />
            <label className="form-label">Email</label>
            <input className="form-input" value={profile.email} onChange={e => setProfile(p => ({ ...p, email: e.target.value }))} />
            <label className="form-label">Phone</label>
            <input className="form-input" value={profile.phonenumber} onChange={e => setProfile(p => ({ ...p, phonenumber: e.target.value }))} />

            <label className="form-label">Profile picture</label>
            <input type="file" onChange={handleFile} />
            <div style={{ fontSize: 12, marginTop: 6 }}>{photoName || 'No photo'}</div>

            <div style={{ marginTop: 12 }}>
                <button className="btn" onClick={saveProfile}>Save profile</button>
            </div>

            <hr />
            <h4>Change password</h4>
            <input className="form-input" type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="New password" />
            <div style={{ marginTop: 8 }}>
                <button className="btn" onClick={changePassword}>Change password</button>
            </div>
        </section>
    );
};

export default TenantProfile;
