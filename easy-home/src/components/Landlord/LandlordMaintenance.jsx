import React from 'react';

const LandlordMaintenance = ({ requests = [], onUpdateStatus = () => {} }) => {
  return (
    <section>
      <h3>Maintenance Requests</h3>
      {requests.length === 0 && <p>No maintenance requests</p>}
      <div style={{ display: 'grid', gap: 12 }}>
        {requests.map(r => (
          <div key={r.id} className="card" style={{ padding: 12 }}>
            <strong>{r.title}</strong>
            <div style={{ color: '#666' }}>{r.description}</div>
            <div style={{ marginTop: 8 }}><small>Status: {r.status}</small></div>
            <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
              {r.status !== 'Resolved' && <button className="btn" onClick={() => onUpdateStatus(r.id, 'In Progress')}>Start</button>}
              {r.status !== 'Resolved' && <button className="btn" onClick={() => onUpdateStatus(r.id, 'Resolved')}>Mark Resolved</button>}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default LandlordMaintenance;
