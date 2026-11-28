
import axios from 'axios';

import {
  initialStats,
  initialRecentActivity,
  initialJobs,
  initialHistory,
  initialAlerts,
  initialStoragePools,
  initialUsers
} from './mockData';

// Axios client for Spring Boot backend
const api = axios.create({
  baseURL: 'http://localhost:2300/api',
  headers: {
    'Content-Type': 'application/json'
  },
  timeout: 5000
});

// Connect frontend to backend
const CONNECT_TO_BACKEND = true;

// ---------------------------------------------------------
// MOCK DATA
// ---------------------------------------------------------

let statsState = { ...initialStats };
let jobsState = [...initialJobs];
let activityState = [...initialRecentActivity];
let historyState = [...initialHistory];
let alertsState = [...initialAlerts];
let storageState = [...initialStoragePools];
let usersState = [...initialUsers];

// ---------------------------------------------------------
// SCHEDULE CONVERSION
// ---------------------------------------------------------

const convertScheduleToCron = (schedule) => {
  switch (schedule) {
    case 'Every Day – 10:00 PM':
      return '0 0 22 * * *';

    case 'Every 6 Hours':
      return '0 0 */6 * * *';

    case 'Every Weekday – 06:00 PM':
      return '0 0 18 * * MON-FRI';

    case 'Weekly – Sunday 02:00 AM':
      return '0 0 2 * * SUN';

    case 'Monthly – 1st, 12:00 AM':
      return '0 0 0 1 * *';

    case 'Manual Execution Only':
      return 'MANUAL';

    case 'Every Minute (TEST)':
      return '0 * * * * *';

    default:
      return '0 0 22 * * *';
  }
};

// ---------------------------------------------------------
// BACKEND JOB → FRONTEND JOB
// ---------------------------------------------------------

const mapBackendJobToFrontend = (job) => {
  return {
    id: job.id,
    name: job.name,
    source: job.sourcePath,
    destination: job.destinationPath,

    type: job.backupType
      ? job.backupType.charAt(0) +
        job.backupType.slice(1).toLowerCase()
      : '',

    schedule: job.scheduleCron,

    status: job.status
      ? job.status.charAt(0) +
        job.status.slice(1).toLowerCase()
      : '',

    compression: job.compressionEnabled,
    encryption: job.encryptionEnabled,
    lastRun: job.lastRunTime || 'Never',
    nextRun: job.nextRunTime || 'Pending'
  };
};

// ---------------------------------------------------------
// BACKUP SERVICE
// ---------------------------------------------------------

export const BackupService = {

  // =======================================================
  // DASHBOARD
  // =======================================================

  async getDashboardStats() {
    if (CONNECT_TO_BACKEND) {
      try {
        const response = await api.get('/stats');
        return response.data;
      } catch (err) {
        console.warn(
          'Backend offline, using mock stats:',
          err.message
        );
      }
    }

    return Promise.resolve({ ...statsState });
  },

  // =======================================================
  // RECENT ACTIVITY
  // =======================================================

  async getRecentActivity() {
    if (CONNECT_TO_BACKEND) {
      try {
        const response = await api.get('/activity');
        return response.data;
      } catch (err) {
        console.warn(
          'Backend offline, using mock activity:',
          err.message
        );
      }
    }

    return Promise.resolve([...activityState]);
  },

  // =======================================================
  // GET BACKUP JOBS
  // =======================================================

  async getJobs() {
    if (CONNECT_TO_BACKEND) {
      try {
        const response = await api.get('/jobs');

        return response.data.map(
          mapBackendJobToFrontend
        );
      } catch (err) {
        console.warn(
          'Backend offline, using mock jobs:',
          err.message
        );
      }
    }

    return Promise.resolve([...jobsState]);
  },

  // =======================================================
  // CREATE BACKUP JOB
  // =======================================================

  async createJob(jobData) {
    if (CONNECT_TO_BACKEND) {
      try {
        const backendJob = {
          name: jobData.name,
          sourcePath: jobData.source,
          destinationPath: jobData.destination,
          backupType: jobData.type.toUpperCase(),

          scheduleCron: convertScheduleToCron(
            jobData.schedule
          ),

          compressionEnabled: jobData.compression,
          encryptionEnabled: jobData.encryption
        };

        console.log(
          'Sending Backup Job to backend:',
          backendJob
        );

        const response = await api.post(
          '/jobs',
          backendJob
        );

        return mapBackendJobToFrontend(response.data);

      } catch (err) {
        console.error(
          'Error creating backup job:',
          err
        );

        throw err;
      }
    }

    const newJob = {
      id: `job-${Date.now().toString().slice(-4)}`,
      ...jobData,
      status: 'Scheduled',
      lastRun: 'Never',
      nextRun: 'Pending run'
    };

    jobsState = [newJob, ...jobsState];

    return Promise.resolve(newJob);
  },

  // =======================================================
  // UPDATE BACKUP JOB STATUS
  // =======================================================

  async updateJobStatus(id, newStatus) {
    if (CONNECT_TO_BACKEND) {
      try {
        const response = await api.patch(
          `/jobs/${id}/status`,
          {
            status: newStatus.toUpperCase()
          }
        );

        return mapBackendJobToFrontend(response.data);

      } catch (err) {
        console.error(
          'Error updating job status:',
          err
        );

        throw err;
      }
    }

    jobsState = jobsState.map(job =>
      job.id === id
        ? { ...job, status: newStatus }
        : job
    );

    return Promise.resolve(
      jobsState.find(job => job.id === id)
    );
  },

  // =======================================================
  // START BACKUP JOB
  // =======================================================

  async startJob(id) {
    if (CONNECT_TO_BACKEND) {
      try {
        const response = await api.post(
          `/jobs/${id}/start`
        );

        return mapBackendJobToFrontend(response.data);

      } catch (err) {
        console.error(
          'Error starting backup job:',
          err
        );

        throw err;
      }
    }

    throw new Error(
      'Backend connection is disabled'
    );
  },

  // =======================================================
  // DELETE BACKUP JOB
  // =======================================================

  async deleteJob(id) {
    if (CONNECT_TO_BACKEND) {
      try {
        await api.delete(`/jobs/${id}`);
        return true;

      } catch (err) {
        console.error(
          'Error deleting backup job:',
          err
        );

        throw err;
      }
    }

    jobsState = jobsState.filter(
      job => job.id !== id
    );

    return Promise.resolve(true);
  },

  // =======================================================
  // HISTORY
  // =======================================================

  async getHistory() {
    if (CONNECT_TO_BACKEND) {
      try {
        const response = await api.get('/history');
        return response.data;

      } catch (err) {
        console.warn(
          'Backend offline, using mock history:',
          err.message
        );
      }
    }

    return Promise.resolve([...historyState]);
  },

  // =======================================================
  // STORAGE
  // =======================================================

  async getStoragePools() {
    if (CONNECT_TO_BACKEND) {
      try {
        const response = await api.get('/storage');
        return response.data;

      } catch (err) {
        console.warn(
          'Backend offline, using mock storage:',
          err.message
        );
      }
    }

    return [...storageState];
  },

  // ADD STORAGE POOL
  async addStoragePool(pool) {
    if (CONNECT_TO_BACKEND) {
      try {
        const response = await api.post(
          '/storage',
          pool
        );

        return response.data;

      } catch (err) {
        console.error(
          'Error adding storage pool:',
          err
        );

        throw err;
      }
    }

    const newPool = {
      id: `storage-${Date.now()}`,
      ...pool
    };

    storageState = [...storageState, newPool];

    return newPool;
  },

  // =======================================================
  // ALERTS
  // =======================================================

  async getAlerts() {
    if (CONNECT_TO_BACKEND) {
      try {
        const response = await api.get('/alerts');
        return response.data;

      } catch (err) {
        console.warn(
          'Backend offline, using mock alerts:',
          err.message
        );
      }
    }

    return Promise.resolve([...alertsState]);
  },

  // =======================================================
  // ACKNOWLEDGE ALERT
  // =======================================================

  async acknowledgeAlert(id) {
    if (CONNECT_TO_BACKEND) {
      try {
        const response = await api.patch(
          `/alerts/${id}/ack`
        );

        return response.data;

      } catch (err) {
        console.warn(
          'Backend offline, acknowledging in mock:',
          err.message
        );
      }
    }

    alertsState = alertsState.map(alt =>
      alt.id === id
        ? { ...alt, acknowledged: true }
        : alt
    );

    return Promise.resolve(
      alertsState.find(a => a.id === id)
    );
  },

  // =======================================================
  // USERS
  // =======================================================

  async getUsers() {
    if (CONNECT_TO_BACKEND) {
      try {
        const response = await api.get('/users');
        return response.data;

      } catch (err) {
        console.warn(
          'Backend offline, using mock users:',
          err.message
        );
      }
    }

    return Promise.resolve([...usersState]);
  },

  // =======================================================
  // CREATE USER
  // =======================================================

  async createUser(userData) {
    if (CONNECT_TO_BACKEND) {
      try {
        const response = await api.post(
          '/users',
          userData
        );

        return response.data;

      } catch (err) {
        console.warn(
          'Backend offline, creating in mock:',
          err.message
        );
      }
    }

    const newUser = {
      id: `usr-${Date.now().toString().slice(-3)}`,
      ...userData,
      status: 'Active',
      lastLogin: 'Never'
    };

    usersState = [...usersState, newUser];

    return Promise.resolve(newUser);
  }
};

// Export Axios client
export default api;
