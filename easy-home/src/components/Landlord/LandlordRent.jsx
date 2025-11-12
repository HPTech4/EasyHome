import React from 'react';

const LandlordRent = ({ payments = [], onExport = () => {} }) => {
  const totalReceived = payments.filter(p => p.status === 'received').reduce((s,p)=>s + (Number(p.amount)||0), 0);
  const pending = payments.filter(p => p.status !== 'received');

  return (
    <section>
      <h3>Rent Collection</h3>
      <div style={{ display: 'flex', gap: 12, marginBottom: 12 }}>
        <div className="card" style={{ padding: 12 }}>
          <h4>Received (this month)</h4>
          <p style={{ fontSize: 20 }}>₦{totalReceived.toLocaleString()}</p>
        </div>
        <div className="card" style={{ padding: 12 }}>
          <h4>Pending</h4>
          <p style={{ fontSize: 20 }}>{pending.length}</p>
        </div>
      </div>

      <h4>Payments</h4>
      {payments.length === 0 && <p>No payments recorded</p>}
      {payments.map(p => (
        <div key={p.id} className="card" style={{ padding: 12, marginBottom: 8 }}>
          <strong>{p.tenantName || p.payer}</strong>
          <div>₦{Number(p.amount).toLocaleString()} • {p.status}</div>
          <div style={{ color:'#666' }}>{p.note}</div>
        </div>
      ))}

      <div style={{ marginTop: 12 }}>
        <button className="btn" onClick={() => onExport(payments)}>Export report</button>
      </div>
    </section>
  );
};

export default LandlordRent;
