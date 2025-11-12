import React from 'react';
import { toast } from 'react-toastify';

const LandlordProfile = ({ profile, setProfile, bankInfo, setBankInfo }) => {
    if (!profile) return null;
    return (
        <section>
            <form onSubmit={(e) => { e.preventDefault(); localStorage.setItem('user', JSON.stringify(profile)); toast.success('Profile saved'); }}>
                <label className="form-label">Name</label>
                <input className="form-input" value={profile.name} onChange={e => setProfile({ ...profile, name: e.target.value })} />
                <label className="form-label">Email</label>
                <input className="form-input" value={profile.email} onChange={e => setProfile({ ...profile, email: e.target.value })} />
                <label className="form-label">Phone</label>
                <input className="form-input" value={profile.phonenumber} onChange={e => setProfile({ ...profile, phonenumber: e.target.value })} />
                <div style={{ marginTop: 12 }}>
                    <button className="btn" type="button" onClick={() => { localStorage.setItem('user', JSON.stringify(profile)); toast.success('Profile saved'); }}>Save profile</button>
                </div>
            </form>

            <h4 style={{ marginTop: 18 }}>Bank information</h4>
            <label className="form-label">Account name</label>
            <input className="form-input" value={bankInfo.accountName} onChange={e => setBankInfo({ ...bankInfo, accountName: e.target.value })} />
            <label className="form-label">Account number</label>
            <input className="form-input" value={bankInfo.accountNumber} onChange={e => setBankInfo({ ...bankInfo, accountNumber: e.target.value })} />
            <label className="form-label">Bank</label>
            <input className="form-input" value={bankInfo.bankName} onChange={e => setBankInfo({ ...bankInfo, bankName: e.target.value })} />
            <div style={{ marginTop: 12 }}>
                <button className="btn" onClick={() => { toast.success('Bank info saved'); setBankInfo(bankInfo); }}>Save bank info</button>
            </div>
        </section>
    );
};

export default LandlordProfile;
