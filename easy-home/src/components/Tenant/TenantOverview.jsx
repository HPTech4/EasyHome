import React from 'react';

const TenantOverview = ({ myApps = [], favorites = [], messages = [], payments = [], maintenance = [], notifications = [], rentedProperty = null, onPay, onView }) => {
    const totalRented = rentedProperty ? 1 : 0;
    const openMaintenance = maintenance.filter(m => m.status === 'Pending' || m.status === 'In Progress').length;
    const resolvedMaintenance = maintenance.filter(m => m.status === 'Resolved').length;
    const nextDue = payments && payments.length ? payments.slice().sort((a,b)=> new Date(b.date)-new Date(a.date))[0]?.month : null;

    return (
        <section>
            <div style={{ display: 'flex', gap: 12, padding: '15px', margin: '10px', flexWrap: 'wrap'}}>
                <div className="card" style={{ padding: 12, minWidth: 180, flex: '1 1 180px', background: 'linear-gradient(25deg, #007bff, #6b7280 )'  }}>
                    <h4>Total Rented</h4>
                    <p style={{ fontSize: 20 }}>{totalRented}</p>
                </div>
                <div className="card" style={{ padding: 12, minWidth: 180, flex: '1 1 180px', background: 'linear-gradient(25deg, #007bff, #6b7280 )'  }}>
                    <h4>Rent due</h4>
                    <p style={{ fontSize: 16 }}>{nextDue || 'No due date recorded'}</p>
                </div>
                <div className="card" style={{ padding: 12, minWidth: 180, flex: '1 1 180px', background: 'linear-gradient(25deg, #007bff, #6b7280 )' }}>
                    <h4>Notifications</h4>
                    <p style={{ fontSize: 20 }}>{notifications.length}</p>
                </div>
            </div>

            <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
                <button className="btn" onClick={() => onView && onView()}>View Property Details</button>
                <button className="btn" onClick={() => onPay && onPay()}>Pay Rent</button>
            </div>

            <h3 style={{ marginTop: 18 }}>Recent activity</h3>
            <ul>
                {payments.slice(0,5).map(p => (
                    <li key={p.id}>Payment ${p.amount} — {p.month || new Date(p.date).toLocaleDateString()}</li>
                ))}
                {maintenance.slice(0,5).map(m => (
                    <li key={m.id}>{m.title} — {m.status}</li>
                ))}
                {messages.slice(0,5).map((t,i) => (
                    <li key={i}>Message thread {t.id} — {t.messages?.slice(-1)[0]?.text?.slice(0,60)}</li>
                ))}
            </ul>
        </section>
    );
};

export default TenantOverview;
