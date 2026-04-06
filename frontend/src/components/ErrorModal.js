import React from 'react';

function ErrorModal({ message, onClose }) {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
          <div style={{
            width: 36, height: 36, borderRadius: 8,
            background: '#fee2e2', color: '#dc2626',
            display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18
          }}>
            <i className="ri-error-warning-line"></i>
          </div>
          <h2 className="modal-title" style={{ marginBottom: 0 }}>Something went wrong</h2>
        </div>
        <p className="modal-message">{message}</p>
        <button className="modal-close-btn" onClick={onClose}>Dismiss</button>
      </div>
    </div>
  );
}

export default ErrorModal;
