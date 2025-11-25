import React from 'react';

const LandlordOverview = ({ totalProperties=0, totalApplications=0, approved=0, recentProperties=[], extra = {} }) => {
    const { activeTenants = 0, pendingMaintenance = 0, totalMonthlyEarnings = 0 } = extra || {};
    return (
        <section>
            <div style={{ display: 'flex', gap: 12, padding: '15px', margin: '10px', flexWrap: 'wrap' }}>
                <div className="card" style={{ padding: 12, minWidth: 180, flex: '1 1 180px', background: 'linear-gradient(25deg, #1E3A8A, #e6f0ff)' }}>
                    <h4>Total properties</h4>
                    <p style={{ fontSize: 20 }}>{totalProperties}</p>
                </div>
                <div className="card" style={{ padding: 12, minWidth: 180, flex: '1 1 180px', background: 'radial-gradient(at top left, #1f1f1f, #ffffff)' }}>
                    <h4>Active tenants</h4>
                    <p style={{ fontSize: 20 }}>{activeTenants}</p>
                </div>
                <div className="card" style={{ padding: 12, minWidth: 180, flex: '1 1 180px', background: 'linear-gradient(25deg, #007bff, #6b7280 )' }}>
                    <h4>Pending maintenance</h4>
                    <p style={{ fontSize: 20 }}>{pendingMaintenance}</p>
                </div>
                <div className="card" style={{ padding: 12, minWidth: 180, flex: '1 1 180px', background: 'linear-gradient(25deg, #0f2027, #e6f0ff)' }}>
                    <h4>Total monthly earnings</h4>
                    <p style={{ fontSize: 20 }}>₦{Number(totalMonthlyEarnings).toLocaleString()}</p>
                </div>
            </div>

            <h3 style={{ marginTop: 18 }}>Recent properties</h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                {recentProperties.slice(0,4).map(p => (
                    <div key={p.id} className="card" style={{ padding: 12 }}>
                        <strong>{p.title}</strong>
                        <p>{p.location} — ₦{p.price}</p>
                        <p>Views: {p.views || 0}</p>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default LandlordOverview;
