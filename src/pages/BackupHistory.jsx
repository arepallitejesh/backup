import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import BackupTable from '../components/BackupTable';
import StatusBadge from '../components/StatusBadge';
import Modal from '../components/Modal';
import Loading from '../components/Loading';
import Icons from '../components/Icons';
import { BackupService } from '../services/api';

export default function BackupHistory() {
  const navigate = useNavigate();
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedLog, setSelectedLog] = useState(null);

  useEffect(() => {
    async function fetchHistory() {
      try {
        const data = await BackupService.getHistory();
        setHistory(data);
      } catch (err) {
        console.error('Failed to load backup history', err);
      } finally {
        setLoading(false);
      }
    }
    fetchHistory();
  }, []);

  const handleDownloadLog = (record) => {
    const logContent = `=====================================================
BACKUPGUARD AUDIT LOG REPORT
=====================================================
Job ID:         ${record.jobId}
Job Name:       ${record.jobName}
Type:           ${record.type}
Timestamp:      ${record.timestamp}
Duration:       ${record.duration}
Files Total:    ${record.filesCount}
Archive Size:   ${record.size}
Result Status:  ${record.status}
Integrity Hash: ${record.hash}
Verified By:    BackupGuard Storage Engine v2.0
=====================================================`;

    const blob = new Blob([logContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `backup-log-${record.id}.txt`;
    link.click();
    URL.revokeObjectURL(url);
  };

  if (loading) {
    return <Loading message="Loading audit history records..." />;
  }

  const columns = [
    {
      key: 'timestamp',
      label: 'Timestamp',
      render: (row) => (
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.82rem' }}>
          {row.timestamp}
        </span>
      )
    },
    {
      key: 'jobName',
      label: 'Job Name',
      render: (row) => (
        <div className="cell-name-strong">
          <span>{row.jobName}</span>
          <span className="cell-path-sub">{row.jobId}</span>
        </div>
      )
    },
    { key: 'type', label: 'Type' },
    { key: 'size', label: 'Size' },
    {
      key: 'filesCount',
      label: 'Objects',
      render: (row) => <span>{row.filesCount.toLocaleString()} files</span>
    },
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
            title="View Execution Log"
            onClick={() => setSelectedLog(row)}
          >
            <Icons.Eye size={16} />
          </button>

          <button
            className="btn-icon"
            title="Download Audit Log File"
            onClick={() => handleDownloadLog(row)}
          >
            <Icons.Download size={16} />
          </button>

          <button
            className="btn-icon"
            title="Restore from this Snapshot"
            onClick={() => navigate('/restore', { state: { selectedSnapshot: row } })}
          >
            <Icons.Restore size={16} color="var(--primary)" />
          </button>
        </div>
      )
    }
  ];

  return (
    <div className="backup-history-page">
      <BackupTable
        title="Execution History & Audit Trail"
        count={history.length}
        columns={columns}
        data={history}
        searchPlaceholder="Filter history by job name..."
        searchKey="jobName"
      />

      {/* Log Inspection Modal */}
      <Modal
        isOpen={Boolean(selectedLog)}
        onClose={() => setSelectedLog(null)}
        title="Detailed Run Log"
        icon={Icons.History}
        size="lg"
        footer={
          <>
            <button
              className="btn btn-secondary"
              onClick={() => setSelectedLog(null)}
            >
              Close
            </button>
            <button
              className="btn btn-primary"
              onClick={() => handleDownloadLog(selectedLog)}
            >
              <Icons.Download size={16} />
              <span>Download Raw Log</span>
            </button>
          </>
        }
      >
        {selectedLog && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div className="form-row-2">
              <div>
                <span className="form-hint">Job Name</span>
                <div style={{ fontWeight: 700 }}>{selectedLog.jobName}</div>
              </div>
              <div>
                <span className="form-hint">Result</span>
                <div><StatusBadge status={selectedLog.status} /></div>
              </div>
            </div>

            <div
              style={{
                backgroundColor: 'var(--bg-input)',
                border: '1px solid var(--border-default)',
                borderRadius: 'var(--radius-md)',
                padding: 16,
                fontFamily: 'var(--font-mono)',
                fontSize: '0.8rem',
                lineHeight: 1.6,
                whiteSpace: 'pre-wrap',
                color: 'var(--text-secondary)'
              }}
            >
              [INFO] Initiating backup engine run for {selectedLog.jobId}...
              <br />
              [INFO] Scanning source file tree against last known index...
              <br />
              [INFO] Found {selectedLog.filesCount} target items.
              <br />
              [INFO] Computing SHA-256 chunk deduplication hashes...
              <br />
              [INFO] Streaming payload: {selectedLog.size} written in {selectedLog.duration}.
              <br />
              {selectedLog.status === 'Completed' ? (
                <span style={{ color: 'var(--success)' }}>
                  [SUCCESS] Snapshot committed cleanly. Checksum: {selectedLog.hash}
                </span>
              ) : (
                <span style={{ color: 'var(--danger)' }}>
                  [ERROR] Operation aborted. {selectedLog.hash}
                </span>
              )}
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
