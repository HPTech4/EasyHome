import React, { useMemo, useState } from 'react';

const TenantRent = ({ rentedProperty, payments = [], onPay }) => {
  const rentAmount = rentedProperty?.rent || rentedProperty?.price || 12000;
  const [month, setMonth] = useState(() => new Date().toISOString().slice(0,7)); // YYYY-MM
  const [filterMonth, setFilterMonth] = useState('');

  const filtered = useMemo(() => {
    if (!filterMonth) return payments;
    return payments.filter(p => (p.month || '').startsWith(filterMonth) || (p.date||'').startsWith(filterMonth));
  }, [payments, filterMonth]);

  function handlePayNow() {
    if (!onPay) return;
    const m = month;
    onPay({ amount: rentAmount, month: m });
  }

  return (
    <section>
      <div className="card" style={{ padding: 12, marginBottom: 12 }}>
        <h3>Rent Payment</h3>
        <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
          <div>
            <div style={{ fontSize: 12 }}>Monthly rent</div>
            <div style={{ fontSize: 20 }}>₦{rentAmount}</div>
          </div>
          <div>
            <label className="form-label">Select month</label>
            <input type="month" className="form-input" value={month} onChange={e=>setMonth(e.target.value)} />
          </div>
          <div>
            <button className="btn" onClick={handlePayNow}>Pay Now</button>
          </div>
        </div>
      </div>

      <h4>Transaction history</h4>
      <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 8 }}>
        <label className="form-label">Filter by month</label>
        <input type="month" className="form-input" value={filterMonth} onChange={e=>setFilterMonth(e.target.value)} />
        <button className="btn" onClick={()=>setFilterMonth('')}>Clear</button>
      </div>

      {filtered.length === 0 && <p>No transactions</p>}
      {filtered.map(tx => (
        <div key={tx.id} className="card" style={{ padding: 8, marginBottom: 8, maxWidth: 650 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <div>
              <strong>₦{tx.amount}</strong>
              <div style={{ fontSize: 12 }}>{ new Date(tx.date).toLocaleDateString()}</div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: 12 }}>{tx.status}</div>
              <div style={{ fontSize: 12 }}>{new Date(tx.date).toLocaleTimeString()}</div>
            </div>
      
          </div>
        </div>
      ))}
    </section>
  );
};

export default TenantRent;
