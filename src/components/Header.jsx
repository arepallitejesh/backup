import React, { useState, useRef, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Icons from './Icons';

export default function Header({ onToggleSidebar, unreadAlertsCount = 2 }) {
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [user, setUser] = useState(null);

  const userMenuRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();

  // Get logged-in user from localStorage
  useEffect(() => {
    const storedUser = localStorage.getItem('user');

    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  // Convert backend role into a user-friendly name
  const getRoleName = (role) => {
    switch (role) {
      case 'ADMIN':
        return 'Administrator';

      case 'OPERATOR':
        return 'Operator';

      case 'AUDITOR':
        return 'Auditor';

      default:
        return 'User';
    }
  };

  // Generate initials from user's full name
  const getInitials = (fullName) => {
    if (!fullName) {
      return 'U';
    }

    return fullName
      .split(' ')
      .map(name => name[0])
      .join('')
      .toUpperCase();
  };

  // Determine page title based on current route
  const getPageTitle = (pathname) => {
    switch (pathname) {
      case '/':
        return {
          title: 'System Dashboard',
          subtitle: 'Overview of storage, backup jobs, and fleet status'
        };

      case '/jobs':
        return {
          title: 'Backup Jobs',
          subtitle: 'Configure, schedule, and execute automated backup tasks'
        };

      case '/history':
        return {
          title: 'Backup History',
          subtitle: 'Comprehensive audit trail of past backup executions'
        };

      case '/restore':
        return {
          title: 'Restore & Recovery',
          subtitle: 'Select snapshots and recover system or directory data'
        };

      case '/storage':
        return {
          title: 'Storage Repositories',
          subtitle: 'Manage disk pools, NAS endpoints, and cloud vaults'
        };

      case '/alerts':
        return {
          title: 'Alerts & Incidents',
          subtitle: 'Monitor failure notices, capacity thresholds, and system events'
        };

      case '/users':
        return {
          title: 'User Management',
          subtitle: 'Manage system operators, auditors, and role-based permissions'
        };

      case '/settings':
        return {
          title: 'System Settings',
          subtitle: 'Global backup policies, compression, and security configurations'
        };

      default:
        return {
          title: 'BackupGuard',
          subtitle: 'Enterprise Backup & Recovery Management'
        };
    }
  };

  const { title, subtitle } = getPageTitle(location.pathname);

  // Close dropdown when clicked outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (
        userMenuRef.current &&
        !userMenuRef.current.contains(e.target)
      ) {
        setUserMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <header className="header">

      <div className="header-left">

        <button
          className="mobile-menu-btn"
          onClick={onToggleSidebar}
          aria-label="Toggle navigation menu"
        >
          <Icons.Menu size={22} />
        </button>

        <div className="page-title-group">
          <h1>{title}</h1>
          <div className="page-subtitle">
            {subtitle}
          </div>
        </div>

      </div>

      <div className="header-right">

        {/* Global Search Bar */}
        <div className="header-search">

          <Icons.Search
            className="header-search-icon"
            size={16}
          />

          <input
            type="text"
            placeholder="Search jobs, archives, hashes..."
          />

        </div>

        {/* Notifications */}
        <button
          className="notification-btn"
          onClick={() => navigate('/alerts')}
          title="View Alerts"
          aria-label="View system alerts"
        >

          <Icons.Bell size={20} />

          {unreadAlertsCount > 0 && (
            <span className="notification-badge">
              {unreadAlertsCount}
            </span>
          )}

        </button>

        {/* User Profile */}
        <div
          className="user-profile-menu"
          ref={userMenuRef}
        >

          <div
            className="user-profile-trigger"
            onClick={() => setUserMenuOpen(!userMenuOpen)}
          >

            {/* Dynamic Avatar */}
            <div className="user-avatar">
              {getInitials(user?.fullName)}
            </div>

            {/* Dynamic User Information */}
            <div className="user-info">

              <span className="user-name">
                {user?.fullName || 'User'}
              </span>

              <span className="user-role">
                {getRoleName(user?.role)}
              </span>

            </div>

            <Icons.ChevronDown
              size={14}
              style={{
                color: 'var(--text-muted)',
                marginLeft: 4
              }}
            />

          </div>

          {/* User Dropdown */}
          {userMenuOpen && (

            <div className="user-menu-dropdown">

              <button
                onClick={() => {
                  navigate('/settings');
                  setUserMenuOpen(false);
                }}
              >
                <Icons.Settings size={16} />
                <span>Account Settings</span>
              </button>

              <button
                onClick={() => {
                  navigate('/users');
                  setUserMenuOpen(false);
                }}
              >
                <Icons.Users size={16} />
                <span>Team Members</span>
              </button>

              <div className="dropdown-divider" />

              {/* Sign Out */}
              <button
                style={{ color: 'var(--danger)' }}
                onClick={() => {

                  // Remove logged-in user
                  localStorage.removeItem('user');

                  // Go to login page
                  navigate('/login');

                  // Close dropdown
                  setUserMenuOpen(false);
                }}
              >
                <Icons.LogOut size={16} />
                <span>Sign Out</span>
              </button>

            </div>

          )}

        </div>

      </div>

    </header>
  );
}