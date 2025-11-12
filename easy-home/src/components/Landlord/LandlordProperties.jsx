import React from 'react';

const LandlordProperties = ({ myProperties = [], openEditProperty, removeProperty, openAddProperty, editing }) => {
    return (
        <section>
            <div style={{ marginBottom: 12 }}>
                <h4>{editing ? 'Edit property' : 'Add property'}</h4>
                <div style={{ marginTop: 8 }}>
                    <button className="btn" onClick={() => openAddProperty()}>{editing ? 'Edit property' : 'Add property'}</button>
                </div>
            </div>

            <h4>Your properties</h4>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                {myProperties.map(p => (
                    <div key={p.id} className="card" style={{ padding: 12 }}>
                        <strong>{p.title}</strong>
                        <p>{p.location} • ₦{p.price}</p>
                        <p>{p.amenities}</p>
                        <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
                            <button className="btn" onClick={() => openEditProperty(p)}>Edit</button>
                            <button className="btn" onClick={() => removeProperty(p.id)}>Remove</button>
                        </div>
                        {(p.images || []).length > 0 && (
                            <div style={{ marginTop: 8 }}>
                                <small>Images (placeholders):</small>
                                <ul>
                                    {(p.images || []).map((n, i) => <li key={i}>{n}</li>)}
                                </ul>
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </section>
    );
};

export default LandlordProperties;
