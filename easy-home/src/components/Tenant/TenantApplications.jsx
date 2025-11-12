import React from 'react';

const TenantApplications = ({ myApps = [], properties = [] }) => {
    return (
        <section>
            <h4>Your applications</h4>
            {myApps.length === 0 && <p>No applications yet</p>}
            {myApps.map(a => (
                <div key={a.id} className="card" style={{ padding: 12, marginBottom: 8 }}>
                    <strong>{(properties.find(p=>p.id===a.propertyId)||{}).title}</strong>
                    <p>Status: {a.status}</p>
                    <div style={{ display: 'flex', gap: 8, flexDirection: 'column' }}>
                        {a.documents?.map((d, i) => <div key={i}><small>{d.name}</small></div>)}
                    </div>
                </div>
            ))}
        </section>
    );
};

export default TenantApplications;
