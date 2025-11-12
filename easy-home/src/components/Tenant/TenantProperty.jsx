import React from 'react';

const TenantProperty = ({ rentedProperty, landlord, payments = [], onDownloadReceipt }) => {
  if (!rentedProperty) return <section><p>You don't have an active rental yet.</p></section>;

  const rentAmount = rentedProperty.rent || rentedProperty.price || 0;

  return (
    <section>
      <div className="card" style={{ padding: 16, marginBottom: 12 }}>
        <h3>{rentedProperty.title || rentedProperty.name}</h3>
        <p>{rentedProperty.location}</p>
        <div style={{ display: 'flex', gap: 12, marginTop: 8 }}>
          <div>
            <strong>Rent</strong>
            <div>${rentAmount}</div>
          </div>
          <div>
            <strong>Landlord</strong>
            <div>{landlord?.name || rentedProperty.landlord || '—'}</div>
            <div style={{ fontSize: 12 }}>{landlord?.contact || 'No contact'}</div>
          </div>
        </div>
      </div>

      <h4>Payment History</h4>
      {payments.length === 0 && <p>No payments recorded yet.</p>}
      {payments.map((tx) => (
        <div key={tx.id} className="card" style={{ padding: 10, marginBottom: 8 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <div>
              <strong>${tx.amount}</strong>
              <div style={{ fontSize: 12 }}>{tx.month || new Date(tx.date).toLocaleDateString()}</div>
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: 12 }}>{tx.status}</div>
                <div style={{ fontSize: 12 }}>{new Date(tx.date).toLocaleString()}</div>
              </div>
              <button className="btn" onClick={() => onDownloadReceipt && onDownloadReceipt(tx)}>Download</button>
            </div>
          </div>
        </div>
      ))}
    </section>
  );
};

export default TenantProperty;
