import React from 'react';

const LandlordTenants = ({ tenants = [], onMessage = () => {}, onView = () => {} }) => {
  return (
    <section>
      <h3>Tenants</h3>
      {tenants.length === 0 && <p>No tenants yet</p>}
      <div style={{ display: 'grid', gap: 12 }}>
        {tenants.map(t => (
          <div key={t.id} className="card" style={{ padding: 12, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <strong>{t.name}</strong>
              <div style={{ color: '#666' }}>{t.email} • {t.phone}</div>
              <div style={{ marginTop: 6 }}><small>Status: {t.status || 'Active'}</small></div>
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <button className="btn" onClick={() => onMessage(t.id)}>Message</button>
              <button className="btn" onClick={() => onView(t.id)}>View</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default LandlordTenants;
