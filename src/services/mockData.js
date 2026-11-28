// ==========================================================================
// BackupGuard Realistic Mock Data (Enterprise Dataset)
// ==========================================================================

export const initialStats = {
  totalBackups: 128,
  successfulBackups: 121,
  failedBackups: 7,
  storageUsed: '68 GB',
  storageAvailable: '32 GB',
  storageTotal: '100 GB',
  usedPercentage: 68,
  lastBackup: 'Today, 10:30 AM'
};

export const initialRecentActivity = [
  {
    id: 'act-001',
    name: 'Documents Vault',
    type: 'Full',
    size: '12.4 GB',
    date: 'Today, 10:30 AM',
    duration: '12 min',
    status: 'Completed',
    destination: 'D:/Backups/Documents'
  },
  {
    id: 'act-002',
    name: 'Corporate Photos & Assets',
    type: 'Incremental',
    size: '2.4 GB',
    date: 'Today, 08:15 AM',
    duration: '5 min',
    status: 'Completed',
    destination: 'NAS://192.168.1.120/media'
  },
  {
    id: 'act-003',
    name: 'Customer Production DB',
    type: 'Full',
    size: '8.2 GB',
    date: 'Yesterday, 11:45 PM',
    duration: '20 min',
    status: 'Failed',
    destination: 'S3://backupguard-us-east/db'
  },
  {
    id: 'act-004',
    name: 'Employee HR Records',
    type: 'Differential',
    size: '4.1 GB',
    date: 'Yesterday, 09:00 PM',
    duration: '8 min',
    status: 'Completed',
    destination: 'D:/Backups/HR'
  },
  {
    id: 'act-005',
    name: 'System State & VM Image',
    type: 'Full',
    size: '25.0 GB',
    date: '2026-09-19',
    duration: '35 min',
    status: 'Completed',
    destination: 'NAS://192.168.1.120/images'
  }
];

export const initialJobs = [
  {
    id: 'job-101',
    name: 'Documents Daily Sync',
    source: 'C:/Users/User/Documents',
    destination: 'E:/Backup/Documents',
    type: 'Incremental',
    schedule: 'Every Day – 10:00 PM',
    status: 'Scheduled',
    lastRun: 'Yesterday, 10:00 PM',
    nextRun: 'Today, 10:00 PM',
    compression: true,
    encryption: true
  },
  {
    id: 'job-102',
    name: 'PostgreSQL Database Dump',
    source: 'C:/Program Files/PostgreSQL/16/data',
    destination: 'E:/Backup/Databases',
    type: 'Full',
    schedule: 'Every Sunday – 02:00 AM',
    status: 'Running',
    lastRun: '2026-09-15',
    nextRun: '2026-09-22',
    compression: true,
    encryption: true
  },
  {
    id: 'job-103',
    name: 'Company Media Library',
    source: 'D:/Media/Assets',
    destination: 'NAS://192.168.1.120/media',
    type: 'Differential',
    schedule: 'Every Weekday – 06:00 PM',
    status: 'Completed',
    lastRun: 'Today, 06:00 AM',
    nextRun: 'Today, 06:00 PM',
    compression: false,
    encryption: true
  },
  {
    id: 'job-104',
    name: 'VMware Virtual Disks',
    source: 'D:/VMs/Production',
    destination: 'S3://backupguard-vault/vms',
    type: 'Full',
    schedule: 'Monthly – 1st, 12:00 AM',
    status: 'Paused',
    lastRun: '2026-09-01',
    nextRun: '2026-10-01',
    compression: true,
    encryption: true
  },
  {
    id: 'job-105',
    name: 'Source Code Repositories',
    source: 'E:/Workspace/GitProjects',
    destination: 'E:/Backup/GitArchive',
    type: 'Incremental',
    schedule: 'Every 6 Hours',
    status: 'Scheduled',
    lastRun: 'Today, 06:00 AM',
    nextRun: 'Today, 12:00 PM',
    compression: true,
    encryption: false
  }
];

export const initialHistory = [
  {
    id: 'hist-501',
    jobId: 'job-101',
    jobName: 'Documents Daily Sync',
    type: 'Incremental',
    timestamp: '2026-09-21 10:30:15',
    size: '1.2 GB',
    filesCount: 1420,
    duration: '4m 12s',
    status: 'Completed',
    hash: 'sha256:7f83b1657ff1fc53b92dc18148a1d65dfc2d4b1fa3d677284addd200126d9069'
  },
  {
    id: 'hist-502',
    jobId: 'job-103',
    jobName: 'Company Media Library',
    type: 'Differential',
    timestamp: '2026-09-21 06:00:02',
    size: '2.4 GB',
    filesCount: 380,
    duration: '5m 48s',
    status: 'Completed',
    hash: 'sha256:4b227777d4dd1fc61c6f884f48641d02b4d121d3fd328cb08b5531fcacdabf8a'
  },
  {
    id: 'hist-503',
    jobId: 'job-102',
    jobName: 'PostgreSQL Database Dump',
    type: 'Full',
    timestamp: '2026-09-20 23:45:10',
    size: '8.2 GB',
    filesCount: 52,
    duration: '19m 22s',
    status: 'Failed',
    hash: 'N/A (Error: Target disk write timeout)'
  },
  {
    id: 'hist-504',
    jobId: 'job-105',
    jobName: 'Source Code Repositories',
    type: 'Incremental',
    timestamp: '2026-09-20 18:00:05',
    size: '450 MB',
    filesCount: 6500,
    duration: '2m 15s',
    status: 'Completed',
    hash: 'sha256:ef2d127de37b942baad06145e54b0c619a1f22327b2ebbcfbec78f5564afe39d'
  },
  {
    id: 'hist-505',
    jobId: 'job-101',
    jobName: 'Documents Daily Sync',
    type: 'Incremental',
    timestamp: '2026-09-20 10:00:01',
    size: '980 MB',
    filesCount: 890,
    duration: '3m 50s',
    status: 'Completed',
    hash: 'sha256:bc511b854abff876a457c8bfbc4147eb8fa50f882f913d803301fb3e6cc46237'
  }
];

export const initialAlerts = [
  {
    id: 'alt-901',
    severity: 'critical',
    title: 'PostgreSQL Database Dump Failed',
    message: 'Backup job failed due to disk write latency exceeded on target repository E:/Backup/Databases.',
    timestamp: 'Yesterday, 11:45 PM',
    acknowledged: false
  },
  {
    id: 'alt-902',
    severity: 'warning',
    title: 'Storage Pool Exceeding 65% Capacity',
    message: 'Local Repository D:/Backups has reached 68% total capacity. Consider running retention pruner.',
    timestamp: 'Today, 07:15 AM',
    acknowledged: false
  },
  {
    id: 'alt-903',
    severity: 'info',
    title: 'Scheduled Snapshot Completed',
    message: 'Documents Daily Sync finished successfully. 1.2 GB compressed and encrypted.',
    timestamp: 'Today, 10:34 AM',
    acknowledged: true
  }
];

export const initialStoragePools = [
  {
    id: 'pool-1',
    name: 'Primary Local Repository',
    path: 'D:/Backups',
    type: 'Local NVMe',
    used: 48,
    total: 70,
    status: 'Healthy'
  },
  {
    id: 'pool-2',
    name: 'Enterprise NAS Storage',
    path: 'NAS://192.168.1.120/vault',
    type: 'NFS / SMB',
    used: 15,
    total: 20,
    status: 'Healthy'
  },
  {
    id: 'pool-3',
    name: 'AWS S3 Offsite Glacier Vault',
    path: 's3://backupguard-us-east/archive',
    type: 'Cloud Object Store',
    used: 5,
    total: 10,
    status: 'Connected'
  }
];

export const initialUsers = [
  {
    id: 'usr-1',
    name: 'Arun Kumar',
    email: 'admin@backupguard.io',
    role: 'Administrator',
    status: 'Active',
    lastLogin: 'Today, 08:10 AM'
  },
  {
    id: 'usr-2',
    name: 'Sarah Jenkins',
    email: 'sarah.j@backupguard.io',
    role: 'Backup Operator',
    status: 'Active',
    lastLogin: 'Yesterday, 04:30 PM'
  },
  {
    id: 'usr-3',
    name: 'David Zhao',
    email: 'david.z@backupguard.io',
    role: 'Security Auditor',
    status: 'Suspended',
    lastLogin: '2026-09-12'
  }
];
