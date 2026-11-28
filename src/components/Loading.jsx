import React from 'react';

/**
 * Reusable Loading Spinner Component
 */
export default function Loading({ message = 'Loading data...' }) {
  return (
    <div className="loading-container">
      <div className="spinner" />
      <span style={{ color: 'var(--text-muted)', fontSize: '0.88rem' }}>
        {message}
      </span>
    </div>
  );
}
