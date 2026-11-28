import React, { useState } from 'react';
import Icons from '../components/Icons';

export default function Settings() {
  const [activeTab, setActiveTab] = useState('general');

  // General Settings
  const [systemName, setSystemName] = useState('BackupGuard Enterprise');
  const [timezone, setTimezone] = useState('UTC+05:30 (Asia/Kolkata)');
  const [defaultRetentionDays, setDefaultRetentionDays] = useState(30);

  // Backup Engine Defaults
  const [compressionAlgorithm, setCompressionAlgorithm] = useState('ZSTD (High Efficiency)');
  const [encryptionStandard, setEncryptionStandard] = useState('AES-256-GCM');
  const [maxConcurrentJobs, setMaxConcurrentJobs] = useState(4);
  const [verifyChecksumAfterBackup, setVerifyChecksumAfterBackup] = useState(true);

  // Security Settings
  const [enable2FA, setEnable2FA] = useState(true);
  const [sessionTimeout, setSessionTimeout] = useState('30 minutes');
  const [requireStrongPassword, setRequireStrongPassword] = useState(true);

  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  return (
    <div className="settings-page">
      <div className="settings-grid">
        {/* Settings Navigation Sidebar */}
        <div className="settings-nav">
          <button
            className={`settings-nav-btn ${activeTab === 'general' ? 'active' : ''}`}
            onClick={() => setActiveTab('general')}
          >
            <Icons.Settings size={18} />
            <span>General Config</span>
          </button>
          <button
            className={`settings-nav-btn ${activeTab === 'backup' ? 'active' : ''}`}
            onClick={() => setActiveTab('backup')}
          >
            <Icons.HardDrive size={18} />
            <span>Backup Defaults</span>
          </button>
          <button
            className={`settings-nav-btn ${activeTab === 'security' ? 'active' : ''}`}
            onClick={() => setActiveTab('security')}
          >
            <Icons.Shield size={18} />
            <span>Security & Access</span>
          </button>
        </div>

        {/* Settings Content Area */}
        <div className="settings-content">
          {savedSuccess && (
            <div style={{ padding: 14, background: 'var(--success-light)', color: 'var(--success)', borderRadius: 'var(--radius-md)', marginBottom: 20, display: 'flex', alignItems: 'center', gap: 10 }}>
              <Icons.CheckCircle size={18} />
              <span>Settings configuration updated successfully!</span>
            </div>
          )}

          <form onSubmit={handleSave}>
            {/* General Tab */}
            {activeTab === 'general' && (
              <div className="settings-card">
                <div className="settings-card-header">
                  <div className="settings-card-title">General Platform Settings</div>
                  <div className="settings-card-subtitle">
                    Basic identification and regional formatting options for BackupGuard.
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">System Instance Name</label>
                  <input
                    type="text"
                    className="form-input"
                    value={systemName}
                    onChange={(e) => setSystemName(e.target.value)}
                  />
                  <span className="form-hint">Displayed in headers, notifications, and export logs</span>
                </div>

                <div className="form-row-2">
                  <div className="form-group">
                    <label className="form-label">Primary Timezone</label>
                    <select
                      className="form-select"
                      value={timezone}
                      onChange={(e) => setTimezone(e.target.value)}
                    >
                      <option value="UTC+05:30 (Asia/Kolkata)">UTC+05:30 (Asia/Kolkata)</option>
                      <option value="UTC+00:00 (London/UTC)">UTC+00:00 (London/UTC)</option>
                      <option value="UTC-05:00 (America/New_York)">UTC-05:00 (America/New_York)</option>
                      <option value="UTC+08:00 (Asia/Singapore)">UTC+08:00 (Asia/Singapore)</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Default Snapshot Retention (Days)</label>
                    <input
                      type="number"
                      className="form-input"
                      value={defaultRetentionDays}
                      onChange={(e) => setDefaultRetentionDays(e.target.value)}
                    />
                  </div>
                </div>

                <div style={{ marginTop: 24 }}>
                  <button type="submit" className="btn btn-primary">
                    Save General Changes
                  </button>
                </div>
              </div>
            )}

            {/* Backup Engine Defaults Tab */}
            {activeTab === 'backup' && (
              <div className="settings-card">
                <div className="settings-card-header">
                  <div className="settings-card-title">Backup Engine Performance & Compression</div>
                  <div className="settings-card-subtitle">
                    Configure default chunking, compression algorithms, and resource concurrency.
                  </div>
                </div>

                <div className="form-row-2">
                  <div className="form-group">
                    <label className="form-label">Default Compression Algorithm</label>
                    <select
                      className="form-select"
                      value={compressionAlgorithm}
                      onChange={(e) => setCompressionAlgorithm(e.target.value)}
                    >
                      <option value="ZSTD (High Efficiency)">Zstandard (ZSTD) - Fast & High Ratio</option>
                      <option value="GZIP (Standard Deflate)">GZIP (Standard Deflate)</option>
                      <option value="LZ4 (Ultra Fast)">LZ4 - Ultra Fast Low CPU</option>
                      <option value="None">None (Raw Store)</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Default Encryption Standard</label>
                    <select
                      className="form-select"
                      value={encryptionStandard}
                      onChange={(e) => setEncryptionStandard(e.target.value)}
                    >
                      <option value="AES-256-GCM">AES-256-GCM (Authenticated)</option>
                      <option value="ChaCha20-Poly1305">ChaCha20-Poly1305</option>
                      <option value="AES-128-CBC">AES-128-CBC</option>
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Max Concurrent Backup Executions</label>
                  <input
                    type="number"
                    className="form-input"
                    value={maxConcurrentJobs}
                    onChange={(e) => setMaxConcurrentJobs(e.target.value)}
                    min="1"
                    max="16"
                  />
                  <span className="form-hint">Prevents excessive I/O bottleneck on local storage drives</span>
                </div>

                <label className="toggle-switch-group" style={{ margin: '16px 0 24px' }}>
                  <div className="toggle-switch-label">
                    <span className="toggle-switch-title">Verify SHA-256 Checksums Immediately After Backup</span>
                    <span className="toggle-switch-desc">
                      Guarantees zero corrupt archive writes before marking job as completed
                    </span>
                  </div>
                  <div className="switch">
                    <input
                      type="checkbox"
                      checked={verifyChecksumAfterBackup}
                      onChange={(e) => setVerifyChecksumAfterBackup(e.target.checked)}
                    />
                    <span className="slider" />
                  </div>
                </label>

                <div>
                  <button type="submit" className="btn btn-primary">
                    Save Engine Defaults
                  </button>
                </div>
              </div>
            )}

            {/* Security Tab */}
            {activeTab === 'security' && (
              <div className="settings-card">
                <div className="settings-card-header">
                  <div className="settings-card-title">Security & Operator Authentication</div>
                  <div className="settings-card-subtitle">
                    Configure operator session policies, two-factor authentication, and passwords.
                  </div>
                </div>

                <label className="toggle-switch-group" style={{ marginBottom: 16 }}>
                  <div className="toggle-switch-label">
                    <span className="toggle-switch-title">Mandatory Two-Factor Authentication (2FA)</span>
                    <span className="toggle-switch-desc">
                      Require TOTP authenticator app code for all administrators upon login
                    </span>
                  </div>
                  <div className="switch">
                    <input
                      type="checkbox"
                      checked={enable2FA}
                      onChange={(e) => setEnable2FA(e.target.checked)}
                    />
                    <span className="slider" />
                  </div>
                </label>

                <div className="form-group">
                  <label className="form-label">Inactivity Session Timeout</label>
                  <select
                    className="form-select"
                    value={sessionTimeout}
                    onChange={(e) => setSessionTimeout(e.target.value)}
                  >
                    <option value="15 minutes">15 minutes</option>
                    <option value="30 minutes">30 minutes</option>
                    <option value="1 hour">1 hour</option>
                    <option value="4 hours">4 hours</option>
                  </select>
                </div>

                <label className="toggle-switch-group" style={{ margin: '16px 0 24px' }}>
                  <div className="toggle-switch-label">
                    <span className="toggle-switch-title">Enforce High-Entropy Password Policy</span>
                    <span className="toggle-switch-desc">
                      Minimum 12 characters with digits, uppercase and special characters
                    </span>
                  </div>
                  <div className="switch">
                    <input
                      type="checkbox"
                      checked={requireStrongPassword}
                      onChange={(e) => setRequireStrongPassword(e.target.checked)}
                    />
                    <span className="slider" />
                  </div>
                </label>

                <div>
                  <button type="submit" className="btn btn-primary">
                    Update Security Policy
                  </button>
                </div>
              </div>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}
