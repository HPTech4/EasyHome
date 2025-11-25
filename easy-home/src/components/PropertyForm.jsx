import React, { useState, useEffect } from 'react';
import './propertyform.css';

// PropertyForm: used by landlord dashboard to add/edit property
// IMPORTANT: This frontend-only form stores image filenames as placeholders.
// TODO (backend): replace file placeholders with real upload endpoint; send files and receive URLs.

export default function PropertyForm({ initial = {}, onCancel, onSave }) {
  const [form, setForm] = useState({ title: '', description: '', price: '', location: '', amenities: '', images: [], ...initial });

  useEffect(() => setForm(f => ({ ...f, ...initial })), [initial]);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  }

  function handleFiles(e) {
    // Only store filename placeholders to avoid heavy localStorage usage
    const files = Array.from(e.target.files || []);
    const names = files.map(f => f.name);
    setForm(prev => ({ ...prev, images: [...(prev.images || []), ...names] }));
  }

  function removeImage(name) {
    setForm(prev => ({ ...prev, images: (prev.images || []).filter(n => n !== name) }));
  }

  function submit(e) {
    e.preventDefault();
    // onSave receives a property object; backend integration point here
    onSave(form);
  }

  return (
    <form onSubmit={submit}>
      <label>Title</label>
      <input name="title" value={form.title} onChange={handleChange} />

      <label>Description</label>
      <textarea name="description" value={form.description} onChange={handleChange} />

      <div style={{ display: 'flex', gap: 8 }}>
        <div style={{ flex: 1 }}>
          <label>Price</label>
          <input name="price" value={form.price} onChange={handleChange} />
        </div>
        <div style={{ flex: 1 }}>
          <label>Location</label>
          <input name="location" value={form.location} onChange={handleChange} />
        </div>
      </div>

      <label>Amenities (comma-separated)</label>
      <input name="amenities" value={form.amenities} onChange={handleChange} />

      <label>Images (select files) — stored as filename placeholders</label>
      <input type="file" multiple onChange={handleFiles} />
      <div style={{ display: 'flex', gap: 8, marginTop: 8, flexWrap: 'wrap' }}>
        {(form.images || []).map((img) => (
          <div key={img} className="card" style={{ padding: 8 }}>
            <small>{img}</small>
            <div style={{ marginTop: 6 }}>
              <button type="button" className="btn secondary" onClick={() => removeImage(img)}>Remove</button>
            </div>
          </div>
        ))}
      </div>

      <div style={{ marginTop: 12, display: 'flex', gap: 8 }}>
        <button className="btn" type="submit">Save</button>
        <button type="button" className="btn secondary" onClick={onCancel}>Cancel</button>
      </div>
    </form>
  );
}
