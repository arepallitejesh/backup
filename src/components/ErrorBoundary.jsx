import React from 'react';

/**
 * Enterprise React Error Boundary
 * Prevents black/blank screens by catching uncaught render exceptions
 */
export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('BackupGuard ErrorBoundary caught an error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          style={{
            minHeight: '100vh',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: '#090d16',
            color: '#f8fafc',
            fontFamily: 'sans-serif',
            padding: 32,
            textAlign: 'center'
          }}
        >
          <div
            style={{
              maxWidth: 520,
              backgroundColor: '#141f36',
              border: '1px solid #ef4444',
              borderRadius: 12,
              padding: 32,
              boxShadow: '0 20px 25px -5px rgba(0,0,0,0.5)'
            }}
          >
            <div style={{ fontSize: '2.5rem', marginBottom: 12 }}>⚠️</div>
            <h2 style={{ fontSize: '1.4rem', fontWeight: 700, marginBottom: 8, color: '#ef4444' }}>
              Application Render Error
            </h2>
            <p style={{ fontSize: '0.9rem', color: '#94a3b8', marginBottom: 16 }}>
              BackupGuard encountered an unexpected issue while rendering this page:
            </p>
            <div
              style={{
                backgroundColor: '#0b1222',
                border: '1px solid #1e293b',
                borderRadius: 8,
                padding: 12,
                fontFamily: 'monospace',
                fontSize: '0.8rem',
                color: '#f87171',
                textAlign: 'left',
                overflowX: 'auto',
                marginBottom: 20
              }}
            >
              {this.state.error?.toString()}
            </div>
            <button
              onClick={() => window.location.reload()}
              style={{
                backgroundColor: '#2563eb',
                color: '#fff',
                border: 'none',
                padding: '10px 20px',
                borderRadius: 8,
                fontWeight: 600,
                cursor: 'pointer'
              }}
            >
              Reload BackupGuard
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
