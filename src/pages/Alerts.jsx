import React, { useState, useEffect } from 'react';
import StatusBadge from '../components/StatusBadge';
import Loading from '../components/Loading';
import Icons from '../components/Icons';
import { BackupService } from '../services/api';

export default function Alerts() {
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterSeverity, setFilterSeverity] = useState('all');

  // Notification channels state
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [slackWebhook, setSlackWebhook] = useState(false);
  const [webhookUrl, setWebhookUrl] = useState('https://hooks.slack.com/services/T00/B00/X00');

  useEffect(() => {
    async function fetchAlerts() {
      try {
        const data = await BackupService.getAlerts();
        setAlerts(data);
      } catch (err) {
        console.error('Failed to load alerts', err);
      } finally {
        setLoading(false);
      }
    }
    fetchAlerts();
  }, []);

  const handleAcknowledge = async (id) => {
    const updated = await BackupService.acknowledgeAlert(id);
    setAlerts(alerts.map((a) => (a.id === id ? updated : a)));
  };

  const handleClearAlert = (id) => {
    setAlerts(alerts.filter((a) => a.id !== id));
  };

  const filteredAlerts = alerts.filter((a) => {
    if (filterSeverity === 'all') return true;
    return a.severity.toLowerCase() === filterSeverity.toLowerCase();
  });

  if (loading) {
    return <Loading message="Loading system alert notifications..." />;
  }

  return (
    <div className="alerts-page">
      {/* Filters and Actions Bar */}
      <div className="alerts-filter-bar">
        <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-secondary)' }}>
          Severity Filter:
        </span>
        <button
          className={`filter-chip ${filterSeverity === 'all' ? 'active' : ''}`}
          onClick={() => setFilterSeverity('all')}
        >
          All Incidents ({alerts.length})
        </button>
        <button
  className={`filter-chip ${filterSeverity === 'critical' ? 'active' : ''}`}
  onClick={() => setFilterSeverity('critical')}
>
  Critical ({alerts.filter(
    (a) => (a.severity || '').toLowerCase() === 'critical'
  ).length})
</button>

<button
  className={`filter-chip ${filterSeverity === 'warning' ? 'active' : ''}`}
  onClick={() => setFilterSeverity('warning')}
>
  Warning ({alerts.filter(
    (a) => (a.severity || '').toLowerCase() === 'warning'
  ).length})
</button>

<button
  className={`filter-chip ${filterSeverity === 'info' ? 'active' : ''}`}
  onClick={() => setFilterSeverity('info')}
>
  Info ({alerts.filter(
    (a) => (a.severity || '').toLowerCase() === 'info'
  ).length})
</button>
      </div>

      {/* Alert Feed List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 36 }}>
        {filteredAlerts.length === 0 ? (
          <div className="table-empty-state" style={{ background: 'var(--bg-card)', borderRadius: 'var(--radius-lg)' }}>
            <Icons.CheckCircle className="table-empty-icon" size={42} style={{ color: 'var(--success)' }} />
            <p>No active alerts matching your filter.</p>
          </div>
        ) : (
          filteredAlerts.map((alt) => (
            <div key={alt.id} className={`alert-item-card ${alt.severity}`}>
              <div className="alert-content-left">
                <div className="alert-icon-wrap">
                  {alt.severity === 'critical' ? (
                    <Icons.AlertTriangle size={22} color="var(--danger)" />
                  ) : alt.severity === 'warning' ? (
                    <Icons.AlertTriangle size={22} color="var(--warning)" />
                  ) : (
                    <Icons.CheckCircle size={22} color="var(--info)" />
                  )}
                </div>

                <div>
                  <div className="alert-title-row">
                    <span className="alert-title">{alt.title}</span>
                    <StatusBadge status={alt.severity} />
                    {alt.acknowledged && (
                      <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)', fontWeight: 600 }}>
                        &bull; Acknowledged
                      </span>
                    )}
                  </div>
                  <div className="alert-message">{alt.message}</div>
                  <div className="alert-timestamp" style={{ marginTop: 6 }}>
                    Reported: {alt.createdAt
                   ? new Date(alt.createdAt).toLocaleString()
                    : 'Time unavailable'}
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                {!alt.acknowledged && (
                  <button
                    className="btn btn-outline btn-sm"
                    onClick={() => handleAcknowledge(alt.id)}
                  >
                    <span>Acknowledge</span>
                  </button>
                )}
                <button
                  className="btn-icon danger"
                  title="Dismiss Alert"
                  onClick={() => handleClearAlert(alt.id)}
                >
                  <Icons.X size={16} />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Notification Dispatch Channels */}
      <div className="settings-card">
        <div className="settings-card-header">
          <div className="settings-card-title">Real-Time Dispatch Rules</div>
          <div className="settings-card-subtitle">
            Receive automated alerts via email, Slack, or webhooks whenever a backup job encounters an error.
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <label className="toggle-switch-group">
            <div className="toggle-switch-label">
              <span className="toggle-switch-title">Email Notification Alerts</span>
              <span className="toggle-switch-desc">
                Send emergency failure alerts to registered administrator emails
              </span>
            </div>
            <div className="switch">
              <input
                type="checkbox"
                checked={emailAlerts}
                onChange={(e) => setEmailAlerts(e.target.checked)}
              />
              <span className="slider" />
            </div>
          </label>

          <label className="toggle-switch-group">
            <div className="toggle-switch-label">
              <span className="toggle-switch-title">Slack Incident Webhook</span>
              <span className="toggle-switch-desc">
                Post incident messages into the DevOps alerts channel
              </span>
            </div>
            <div className="switch">
              <input
                type="checkbox"
                checked={slackWebhook}
                onChange={(e) => setSlackWebhook(e.target.checked)}
              />
              <span className="slider" />
            </div>
          </label>

          {slackWebhook && (
            <div className="form-group">
              <label className="form-label">Slack Incoming Webhook URL</label>
              <input
                type="text"
                className="form-input"
                value={webhookUrl}
                onChange={(e) => setWebhookUrl(e.target.value)}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
