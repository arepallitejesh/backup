import React from 'react';

// Common icon properties helper
const baseSvg = (path, size = 18, color = 'currentColor', className = '') => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke={color}
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    {path}
  </svg>
);

const iconDefinitions = {
  Shield: ({ size = 20, color = 'currentColor', className = '' }) =>
    baseSvg(
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />,
      size,
      color,
      className
    ),

  Dashboard: ({ size = 18, color = 'currentColor', className = '' }) =>
    baseSvg(
      <>
        <rect x="3" y="3" width="7" height="9" />
        <rect x="14" y="3" width="7" height="5" />
        <rect x="14" y="12" width="7" height="9" />
        <rect x="3" y="16" width="7" height="5" />
      </>,
      size,
      color,
      className
    ),

  HardDrive: ({ size = 18, color = 'currentColor', className = '' }) =>
    baseSvg(
      <>
        <line x1="22" y1="12" x2="2" y2="12" />
        <path d="M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z" />
        <line x1="6" y1="16" x2="6.01" y2="16" />
        <line x1="10" y1="16" x2="10.01" y2="16" />
      </>,
      size,
      color,
      className
    ),

  History: ({ size = 18, color = 'currentColor', className = '' }) =>
    baseSvg(
      <>
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </>,
      size,
      color,
      className
    ),

  Clock: ({ size = 18, color = 'currentColor', className = '' }) =>
    baseSvg(
      <>
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </>,
      size,
      color,
      className
    ),

  Restore: ({ size = 18, color = 'currentColor', className = '' }) =>
    baseSvg(
      <>
        <polyline points="1 4 1 10 7 10" />
        <path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10" />
      </>,
      size,
      color,
      className
    ),

  Storage: ({ size = 18, color = 'currentColor', className = '' }) =>
    baseSvg(
      <>
        <ellipse cx="12" cy="5" rx="9" ry="3" />
        <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" />
        <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
      </>,
      size,
      color,
      className
    ),

  Bell: ({ size = 18, color = 'currentColor', className = '' }) =>
    baseSvg(
      <>
        <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
        <path d="M13.73 21a2 2 0 0 1-3.46 0" />
      </>,
      size,
      color,
      className
    ),

  Users: ({ size = 18, color = 'currentColor', className = '' }) =>
    baseSvg(
      <>
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </>,
      size,
      color,
      className
    ),

  Settings: ({ size = 18, color = 'currentColor', className = '' }) =>
    baseSvg(
      <>
        <circle cx="12" cy="12" r="3" />
        <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
      </>,
      size,
      color,
      className
    ),

  LogOut: ({ size = 18, color = 'currentColor', className = '' }) =>
    baseSvg(
      <>
        <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
        <polyline points="16 17 21 12 16 7" />
        <line x1="21" y1="12" x2="9" y2="12" />
      </>,
      size,
      color,
      className
    ),

  Search: ({ size = 18, color = 'currentColor', className = '' }) =>
    baseSvg(
      <>
        <circle cx="11" cy="11" r="8" />
        <line x1="21" y1="21" x2="16.65" y2="16.65" />
      </>,
      size,
      color,
      className
    ),

  Plus: ({ size = 18, color = 'currentColor', className = '' }) =>
    baseSvg(
      <>
        <line x1="12" y1="5" x2="12" y2="19" />
        <line x1="5" y1="12" x2="19" y2="12" />
      </>,
      size,
      color,
      className
    ),

  Play: ({ size = 18, color = 'currentColor', className = '' }) =>
    baseSvg(
      <polygon points="5 3 19 12 5 21 5 3" />,
      size,
      color,
      className
    ),

  Pause: ({ size = 18, color = 'currentColor', className = '' }) =>
    baseSvg(
      <>
        <rect x="6" y="4" width="4" height="16" />
        <rect x="14" y="4" width="4" height="16" />
      </>,
      size,
      color,
      className
    ),

  Trash2: ({ size = 18, color = 'currentColor', className = '' }) =>
    baseSvg(
      <>
        <polyline points="3 6 5 6 21 6" />
        <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
        <line x1="10" y1="11" x2="10" y2="17" />
        <line x1="14" y1="11" x2="14" y2="17" />
      </>,
      size,
      color,
      className
    ),

  CheckCircle: ({ size = 18, color = 'currentColor', className = '' }) =>
    baseSvg(
      <>
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
        <polyline points="22 4 12 14.01 9 11.01" />
      </>,
      size,
      color,
      className
    ),

  XCircle: ({ size = 18, color = 'currentColor', className = '' }) =>
    baseSvg(
      <>
        <circle cx="12" cy="12" r="10" />
        <line x1="15" y1="9" x2="9" y2="15" />
        <line x1="9" y1="9" x2="15" y2="15" />
      </>,
      size,
      color,
      className
    ),

  AlertTriangle: ({ size = 18, color = 'currentColor', className = '' }) =>
    baseSvg(
      <>
        <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
        <line x1="12" y1="9" x2="12" y2="13" />
        <line x1="12" y1="17" x2="12.01" y2="17" />
      </>,
      size,
      color,
      className
    ),

  Lock: ({ size = 18, color = 'currentColor', className = '' }) =>
    baseSvg(
      <>
        <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
      </>,
      size,
      color,
      className
    ),

  Server: ({ size = 18, color = 'currentColor', className = '' }) =>
    baseSvg(
      <>
        <rect x="2" y="2" width="20" height="8" rx="2" ry="2" />
        <rect x="2" y="14" width="20" height="8" rx="2" ry="2" />
        <line x1="6" y1="6" x2="6.01" y2="6" />
        <line x1="6" y1="18" x2="6.01" y2="18" />
      </>,
      size,
      color,
      className
    ),

  Download: ({ size = 18, color = 'currentColor', className = '' }) =>
    baseSvg(
      <>
        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
        <polyline points="7 10 12 15 17 10" />
        <line x1="12" y1="15" x2="12" y2="3" />
      </>,
      size,
      color,
      className
    ),

  Eye: ({ size = 18, color = 'currentColor', className = '' }) =>
    baseSvg(
      <>
        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
        <circle cx="12" cy="12" r="3" />
      </>,
      size,
      color,
      className
    ),

  Menu: ({ size = 18, color = 'currentColor', className = '' }) =>
    baseSvg(
      <>
        <line x1="3" y1="12" x2="21" y2="12" />
        <line x1="3" y1="6" x2="21" y2="6" />
        <line x1="3" y1="18" x2="21" y2="18" />
      </>,
      size,
      color,
      className
    ),

  X: ({ size = 18, color = 'currentColor', className = '' }) =>
    baseSvg(
      <>
        <line x1="18" y1="6" x2="6" y2="18" />
        <line x1="6" y1="6" x2="18" y2="18" />
      </>,
      size,
      color,
      className
    ),

  Folder: ({ size = 18, color = 'currentColor', className = '' }) =>
    baseSvg(
      <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />,
      size,
      color,
      className
    ),

  Refresh: ({ size = 18, color = 'currentColor', className = '' }) =>
    baseSvg(
      <>
        <polyline points="23 4 23 10 17 10" />
        <polyline points="1 20 1 14 7 14" />
        <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15" />
      </>,
      size,
      color,
      className
    ),

  ChevronDown: ({ size = 18, color = 'currentColor', className = '' }) =>
    baseSvg(
      <polyline points="6 9 12 15 18 9" />,
      size,
      color,
      className
    ),

  ChevronRight: ({ size = 18, color = 'currentColor', className = '' }) =>
    baseSvg(
      <polyline points="9 18 15 12 9 6" />,
      size,
      color,
      className
    ),

  ChevronLeft: ({ size = 18, color = 'currentColor', className = '' }) =>
    baseSvg(
      <polyline points="15 18 9 12 15 6" />,
      size,
      color,
      className
    ),

  ChevronUp: ({ size = 18, color = 'currentColor', className = '' }) =>
    baseSvg(
      <polyline points="18 15 12 9 6 15" />,
      size,
      color,
      className
    )
};

// Safe Proxy export so missing/unlisted icon access NEVER returns undefined or crashes React
export const Icons = new Proxy(iconDefinitions, {
  get(target, prop) {
    if (prop in target) {
      return target[prop];
    }
    // Safe fallback icon
    return ({ size = 18, color = 'currentColor', className = '' }) =>
      baseSvg(
        <circle cx="12" cy="12" r="10" strokeDasharray="3 3" />,
        size,
        color,
        className
      );
  }
});

export default Icons;
