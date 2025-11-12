import React from 'react';

// Simple accessible modal for small forms/actions
export default function Modal({ open, title, onClose, children }) {
  if (!open) return null;
  return (
    <div style={backdropStyle} onClick={onClose} role="dialog" aria-modal="true">
      <div style={modalStyle} onClick={e => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h3 style={{ margin: 0 }}>{title}</h3>
          <button className="btn secondary" onClick={onClose}>Close</button>
        </div>
        <div style={{ marginTop: 12 }}>{children}</div>
      </div>
    </div>
  );
}

const backdropStyle = {
  position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
  background: 'rgba(2,6,23,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 60
};
const modalStyle = { background: 'var(--card)', padding: 18, borderRadius: 12, width: 'min(720px, 96%)', boxShadow: '0 12px 40px rgba(2,6,23,0.4)' };
