import React from 'react';

/**
 * Reusable StatusBadge component
 * Displays status with color-coded dot and background
 */
export default function StatusBadge({ status }) {
  if (!status) return null;

  const normalized = status.toLowerCase();

  return (
    <span className={`status-badge ${normalized}`}>
      <span className="dot" />
      {status}
    </span>
  );
}
