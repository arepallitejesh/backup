import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import Icons from './Icons';
import logoSvg from '../assets/logo.svg';

/**
 * Enterprise Sidebar Navigation Component
 */
export default function Sidebar({ isOpen, onClose, unreadAlertsCount = 2 }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate('/login');
    if (onClose) onClose();
  };

  const navLinks = [
    { to: '/', label: 'Dashboard', icon: Icons.Dashboard },
    { to: '/jobs', label: 'Backup Jobs', icon: Icons.HardDrive },
    { to: '/history', label: 'Backup History', icon: Icons.History },
    { to: '/restore', label: 'Restore', icon: Icons.Restore },
    { to: '/storage', label: 'Storage', icon: Icons.Storage },
    { to: '/alerts', label: 'Alerts', icon: Icons.Bell, badge: unreadAlertsCount },
    { to: '/users', label: 'Users', icon: Icons.Users },
    { to: '/settings', label: 'Settings', icon: Icons.Settings }
  ];

  return (
    <>
      {/* Mobile overlay backdrop */}
      {isOpen && <div className="sidebar-backdrop" onClick={onClose} />}

      <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <NavLink to="/" className="sidebar-brand" onClick={onClose}>
            <img src={logoSvg} alt="BackupGuard Logo" className="sidebar-logo" />
            <div className="brand-text">
              Backup<span>Guard</span>
            </div>
            <span className="brand-tag">v2.0</span>
          </NavLink>
        </div>

        <nav className="sidebar-nav">
          <div className="nav-section-label">Core Management</div>
          {navLinks.slice(0, 5).map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                onClick={onClose}
              >
                <Icon className="nav-icon" size={19} />
                <span>{item.label}</span>
                {item.badge ? <span className="nav-badge">{item.badge}</span> : null}
              </NavLink>
            );
          })}

          <div className="nav-section-label">Administration</div>
          {navLinks.slice(5).map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                onClick={onClose}
              >
                <Icon className="nav-icon" size={19} />
                <span>{item.label}</span>
                {item.badge ? <span className="nav-badge">{item.badge}</span> : null}
              </NavLink>
            );
          })}
        </nav>

        <div className="sidebar-footer">
          <button className="sidebar-logout-btn" onClick={handleLogout}>
            <Icons.LogOut size={18} />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>
    </>
  );
}
