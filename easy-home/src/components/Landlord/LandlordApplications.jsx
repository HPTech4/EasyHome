import React from 'react';

const LandlordApplications = ({ myApplications = [], properties = [], approveApplication, rejectApplication }) => {
    return (
        <section>
            <h4>Applications</h4>
            {myApplications.length === 0 && <p>No applications yet</p>}
            {myApplications.map(a => (
                <div key={a.id} className="card" style={{ padding: 12, marginBottom: 8 }}>
                    <strong>{a.applicantName}</strong> applied for <em>{(properties.find(p=>p.id===a.propertyId)||{}).title}</em>
                    <p>Status: {a.status}</p>
                    <div style={{ display: 'flex', gap: 8 }}>
                        <button className="btn" onClick={() => approveApplication(a.id)}>Approve</button>
                        <button className="btn" onClick={() => rejectApplication(a.id)}>Reject</button>
                        {a.documents?.map((d, i) => (
                            <div key={i} style={{ padding: 6, borderRadius: 8, background: 'rgba(0,0,0,0.03)' }}><small>{d.name}</small></div>
                        ))}
                    </div>
                </div>
            ))}
        </section>
    );
};

export default LandlordApplications;
