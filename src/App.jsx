import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Outlet } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import ErrorBoundary from './components/ErrorBoundary';
import Dashboard from './pages/Dashboard';
import BackupJobs from './pages/BackupJobs';
import BackupHistory from './pages/BackupHistory';
import Restore from './pages/Restore';
import Storage from './pages/Storage';
import Alerts from './pages/Alerts';
import Users from './pages/Users';
import Settings from './pages/Settings';
import Login from './pages/Login';
import Register from './pages/Register';

/**
 * Main Layout Wrapper for Authenticated Pages
 */
function AppLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const unreadAlertsCount = 2;

  return (
    <div className="app-layout">
      {/* Sidebar Navigation */}
      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        unreadAlertsCount={unreadAlertsCount}
      />

      {/* Main Content Viewport */}
      <div className="main-wrapper">
        <Header
          onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
          unreadAlertsCount={unreadAlertsCount}
        />
        <main className="content-area">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

/**
 * Root Application Component with Routes
 */
export default function App() {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <Routes>
          {/* Public Authentication Routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Protected Dashboard Layout Routes */}
          <Route element={<AppLayout />}>
            <Route path="/" element={<Dashboard />} />
            <Route path="/jobs" element={<BackupJobs />} />
            <Route path="/history" element={<BackupHistory />} />
            <Route path="/restore" element={<Restore />} />
            <Route path="/storage" element={<Storage />} />
            <Route path="/alerts" element={<Alerts />} />
            <Route path="/users" element={<Users />} />
            <Route path="/settings" element={<Settings />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ErrorBoundary>
  );
}
