import React, { useState, useEffect } from 'react';
import BackupTable from '../components/BackupTable';
import StatusBadge from '../components/StatusBadge';
import Modal from '../components/Modal';
import Loading from '../components/Loading';
import Icons from '../components/Icons';
import { BackupService } from '../services/api';

export default function Users() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isAddUserOpen, setIsAddUserOpen] = useState(false);

  // Form state
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('Backup Operator');
  const [password, setPassword] = useState('');

  useEffect(() => {
    async function loadUsers() {
      try {
        const data = await BackupService.getUsers();
        setUsers(data);
      } catch (err) {
        console.error('Failed to load users', err);
      } finally {
        setLoading(false);
      }
    }
    loadUsers();
  }, []);

  const handleAddUser = async (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;

    const newUser = await BackupService.createUser({
      name,
      email,
      role
    });

    setUsers([...users, newUser]);
    setIsAddUserOpen(false);
    setName('');
    setEmail('');
    setPassword('');
  };

  const handleDeleteUser = (id) => {
    if (window.confirm('Revoke access for this operator?')) {
      setUsers(users.filter((u) => u.id !== id));
    }
  };

  if (loading) {
    return <Loading message="Loading system operator accounts..." />;
  }

  const columns = [
    {
      key: 'name',
      label: 'Operator Name',
      render: (row) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div className="user-avatar" style={{ width: 34, height: 34, fontSize: '0.8rem' }}>
           {(row.name || 'Unknown')
  .split(' ')
  .map((n) => n[0])
  .join('')
  .slice(0, 2)}
          </div>
          <div className="cell-name-strong">
            <span>{row.name}</span>
            <span className="cell-path-sub">{row.email}</span>
          </div>
        </div>
      )
    },
    {
      key: 'role',
      label: 'System Role',
      render: (row) => (
        <span
          style={{
            fontWeight: 600,
            fontSize: '0.82rem',
            padding: '3px 10px',
            borderRadius: 'var(--radius-sm)',
            background: row.role === 'Administrator' ? 'var(--primary-light)' : 'var(--bg-input)',
            color: row.role === 'Administrator' ? 'var(--primary)' : 'var(--text-secondary)',
            border: '1px solid var(--border-subtle)'
          }}
        >
          {row.role}
        </span>
      )
    },
    {
      key: 'status',
      label: 'Account Status',
      render: (row) => <StatusBadge status={row.status} />
    },
    { key: 'lastLogin', label: 'Last Login' },
    {
      key: 'actions',
      label: 'Actions',
      render: (row) => (
        <div className="table-actions-cell">
          <button
            className="btn-icon danger"
            title="Revoke User"
            onClick={() => handleDeleteUser(row.id)}
            disabled={row.role === 'Administrator'}
          >
            <Icons.Trash2 size={16} />
          </button>
        </div>
      )
    }
  ];

  return (
    <div className="users-page">
      <BackupTable
        title="Authorized Operators & Administrators"
        count={users.length}
        columns={columns}
        data={users}
        searchPlaceholder="Search users by name or email..."
        searchKey="name"
        extraActions={
          <button className="btn btn-primary" onClick={() => setIsAddUserOpen(true)}>
            <Icons.Plus size={16} />
            <span>Add User</span>
          </button>
        }
      />

      {/* Add User Modal */}
      <Modal
        isOpen={isAddUserOpen}
        onClose={() => setIsAddUserOpen(false)}
        title="Add New Backup Operator"
        icon={Icons.Users}
        footer={
          <>
            <button className="btn btn-secondary" onClick={() => setIsAddUserOpen(false)}>
              Cancel
            </button>
            <button className="btn btn-primary" onClick={handleAddUser}>
              <span>Create Account</span>
            </button>
          </>
        }
      >
        <form onSubmit={handleAddUser}>
          <div className="form-group">
            <label className="form-label">Full Name</label>
            <input
              type="text"
              className="form-input"
              placeholder="e.g., Alex Morgan"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Email Address</label>
            <input
              type="email"
              className="form-input"
              placeholder="alex.m@company.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="form-row-2">
            <div className="form-group">
              <label className="form-label">Role Permission</label>
              <select
                className="form-select"
                value={role}
                onChange={(e) => setRole(e.target.value)}
              >
                <option value="Administrator">Administrator (Full Control)</option>
                <option value="Backup Operator">Backup Operator (Create/Run)</option>
                <option value="Security Auditor">Security Auditor (Read-Only)</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Temporary Password</label>
              <input
                type="password"
                className="form-input"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
          </div>
        </form>
      </Modal>
    </div>
  );
}
