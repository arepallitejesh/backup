import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import StatusBadge from '../components/StatusBadge';
import Loading from '../components/Loading';
import Icons from '../components/Icons';
import { BackupService } from '../services/api';

export default function Restore() {
  const location = useLocation();
  const [snapshots, setSnapshots] = useState([]);
  const [loading, setLoading] = useState(true);

  // Wizard state: Step 1 (Select), Step 2 (Destination & Options), Step 3 (Progress/Success)
  const [step, setStep] = useState(1);
  const [selectedSnapshot, setSelectedSnapshot] = useState(
    location.state?.selectedSnapshot || null
  );

  // Restore options
  const [restoreMode, setRestoreMode] = useState('original'); // 'original' or 'custom'
  const [customPath, setCustomPath] = useState('D:/RestoredData/Recovery_Point_1');
  const [conflictPolicy, setConflictPolicy] = useState('overwrite'); // 'overwrite', 'skip', 'rename'

  // Progress simulation state
  const [isRestoring, setIsRestoring] = useState(false);
  const [restoreProgress, setRestoreProgress] = useState(0);
  const [restoreDone, setRestoreDone] = useState(false);

  useEffect(() => {
    async function loadSnapshots() {
      try {
        const historyData = await BackupService.getHistory();
        // Only completed backups can be restored
        const valid = historyData.filter((h) => h.status === 'Completed');
        setSnapshots(valid);

        if (location.state?.selectedSnapshot) {
          const match = valid.find((v) => v.id === location.state.selectedSnapshot.id);
          if (match) setSelectedSnapshot(match);
        } else if (valid.length > 0 && !selectedSnapshot) {
          setSelectedSnapshot(valid[0]);
        }
      } catch (err) {
        console.error('Error fetching snapshots', err);
      } finally {
        setLoading(false);
      }
    }
    loadSnapshots();
  }, [location.state]);

  const handleStartRestore = () => {
    setStep(3);
    setIsRestoring(true);
    setRestoreProgress(0);
    setRestoreDone(false);

    let current = 0;
    const interval = setInterval(() => {
      current += 15;
      if (current >= 100) {
        current = 100;
        clearInterval(interval);
        setIsRestoring(false);
        setRestoreDone(true);
      }
      setRestoreProgress(current);
    }, 400);
  };

  const handleReset = () => {
    setStep(1);
    setRestoreProgress(0);
    setRestoreDone(false);
  };

  if (loading) {
    return <Loading message="Loading available recovery points..." />;
  }

  return (
    <div className="restore-page">
      <div className="wizard-container">
        {/* Step Indicator Header */}
        <div className="wizard-steps">
          <div className={`wizard-step ${step >= 1 ? 'active' : ''} ${step > 1 ? 'completed' : ''}`}>
            <div className="wizard-step-circle">
              {step > 1 ? <Icons.CheckCircle size={18} /> : '1'}
            </div>
            <span className="wizard-step-title">Select Snapshot</span>
          </div>

          <div className={`wizard-step ${step >= 2 ? 'active' : ''} ${step > 2 ? 'completed' : ''}`}>
            <div className="wizard-step-circle">
              {step > 2 ? <Icons.CheckCircle size={18} /> : '2'}
            </div>
            <span className="wizard-step-title">Target & Options</span>
          </div>

          <div className={`wizard-step ${step >= 3 ? 'active' : ''} ${restoreDone ? 'completed' : ''}`}>
            <div className="wizard-step-circle">
              {restoreDone ? <Icons.CheckCircle size={18} /> : '3'}
            </div>
            <span className="wizard-step-title">Execute & Verify</span>
          </div>
        </div>

        {/* STEP 1: Select Snapshot */}
        {step === 1 && (
          <div>
            <div style={{ marginBottom: 18 }}>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                Choose a Point-in-Time Snapshot
              </h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                Select a verified consistent backup state to recover from the repository.
              </p>
            </div>

            <div className="snapshot-selection-list">
              {snapshots.map((snap) => {
                const isSelected = selectedSnapshot?.id === snap.id;
                return (
                  <div
                    key={snap.id}
                    className={`snapshot-item ${isSelected ? 'selected' : ''}`}
                    onClick={() => setSelectedSnapshot(snap)}
                  >
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <span style={{ fontWeight: 700, color: 'var(--text-primary)' }}>
                          {snap.jobName}
                        </span>
                        <StatusBadge status={snap.type} />
                      </div>
                      <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: 4 }}>
                        Recorded: {snap.timestamp} &bull; Size: {snap.size} &bull; {snap.filesCount} files
                      </div>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                      <span style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}>
                        {snap.id}
                      </span>
                      <input
                        type="radio"
                        name="snapshot-choice"
                        checked={isSelected}
                        onChange={() => setSelectedSnapshot(snap)}
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 24 }}>
              <button
                className="btn btn-primary"
                disabled={!selectedSnapshot}
                onClick={() => setStep(2)}
              >
                <span>Continue to Target Setup</span>
                <Icons.ChevronRight size={16} />
              </button>
            </div>
          </div>
        )}

        {/* STEP 2: Configure Destination & Options */}
        {step === 2 && selectedSnapshot && (
          <div>
            <div style={{ marginBottom: 20 }}>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                Configure Recovery Destination & Conflict Rules
              </h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                Recovering snapshot from <strong>{selectedSnapshot.jobName}</strong> ({selectedSnapshot.timestamp}).
              </p>
            </div>

            <div className="form-group">
              <label className="form-label">Restore Destination Mode</label>
              <div style={{ display: 'flex', gap: 16, marginTop: 6 }}>
                <label
                  style={{
                    flex: 1,
                    padding: 16,
                    background: restoreMode === 'original' ? 'var(--primary-light)' : 'var(--bg-input)',
                    border: `1px solid ${restoreMode === 'original' ? 'var(--primary)' : 'var(--border-default)'}`,
                    borderRadius: 'var(--radius-md)',
                    cursor: 'pointer'
                  }}
                >
                  <input
                    type="radio"
                    name="destMode"
                    value="original"
                    checked={restoreMode === 'original'}
                    onChange={() => setRestoreMode('original')}
                  />
                  <span style={{ marginLeft: 8, fontWeight: 600 }}>Original File Location</span>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: 4 }}>
                    Restores directly to the directory path recorded in snapshot metadata.
                  </div>
                </label>

                <label
                  style={{
                    flex: 1,
                    padding: 16,
                    background: restoreMode === 'custom' ? 'var(--primary-light)' : 'var(--bg-input)',
                    border: `1px solid ${restoreMode === 'custom' ? 'var(--primary)' : 'var(--border-default)'}`,
                    borderRadius: 'var(--radius-md)',
                    cursor: 'pointer'
                  }}
                >
                  <input
                    type="radio"
                    name="destMode"
                    value="custom"
                    checked={restoreMode === 'custom'}
                    onChange={() => setRestoreMode('custom')}
                  />
                  <span style={{ marginLeft: 8, fontWeight: 600 }}>Custom Alternate Directory</span>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: 4 }}>
                    Extracts to a clean staging directory to prevent overwriting active files.
                  </div>
                </label>
              </div>
            </div>

            {restoreMode === 'custom' && (
              <div className="form-group" style={{ marginTop: 16 }}>
                <label className="form-label">Custom Target Directory</label>
                <input
                  type="text"
                  className="form-input"
                  value={customPath}
                  onChange={(e) => setCustomPath(e.target.value)}
                />
              </div>
            )}

            <div className="form-group" style={{ marginTop: 16 }}>
              <label className="form-label">File Conflict Resolution</label>
              <select
                className="form-select"
                value={conflictPolicy}
                onChange={(e) => setConflictPolicy(e.target.value)}
              >
                <option value="overwrite">Overwrite Existing Files (Replace with snapshot version)</option>
                <option value="skip">Skip Existing Files (Only restore missing files)</option>
                <option value="rename">Keep Both (Append timestamp suffix to restored files)</option>
              </select>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 32 }}>
              <button className="btn btn-secondary" onClick={() => setStep(1)}>
                Back
              </button>
              <button className="btn btn-primary" onClick={handleStartRestore}>
                <Icons.Restore size={16} />
                <span>Begin Restoration</span>
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: Progress & Completion Simulation */}
        {step === 3 && (
          <div className="restore-progress-box">
            {isRestoring && (
              <>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10 }}>
                  <div className="spinner" style={{ width: 24, height: 24, borderWidth: 2 }} />
                  <h3 style={{ fontSize: '1.2rem', fontWeight: 700 }}>
                    Restoring Snapshot in Progress...
                  </h3>
                </div>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: 8 }}>
                  Extracting archive chunks, verifying SHA-256 signatures and writing to disk.
                </p>

                <div className="restore-live-bar">
                  <div
                    className="restore-live-fill"
                    style={{ width: `${restoreProgress}%` }}
                  />
                </div>
                <div style={{ fontWeight: 700, fontSize: '1.1rem', color: 'var(--primary)' }}>
                  {restoreProgress}% Complete
                </div>
              </>
            )}

            {restoreDone && (
              <div>
                <div
                  style={{
                    width: 56,
                    height: 56,
                    borderRadius: '50%',
                    background: 'var(--success-light)',
                    color: 'var(--success)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto 16px'
                  }}
                >
                  <Icons.CheckCircle size={32} />
                </div>
                <h3 style={{ fontSize: '1.3rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                  Restoration Completed Successfully!
                </h3>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginTop: 8 }}>
                  {selectedSnapshot?.filesCount} objects were successfully reconstructed at{' '}
                  <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--text-primary)' }}>
                    {restoreMode === 'original' ? 'Original Path' : customPath}
                  </span>.
                </p>

                <div style={{ marginTop: 28, display: 'flex', justifyContent: 'center', gap: 14 }}>
                  <button className="btn btn-secondary" onClick={handleReset}>
                    Restore Another Snapshot
                  </button>
                  <button className="btn btn-primary" onClick={() => window.location.href = '/'}>
                    Return to Dashboard
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
