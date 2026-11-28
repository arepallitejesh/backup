import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import BackupTable from '../components/BackupTable';
import StatusBadge from '../components/StatusBadge';
import Modal from '../components/Modal';
import Loading from '../components/Loading';
import Icons from '../components/Icons';
import { BackupService } from '../services/api';

export default function BackupJobs() {
  const location = useLocation();
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  // Modals state
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(
    Boolean(location.state?.openCreateModal)
  );
  const [selectedJob, setSelectedJob] = useState(null);

  // Form State for Create Backup Job
  const [formName, setFormName] = useState('');
  const [formSource, setFormSource] = useState('C:/Users/User/Documents');
  const [formDestination, setFormDestination] = useState('E:/Backup/Documents');
  const [formType, setFormType] = useState('Incremental');
  const [formSchedule, setFormSchedule] = useState('Every Day – 10:00 PM');
  const [formCompression, setFormCompression] = useState(true);
  const [formEncryption, setFormEncryption] = useState(true);
  const [formError, setFormError] = useState('');

  useEffect(() => {
    async function fetchJobs() {
      try {
        const data = await BackupService.getJobs();
        setJobs(data);
      } catch (err) {
        console.error('Error fetching jobs', err);
      } finally {
        setLoading(false);
      }
    }
    fetchJobs();
  }, []);

      // Job Actions
const handleStartJob = async (job) => {
  try {
    const updated = await BackupService.startJob(job.id);

    setJobs((prev) =>
      prev.map((j) => (j.id === job.id ? updated : j))
    );
  } catch (error) {
    console.error("Failed to start backup:", error);
    alert("Failed to start backup");
  }
};

  const handlePauseJob = async (job) => {
    const updated = await BackupService.updateJobStatus(job.id, 'Paused');
    setJobs(jobs.map((j) => (j.id === job.id ? updated : j)));
  };

  const handleResumeJob = async (job) => {
    const updated = await BackupService.updateJobStatus(job.id, 'Scheduled');
    setJobs(jobs.map((j) => (j.id === job.id ? updated : j)));
  };

  const handleDeleteJob = async (id) => {
    if (window.confirm('Are you sure you want to delete this backup job configuration?')) {
      await BackupService.deleteJob(id);
      setJobs(jobs.filter((j) => j.id !== id));
      if (selectedJob?.id === id) setSelectedJob(null);
    }
  };

  // Form Submission
  const handleCreateSubmit = async (e) => {
    e.preventDefault();
    if (!formName.trim() || !formSource.trim() || !formDestination.trim()) {
      setFormError('Please fill in all required path and name fields.');
      return;
    }

    const newJob = await BackupService.createJob({
      name: formName,
      source: formSource,
      destination: formDestination,
      type: formType,
      schedule: formSchedule,
      compression: formCompression,
      encryption: formEncryption
    });

    setJobs([newJob, ...jobs]);
    setIsCreateModalOpen(false);
    // Reset Form
    setFormName('');
    setFormError('');
  };

  if (loading) {
    return <Loading message="Loading configured backup jobs..." />;
  }

  const columns = [
    {
      key: 'name',
      label: 'Job Name & Paths',
      render: (row) => (
        <div className="cell-name-strong">
          <span style={{ fontSize: '0.94rem' }}>{row.name}</span>
          <div className="cell-path-sub">
            <span style={{ color: 'var(--text-muted)' }}>Src:</span> {row.source}
          </div>
          <div className="cell-path-sub">
            <span style={{ color: 'var(--text-muted)' }}>Dst:</span> {row.destination}
          </div>
        </div>
      )
    },
    {
      key: 'type',
      label: 'Type',
      render: (row) => (
        <span style={{ fontWeight: 600, color: 'var(--text-secondary)' }}>
          {row.type}
        </span>
      )
    },
    {
      key: 'schedule',
      label: 'Schedule',
      render: (row) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <Icons.Clock size={14} color="var(--text-muted)" />
          <span>{row.schedule}</span>
        </div>
      )
    },
    {
      key: 'status',
      label: 'Status',
      render: (row) => <StatusBadge status={row.status} />
    },
    { key: 'lastRun', label: 'Last Run' },
    { key: 'nextRun', label: 'Next Run' },
    {
      key: 'actions',
      label: 'Actions',
      render: (row) => (
        <div className="table-actions-cell">
          {/* Start / Pause / Resume toggles */}
          {row.status === 'Running' ? (
            <button
              className="btn-icon"
              title="Pause execution"
              onClick={() => handlePauseJob(row)}
            >
              <Icons.Pause size={16} color="var(--warning)" />
            </button>
          ) : row.status === 'Paused' ? (
            <button
              className="btn-icon"
              title="Resume schedule"
              onClick={() => handleResumeJob(row)}
            >
              <Icons.Play size={16} color="var(--success)" />
            </button>
          ) : (
            <button
              className="btn-icon"
              title="Run backup now"
              onClick={() => handleStartJob(row)}
            >
              <Icons.Play size={16} color="var(--primary)" />
            </button>
          )}

          <button
            className="btn-icon"
            title="Inspect Job Configuration"
            onClick={() => setSelectedJob(row)}
          >
            <Icons.Eye size={16} />
          </button>

          <button
            className="btn-icon danger"
            title="Delete Backup Job"
            onClick={() => handleDeleteJob(row.id)}
          >
            <Icons.Trash2 size={16} />
          </button>
        </div>
      )
    }
  ];

  return (
    <div className="backup-jobs-page">
      <BackupTable
        title="Configured Backup Jobs"
        count={jobs.length}
        columns={columns}
        data={jobs}
        searchPlaceholder="Search jobs by name or path..."
        searchKey="name"
        extraActions={
          <button
            className="btn btn-primary"
            onClick={() => setIsCreateModalOpen(true)}
          >
            <Icons.Plus size={16} />
            <span>Create Backup Job</span>
          </button>
        }
      />

      {/* CREATE BACKUP JOB MODAL FORM */}
      <Modal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        title="Create New Backup Job"
        icon={Icons.HardDrive}
        size="lg"
        footer={
          <>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => setIsCreateModalOpen(false)}
            >
              Cancel
            </button>
            <button
              type="submit"
              form="create-job-form"
              className="btn btn-primary"
            >
              <Icons.Shield size={16} />
              <span>Save & Schedule Job</span>
            </button>
          </>
        }
      >
        <form id="create-job-form" onSubmit={handleCreateSubmit}>
          {formError && (
            <div style={{ padding: 12, background: 'var(--danger-light)', color: 'var(--danger)', borderRadius: 'var(--radius-md)', marginBottom: 16 }}>
              {formError}
            </div>
          )}

          <div className="form-group">
            <label className="form-label">
              <span>Backup Job Name</span>
              <span className="required-star">*</span>
            </label>
            <input
              type="text"
              className="form-input"
              placeholder="e.g., Financial Documents Daily Archive"
              value={formName}
              onChange={(e) => setFormName(e.target.value)}
              required
            />
            <span className="form-hint">Descriptive label to identify this backup repository task</span>
          </div>

          <div className="form-row-2">
            <div className="form-group">
              <label className="form-label">
                <span>Source Directory / Path</span>
                <span className="required-star">*</span>
              </label>
              <input
                type="text"
                className="form-input"
                placeholder="C:/Users/User/Documents"
                value={formSource}
                onChange={(e) => setFormSource(e.target.value)}
                required
              />
              <span className="form-hint">Local filesystem or mounted network folder to backup</span>
            </div>

            <div className="form-group">
              <label className="form-label">
                <span>Destination Repository</span>
                <span className="required-star">*</span>
              </label>
              <input
                type="text"
                className="form-input"
                placeholder="E:/Backup/Documents or NAS://..."
                value={formDestination}
                onChange={(e) => setFormDestination(e.target.value)}
                required
              />
              <span className="form-hint">Target storage vault or archive directory</span>
            </div>
          </div>

          <div className="form-row-2">
            <div className="form-group">
              <label className="form-label">Backup Type</label>
              <select
                className="form-select"
                value={formType}
                onChange={(e) => setFormType(e.target.value)}
              >
                <option value="Incremental">Incremental (Only new/modified files)</option>
                <option value="Full">Full (Complete snapshot of entire source)</option>
                <option value="Differential">Differential (Changes since last full)</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Automated Schedule</label>
              <select
                className="form-select"
                value={formSchedule}
                onChange={(e) => setFormSchedule(e.target.value)}
              >
                <option value="Every Day – 10:00 PM">Every Day – 10:00 PM</option>
                <option value="Every 6 Hours">Every 6 Hours</option>
                <option value="Every Weekday – 06:00 PM">Every Weekday – 06:00 PM</option>
                <option value="Weekly – Sunday 02:00 AM">Weekly – Sunday 02:00 AM</option>
                <option value="Monthly – 1st, 12:00 AM">Monthly – 1st, 12:00 AM</option>
                <option value="Manual Execution Only">Manual Execution Only</option>
                <option value="Every Minute (TEST)">
                   Every Minute (TEST)
                </option>
              </select>
            </div>
          </div>

          <div className="form-row-2" style={{ marginTop: 8 }}>
            <label className="toggle-switch-group">
              <div className="toggle-switch-label">
                <span className="toggle-switch-title">Data Compression (GZIP/ZSTD)</span>
                <span className="toggle-switch-desc">Reduces archive size by up to 60%</span>
              </div>
              <div className="switch">
                <input
                  type="checkbox"
                  checked={formCompression}
                  onChange={(e) => setFormCompression(e.target.checked)}
                />
                <span className="slider" />
              </div>
            </label>

            <label className="toggle-switch-group">
              <div className="toggle-switch-label">
                <span className="toggle-switch-title">AES-256 Military Encryption</span>
                <span className="toggle-switch-desc">Encrypted with master vault key</span>
              </div>
              <div className="switch">
                <input
                  type="checkbox"
                  checked={formEncryption}
                  onChange={(e) => setFormEncryption(e.target.checked)}
                />
                <span className="slider" />
              </div>
            </label>
          </div>
        </form>
      </Modal>

      {/* VIEW DETAILS MODAL */}
      <Modal
        isOpen={Boolean(selectedJob)}
        onClose={() => setSelectedJob(null)}
        title="Backup Job Configuration Details"
        icon={Icons.HardDrive}
        footer={
          <button
            className="btn btn-secondary"
            onClick={() => setSelectedJob(null)}
          >
            Close
          </button>
        }
      >
        {selectedJob && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div className="form-row-2">
              <div>
                <span className="form-hint">Job Name</span>
                <div style={{ fontWeight: 700, fontSize: '1.05rem', color: 'var(--text-primary)' }}>
                  {selectedJob.name}
                </div>
              </div>
              <div>
                <span className="form-hint">Current Status</span>
                <div style={{ marginTop: 2 }}>
                  <StatusBadge status={selectedJob.status} />
                </div>
              </div>
            </div>

            <div>
              <span className="form-hint">Source Path</span>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.86rem', marginTop: 2 }}>
                {selectedJob.source}
              </div>
            </div>

            <div>
              <span className="form-hint">Target Destination</span>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.86rem', marginTop: 2 }}>
                {selectedJob.destination}
              </div>
            </div>

            <div className="form-row-2">
              <div>
                <span className="form-hint">Strategy</span>
                <div style={{ fontWeight: 600 }}>{selectedJob.type} Backup</div>
              </div>
              <div>
                <span className="form-hint">Recurrence</span>
                <div style={{ fontWeight: 600 }}>{selectedJob.schedule}</div>
              </div>
            </div>

            <div className="form-row-2">
              <div>
                <span className="form-hint">Compression</span>
                <div style={{ color: selectedJob.compression ? 'var(--success)' : 'var(--text-muted)', fontWeight: 600 }}>
                  {selectedJob.compression ? 'Enabled (Deflate/ZSTD)' : 'Disabled'}
                </div>
              </div>
              <div>
                <span className="form-hint">Encryption</span>
                <div style={{ color: selectedJob.encryption ? 'var(--success)' : 'var(--text-muted)', fontWeight: 600 }}>
                  {selectedJob.encryption ? 'Enabled (AES-256-GCM)' : 'Disabled'}
                </div>
              </div>
            </div>

            <div className="form-row-2" style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: 12 }}>
              <div>
                <span className="form-hint">Last Recorded Run</span>
                <div>{selectedJob.lastRun}</div>
              </div>
              <div>
                <span className="form-hint">Next Scheduled Run</span>
                <div>{selectedJob.nextRun}</div>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
