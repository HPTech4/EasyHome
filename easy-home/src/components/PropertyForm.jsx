import React, { useState, useEffect } from "react";
import { toast } from 'react-toastify';
import "./propertyform.css";

export default function PropertyForm({ initial = {}, onCancel }) {
  const [form, setForm] = useState({
    title: "",
    description: "",
    price: "",
    location: "",
    amenities: "",
    images: [],
    ...initial
  });

  useEffect(() => setForm((f) => ({ ...f, ...initial })), [initial]);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleFiles(e) {
    const files = Array.from(e.target.files || []);
    setForm((prev) => ({
      ...prev,
      images: files // store actual File objects
    }));
  }

  function removeImage(index) {
    setForm((prev) => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index)
    }));
  }

  // Upload images function with robust error handling
  async function uploadImages(files) {
    const formData = new FormData();
    files.forEach((file) => formData.append("images", file));

    const res = await fetch("http://localhost:5000/upload/images", {
      method: "POST",
      body: formData
    });

    if (!res.ok) {
      let errText = `Upload failed: ${res.status}`;
      try {
        const errBody = await res.json();
        errText = errBody?.message || errBody?.error || JSON.stringify(errBody);
      } catch {}
      throw new Error(errText);
    }

    const data = await res.json();
    return data.urls || [];
  }

  // Submit form with validation and clear error messages
  async function submit(e) {
    e.preventDefault();

    try {
      // basic client validation
      if (!form.title || !form.description || !form.price || !form.location) {
        throw new Error('Please fill title, description, price and location');
      }

      const priceNum = Number(form.price);
      if (Number.isNaN(priceNum) || priceNum <= 0) throw new Error('Price must be a positive number');

      // Upload images if any selected
      let uploadedUrls = [];
      if (form.images && form.images.length > 0) {
        uploadedUrls = await uploadImages(form.images);
      }

      // Prepare property data
      const propertyData = {
        title: form.title,
        description: form.description,
        price: priceNum,
        location: form.location,
        amenities: typeof form.amenities === 'string' ? form.amenities : (form.amenities || ''),
        images: uploadedUrls,
      };

      // Send property to backend
      const res = await fetch("http://localhost:5000/property/add", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(propertyData)
      });

      if (!res.ok) {
        let errMsg = `Server error: ${res.status}`;
        try {
          const body = await res.json();
          errMsg = body?.error || body?.message || JSON.stringify(body);
        } catch {}
        throw new Error(errMsg);
      }

      const saved = await res.json();
      toast.success("Property added successfully");
      if (onCancel) onCancel();
      return saved;
    } catch (err) {
      console.error('Add property error', err);
      toast.error(`Error adding property: ${err.message}`);
    }
  }

  return (
    <form onSubmit={submit}>
      <label>Title</label>
      <input name="title" value={form.title} onChange={handleChange} />

      <label>Description</label>
      <textarea name="description" value={form.description} onChange={handleChange} />

      <div style={{ display: "flex", gap: 8 }}>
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

      <label>Images</label>
      <input type="file" multiple onChange={handleFiles} />

      <div style={{ display: "flex", gap: 8, marginTop: 8, flexWrap: "wrap" }}>
        {form.images.map((img, index) => (
          <div key={index} className="card" style={{ padding: 8 }}>
            <small>{img.name}</small>
            <div style={{ marginTop: 6 }}>
              <button
                type="button"
                className="btn secondary"
                onClick={() => removeImage(index)}
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      <div style={{ marginTop: 12, display: "flex", gap: 8 }}>
        <button className="btn" type="submit">
          Save
        </button>
        <button type="button" className="btn secondary" onClick={onCancel}>
          Cancel
        </button>
      </div>
    </form>
  );
}
