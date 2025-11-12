import React, { useState } from 'react';

const TenantMaintenance = ({ maintenance = [], onSubmit }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [photos, setPhotos] = useState([]);

  function handleFiles(e) {
    const f = Array.from(e.target.files || []);
    setPhotos(f);
  }

  function submit(e) {
    e.preventDefault();
    if (!title || !description) return alert('Please provide title and description');
    onSubmit({ title, description, photos });
    setTitle(''); setDescription(''); setPhotos([]);
  }

  return (
    <section>
      <h3>Maintenance Requests</h3>
      <form onSubmit={submit} style={{ marginBottom: 12 }}>
        <label className="form-label">Title</label>
        <input className="form-input" value={title} onChange={e=>setTitle(e.target.value)} />
        <label className="form-label">Description</label>
        <textarea className="form-input" value={description} onChange={e=>setDescription(e.target.value)} />
        <label className="form-label">Photos (optional)</label>
        <input type="file" multiple onChange={handleFiles} />
        <div style={{ marginTop: 8 }}>
          <button className="btn" type="submit">Submit Request</button>
        </div>
      </form>

      <h4>All requests</h4>
      {maintenance.length === 0 && <p>No requests submitted yet.</p>}
      {maintenance.map(m => (
        <div key={m.id} className="card" style={{ padding: 8, marginBottom: 8 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <div>
              <strong>{m.title}</strong>
              <div style={{ fontSize: 12 }}>{m.description}</div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: 12 }}>{m.status}</div>
              <div style={{ fontSize: 12 }}>{new Date(m.createdAt).toLocaleString()}</div>
            </div>
          </div>
        </div>
      ))}
    </section>
  );
};

export default TenantMaintenance;
