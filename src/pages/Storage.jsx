
import React, { useState, useEffect } from 'react';
import StatusBadge from '../components/StatusBadge';
import Modal from '../components/Modal';
import Loading from '../components/Loading';
import Icons from '../components/Icons';
import { BackupService } from '../services/api';

export default function Storage() {
  const [pools, setPools] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const [newPoolName, setNewPoolName] = useState('');
  const [newPoolPath, setNewPoolPath] = useState('');
  const [newPoolType, setNewPoolType] = useState('Local NVMe');
  const [newPoolCapacity, setNewPoolCapacity] = useState('100');

  const [retentionDays, setRetentionDays] = useState(30);
  const [keepLastCount, setKeepLastCount] = useState(10);
  const [autoPruningEnabled, setAutoPruningEnabled] = useState(true);
  const [pruneSuccess, setPruneSuccess] = useState(false);

  useEffect(() => {
    async function loadStorage() {
      try {
        const data = await BackupService.getStoragePools();
        setPools(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error('Failed to load storage pools', err);
      } finally {
        setLoading(false);
      }
    }

    loadStorage();
  }, []);

  const handleAddPool = async (e) => {
    e.preventDefault();

    if (!newPoolName.trim() || !newPoolPath.trim()) return;

    const capacity = Number.parseInt(newPoolCapacity, 10);

    if (!Number.isInteger(capacity) || capacity <= 0) {
      alert('Please enter a valid storage capacity greater than 0 GB.');
      return;
    }

    const newEntry = {
      name: newPoolName.trim(),
      mountPath: newPoolPath.trim(),
      type:
        newPoolType === 'Local NVMe'
          ? 'LOCAL'
          : newPoolType === 'NFS / SMB'
            ? 'NAS'
            : 'CLOUD_S3',
      totalCapacityGb: capacity,
      usedCapacityGb: 0,
      status: 'HEALTHY',
    };

    try {
      setIsSaving(true);

      const savedPool = await BackupService.addStoragePool(newEntry);

      setPools((prevPools) => [...prevPools, savedPool]);
      setIsAddModalOpen(false);
      setNewPoolName('');
      setNewPoolPath('');
      setNewPoolType('Local NVMe');
      setNewPoolCapacity('100');

    } catch (error) {
      console.error('Failed to register storage pool:', error);
      alert(
        error?.response?.data?.message ||
        'Could not register storage pool. Check the backend.'
      );
    } finally {
      setIsSaving(false);
    }
  };

  const handleRunPruning = () => {
    setPruneSuccess(true);
    setTimeout(() => setPruneSuccess(false), 3000);
  };

  if (loading) {
    return <Loading message="Querying repository storage pools..." />;
  }

  return (
    <div className="storage-page">

      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20
      }}>
        <div>
          <h2 style={{
            fontSize: '1.25rem',
            fontWeight: 700,
            color: 'var(--text-primary)'
          }}>
            Storage Repositories &amp; Pools
          </h2>

          <p style={{
            fontSize: '0.85rem',
            color: 'var(--text-muted)'
          }}>
            Physical drives, network storage (NFS/SMB), and cloud bucket endpoints.
          </p>
        </div>

        <button
          className="btn btn-primary"
          onClick={() => setIsAddModalOpen(true)}
        >
          <Icons.Plus size={16} />
          <span>Add Storage Target</span>
        </button>
      </div>

      <div className="storage-pool-grid">

        {pools.length === 0 ? (
          <div className="table-empty-state">
            <Icons.Storage className="table-empty-icon" size={42} />
            <p>No storage pools registered yet. Add a storage target to get started.</p>
          </div>
        ) : (
          pools.map((pool) => {

            const used = Number(pool.usedCapacityGb) || 0;
            const total = Number(pool.totalCapacityGb) || 0;

            const usedPct = total > 0
              ? Math.min(100, Math.round((used / total) * 100))
              : 0;

            return (
              <div key={pool.id} className="storage-pool-card">

                <div className="storage-pool-header">
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 10
                  }}>
                    <Icons.Storage size={22} color="var(--primary)" />
                    <span className="storage-pool-name">{pool.name}</span>
                  </div>

                  <StatusBadge status={pool.status} />
                </div>

                <div style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.78rem',
                  color: 'var(--text-muted)'
                }}>
                  {pool.mountPath}
                </div>

                <div>
                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontSize: '0.85rem',
                    marginBottom: 6
                  }}>
                    <span style={{ color: 'var(--text-secondary)' }}>
                      Capacity Used:
                    </span>

                    <span style={{ fontWeight: 700 }}>
                      {used} GB / {total} GB ({usedPct}%)
                    </span>
                  </div>

                  <div
                    className="storage-progress-bar-container"
                    style={{ height: 8 }}
                  >
                    <div
                      className="storage-progress-bar"
                      style={{
                        width: `${usedPct}%`,
                        background:
                          usedPct > 80
                            ? 'var(--danger)'
                            : usedPct > 60
                              ? 'var(--warning)'
                              : 'var(--primary)'
                      }}
                    />
                  </div>
                </div>

                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontSize: '0.78rem',
                  color: 'var(--text-muted)'
                }}>
                  <span>Type: {pool.type}</span>
                  <span>{Math.max(0, total - used)} GB Free</span>
                </div>

              </div>
            );
          })
        )}

      </div>

      <div className="settings-card" style={{ marginTop: 28 }}>

        <div className="settings-card-header">
          <div className="settings-card-title">
            Automated Retention &amp; Pruning Policies
          </div>

          <div className="settings-card-subtitle">
            Configure how old snapshots and historical archives are purged to conserve disk space.
          </div>
        </div>

        {pruneSuccess && (
          <div style={{
            padding: 12,
            background: 'var(--success-light)',
            color: 'var(--success)',
            borderRadius: 'var(--radius-md)',
            marginBottom: 16
          }}>
            Demo message only: retention pruning is not connected yet; no backup archives were deleted.
          </div>
        )}

        <div className="form-row-2">

          <div className="form-group">
            <label className="form-label">
              Retention Horizon (Days)
            </label>

            <input
              type="number"
              min="1"
              className="form-input"
              value={retentionDays}
              onChange={(e) => setRetentionDays(e.target.value)}
            />

            <span className="form-hint">
              Automatically purge backups older than this number of days
            </span>
          </div>

          <div className="form-group">
            <label className="form-label">
              Minimum Snapshots to Retain
            </label>

            <input
              type="number"
              min="1"
              className="form-input"
              value={keepLastCount}
              onChange={(e) => setKeepLastCount(e.target.value)}
            />

            <span className="form-hint">
              Always keep at least the last N snapshots regardless of age
            </span>
          </div>

        </div>

        <label
          className="toggle-switch-group"
          style={{ margin: '16px 0 24px' }}
        >
          <div className="toggle-switch-label">
            <span className="toggle-switch-title">
              Enable Scheduled Daily Pruner
            </span>

            <span className="toggle-switch-desc">
              Run repository prune job automatically every night at 03:00 AM
            </span>
          </div>

          <div className="switch">
            <input
              type="checkbox"
              checked={autoPruningEnabled}
              onChange={(e) => setAutoPruningEnabled(e.target.checked)}
            />
            <span className="slider" />
          </div>
        </label>

        <div style={{ display: 'flex', gap: 12 }}>
          <button
            className="btn btn-primary"
            onClick={handleRunPruning}
          >
            <Icons.Trash2 size={16} />
            <span>Run Retention Prune Now</span>
          </button>
        </div>

      </div>

      <Modal
        isOpen={isAddModalOpen}
        onClose={() => !isSaving && setIsAddModalOpen(false)}
        title="Add Storage Repository Target"
        icon={Icons.Storage}
        footer={
          <>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => setIsAddModalOpen(false)}
              disabled={isSaving}
            >
              Cancel
            </button>

            <button
              type="submit"
              form="add-storage-pool-form"
              className="btn btn-primary"
              disabled={isSaving}
            >
              <span>
                {isSaving ? 'Registering...' : 'Register Storage Pool'}
              </span>
            </button>
          </>
        }
      >

        <form
          id="add-storage-pool-form"
          onSubmit={handleAddPool}
        >

          <div className="form-group">
            <label className="form-label">
              Repository Name
            </label>

            <input
              type="text"
              className="form-input"
              placeholder="e.g., Local Backup Storage"
              value={newPoolName}
              onChange={(e) => setNewPoolName(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">
              Target Mount / URI Path
            </label>

            <input
              type="text"
              className="form-input"
              placeholder="D:\BackupStorage"
              value={newPoolPath}
              onChange={(e) => setNewPoolPath(e.target.value)}
              required
            />

            <span className="form-hint">
              For LOCAL storage, enter an existing folder path on the backend computer.
            </span>
          </div>

          <div className="form-row-2">

            <div className="form-group">
              <label className="form-label">
                Storage Backend Type
              </label>

              <select
                className="form-select"
                value={newPoolType}
                onChange={(e) => setNewPoolType(e.target.value)}
              >
                <option value="Local NVMe">
                  Local Hard Drive / NVMe
                </option>

                <option value="NFS / SMB">
                  Network Attached Storage (NAS)
                </option>

                <option value="Cloud Object Store">
                  AWS S3 / Cloud Bucket
                </option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">
                Allocated Capacity (GB)
              </label>

              <input
                type="number"
                min="1"
                className="form-input"
                value={newPoolCapacity}
                onChange={(e) => setNewPoolCapacity(e.target.value)}
                required
              />
            </div>

          </div>

        </form>
      </Modal>

    </div>
  );
}
