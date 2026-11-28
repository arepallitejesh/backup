import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import StatCard from '../components/StatCard';
import StatusBadge from '../components/StatusBadge';
import BackupTable from '../components/BackupTable';
import Modal from '../components/Modal';
import Loading from '../components/Loading';
import Icons from '../components/Icons';
import { BackupService } from '../services/api';
import { initialStats, initialRecentActivity } from '../services/mockData';

export default function Dashboard() {
  const navigate = useNavigate();
  const [stats, setStats] = useState(initialStats);
  const [activity, setActivity] = useState(initialRecentActivity);
  const [loading, setLoading] = useState(false);
  const [selectedActivity, setSelectedActivity] = useState(null);
  const [quickBackupRunning, setQuickBackupRunning] = useState(false);

  useEffect(() => {
    async function loadData() {
      try {
        const [statsData, actData] = await Promise.all([
          BackupService.getDashboardStats(),
          BackupService.getRecentActivity()
        ]);
        if (statsData) setStats(statsData);
        if (actData) setActivity(actData);
      } catch (err) {
        console.error('Failed to load dashboard data', err);
      }
    }
    loadData();
  }, []);

  const handleInstantBackup = () => {
    setQuickBackupRunning(true);
    setTimeout(() => {
      setQuickBackupRunning(false);
      const newEntry = {
        id: `act-${Date.now().toString().slice(-4)}`,
        name: 'Quick System Snapshot',
        type: 'Incremental',
        size: '1.1 GB',
        date: 'Just now',
        duration: '1 min',
        status: 'Completed',
        destination: 'D:/Backups/QuickSnap'
      };
      setActivity([newEntry, ...activity]);
      if (stats) {
        setStats({
          ...stats,
          totalBackups: stats.totalBackups + 1,
          successfulBackups: stats.successfulBackups + 1,
          lastBackup: 'Just now'
        });
      }
    }, 1500);
  };

  if (loading) {
    return <Loading message="Loading BackupGuard analytics..." />;
  }

  const columns = [
    {
      key: 'name',
      label: 'Backup Name',
      render: (row) => (
        <div className="cell-name-strong">
          <span>{row.name}</span>
          <span className="cell-path-sub">{row.destination}</span>
        </div>
      )
    },
    {
      key: 'type',
      label: 'Backup Type',
      render: (row) => (
        <span style={{ fontWeight: 600, color: 'var(--text-secondary)' }}>
          {row.type}
        </span>
      )
    },
    { key: 'size', label: 'Size' },
    { key: 'date', label: 'Date' },
    { key: 'duration', label: 'Duration' },
    {
      key: 'status',
      label: 'Status',
      render: (row) => <StatusBadge status={row.status} />
    },
    {
      key: 'actions',
      label: 'Actions',
      render: (row) => (
        <div className="table-actions-cell">
          <button
            className="btn-icon"
            title="Inspect Details"
            onClick={() => setSelectedActivity(row)}
          >
            <Icons.Eye size={16} />
          </button>
          <button
            className="btn-icon"
            title="Restore from snapshot"
            onClick={() => navigate('/restore', { state: { selectedSnapshot: row } })}
          >
            <Icons.Restore size={16} />
          </button>
        </div>
      )
    }
  ];

  return (
    <div className="dashboard-page">
      {/* Top 6 Stat Summary Cards */}
      <div className="stat-card-grid">
        <StatCard
          title="Total Backups"
          value={stats.totalBackups}
          subtext="Total executed tasks"
          icon={Icons.HardDrive}
          color="blue"
          badgeText="+8 this week"
          badgeType="positive"
        />
        <StatCard
          title="Successful"
          value={stats.successfulBackups}
          subtext="94.5% success rate"
          icon={Icons.CheckCircle}
          color="green"
          badgeText="Optimal"
          badgeType="positive"
        />
        <StatCard
          title="Failed Backups"
          value={stats.failedBackups}
          subtext="Requires investigation"
          icon={Icons.XCircle}
          color="red"
          badgeText={stats.failedBackups > 0 ? 'Attention' : 'Clean'}
          badgeType="negative"
        />
        <StatCard
          title="Storage Used"
          value={stats.storageUsed}
          subtext="Across all 3 pools"
          icon={Icons.Storage}
          color="cyan"
          badgeText="68% Pool"
          badgeType="positive"
        />
        <StatCard
          title="Storage Available"
          value={stats.storageAvailable}
          subtext="Free disk space"
          icon={Icons.Server}
          color="amber"
          badgeText="Healthy"
          badgeType="positive"
        />
        <StatCard
          title="Last Backup"
          value={stats.lastBackup}
          subtext="Automated daily sync"
          icon={Icons.History}
          color="blue"
        />
      </div>

      {/* Middle Grid: Storage Overview + Quick Action Shortcuts */}
      <div className="dashboard-grid-top">
        <div className="storage-overview-card">
          <div>
            <div className="storage-overview-header">
              <div className="storage-overview-title">
                <Icons.Storage size={20} color="var(--primary)" />
                <span>Primary Storage Allocation</span>
              </div>
              <button
                className="btn btn-outline btn-sm"
                onClick={() => navigate('/storage')}
              >
                Manage Pools
              </button>
            </div>

            <div className="storage-numbers">
              <span className="storage-used-big">{stats.storageUsed}</span>
              <span className="storage-total-label">of {stats.storageTotal} Total Capacity</span>
            </div>

            <div className="storage-progress-bar-container">
              <div
                className="storage-progress-bar"
                style={{ width: `${stats.usedPercentage}%` }}
              />
            </div>
          </div>

          <div className="storage-segments-legend">
            <div className="legend-item">
              <span className="legend-dot" style={{ background: '#3b82f6' }} />
              <span>Databases: 28 GB</span>
            </div>
            <div className="legend-item">
              <span className="legend-dot" style={{ background: '#6366f1' }} />
              <span>Virtual Machines: 22 GB</span>
            </div>
            <div className="legend-item">
              <span className="legend-dot" style={{ background: '#10b981' }} />
              <span>User Documents: 14 GB</span>
            </div>
            <div className="legend-item">
              <span className="legend-dot" style={{ background: '#f59e0b' }} />
              <span>Media Assets: 4 GB</span>
            </div>
          </div>
        </div>

        {/* Quick Action Shortcuts */}
        <div className="quick-actions-card">
          <div className="quick-actions-title">
            <Icons.Play size={18} color="var(--secondary)" />
            <span>Quick Operations</span>
          </div>

          <div className="quick-actions-list">
            <button
              className="quick-action-btn blue"
              onClick={() => navigate('/jobs', { state: { openCreateModal: true } })}
            >
              <div className="quick-action-icon">
                <Icons.Plus size={18} />
              </div>
              <div>
                <div>Create Backup Job</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Define source, destination & schedule</div>
              </div>
            </button>

            <button
              className="quick-action-btn green"
              onClick={handleInstantBackup}
              disabled={quickBackupRunning}
            >
              <div className="quick-action-icon">
                {quickBackupRunning ? <Icons.Refresh size={18} /> : <Icons.Play size={18} />}
              </div>
              <div>
                <div>{quickBackupRunning ? 'Backing up now...' : 'Run Instant Snapshot'}</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Trigger immediate incremental backup</div>
              </div>
            </button>

            <button
              className="quick-action-btn purple"
              onClick={() => navigate('/restore')}
            >
              <div className="quick-action-icon">
                <Icons.Restore size={18} />
              </div>
              <div>
                <div>Restore Point Data</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Recover snapshots to local directory</div>
              </div>
            </button>

            <button
              className="quick-action-btn amber"
              onClick={() => navigate('/alerts')}
            >
              <div className="quick-action-icon">
                <Icons.Bell size={18} />
              </div>
              <div>
                <div>Inspect System Alerts</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Review 1 critical failure alert</div>
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Recent Backup Activity Section */}
      <BackupTable
        title="Recent Backup Activity"
        count={activity.length}
        columns={columns}
        data={activity}
        searchPlaceholder="Filter recent runs..."
        extraActions={
          <button
            className="btn btn-secondary btn-sm"
            onClick={() => navigate('/history')}
          >
            <span>View Full History</span>
            <Icons.History size={15} />
          </button>
        }
      />

      {/* Activity Details Modal */}
      <Modal
        isOpen={Boolean(selectedActivity)}
        onClose={() => setSelectedActivity(null)}
        title="Backup Run Inspection"
        icon={Icons.HardDrive}
        footer={
          <>
            <button
              className="btn btn-secondary"
              onClick={() => setSelectedActivity(null)}
            >
              Close
            </button>
            <button
              className="btn btn-primary"
              onClick={() => {
                const item = selectedActivity;
                setSelectedActivity(null);
                navigate('/restore', { state: { selectedSnapshot: item } });
              }}
            >
              <Icons.Restore size={16} />
              <span>Restore from this Backup</span>
            </button>
          </>
        }
      >
        {selectedActivity && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div className="form-row-2">
              <div>
                <span className="form-hint">Backup Job</span>
                <div style={{ fontWeight: 600, fontSize: '1rem', marginTop: 2 }}>
                  {selectedActivity.name}
                </div>
              </div>
              <div>
                <span className="form-hint">Status</span>
                <div style={{ marginTop: 2 }}>
                  <StatusBadge status={selectedActivity.status} />
                </div>
              </div>
            </div>

            <div className="form-row-2">
              <div>
                <span className="form-hint">Backup Type</span>
                <div style={{ fontWeight: 600 }}>{selectedActivity.type} Backup</div>
              </div>
              <div>
                <span className="form-hint">Archive Size</span>
                <div style={{ fontWeight: 600 }}>{selectedActivity.size}</div>
              </div>
            </div>

            <div>
              <span className="form-hint">Target Storage Destination</span>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.84rem', marginTop: 2, color: 'var(--text-secondary)' }}>
                {selectedActivity.destination}
              </div>
            </div>

            <div className="form-row-2">
              <div>
                <span className="form-hint">Execution Timestamp</span>
                <div>{selectedActivity.date}</div>
              </div>
              <div>
                <span className="form-hint">Duration Elapsed</span>
                <div>{selectedActivity.duration}</div>
              </div>
            </div>

            <div style={{ marginTop: 8, padding: 12, background: 'var(--bg-input)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-subtle)' }}>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: 4 }}>
                SHA-256 Checksum Signature
              </div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', wordBreak: 'break-all', color: 'var(--info)' }}>
                e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
