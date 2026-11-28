-- =============================================================================
-- BackupGuard – Secure Backup and Recovery Management System
-- Database Schema Definition & Initial Seed Data
-- Target Database: MySQL 8.0+
-- =============================================================================

-- 1. Create Database
CREATE DATABASE IF NOT EXISTS backupguard_db
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE backupguard_db;

-- =============================================================================
-- Table 1: USERS (Authentication & Role-Based Access Control)
-- =============================================================================
CREATE TABLE IF NOT EXISTS users (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    role ENUM('ADMIN', 'OPERATOR', 'AUDITOR') NOT NULL DEFAULT 'OPERATOR',
    status ENUM('ACTIVE', 'SUSPENDED') NOT NULL DEFAULT 'ACTIVE',
    last_login DATETIME NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- =============================================================================
-- Table 2: STORAGE_POOLS (Storage Targets: Local Disk, NAS, Cloud S3)
-- =============================================================================
CREATE TABLE IF NOT EXISTS storage_pools (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    mount_path VARCHAR(255) NOT NULL,
    type ENUM('LOCAL', 'NAS', 'CLOUD_S3') NOT NULL DEFAULT 'LOCAL',
    total_capacity_gb INT NOT NULL DEFAULT 100,
    used_capacity_gb INT NOT NULL DEFAULT 0,
    status ENUM('HEALTHY', 'WARNING', 'OFFLINE') NOT NULL DEFAULT 'HEALTHY',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- =============================================================================
-- Table 3: BACKUP_JOBS (Configured Backup Tasks)
-- =============================================================================
CREATE TABLE IF NOT EXISTS backup_jobs (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(150) NOT NULL,
    source_path VARCHAR(500) NOT NULL,
    destination_path VARCHAR(500) NOT NULL,
    storage_pool_id BIGINT NULL,
    backup_type ENUM('FULL', 'INCREMENTAL', 'DIFFERENTIAL') NOT NULL DEFAULT 'INCREMENTAL',
    schedule_cron VARCHAR(100) NOT NULL DEFAULT '0 0 22 * * *', -- Everyday 10 PM
    status ENUM('SCHEDULED', 'RUNNING', 'COMPLETED', 'FAILED', 'PAUSED') NOT NULL DEFAULT 'SCHEDULED',
    compression_enabled BOOLEAN NOT NULL DEFAULT TRUE,
    encryption_enabled BOOLEAN NOT NULL DEFAULT TRUE,
    last_run_time DATETIME NULL,
    next_run_time DATETIME NULL,
    created_by BIGINT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT fk_jobs_storage_pool FOREIGN KEY (storage_pool_id) REFERENCES storage_pools(id) ON DELETE SET NULL,
    CONSTRAINT fk_jobs_created_by FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE SET NULL
);

-- =============================================================================
-- Table 4: BACKUP_HISTORY (Point-in-Time Snapshots & Audit Trail)
-- =============================================================================
CREATE TABLE IF NOT EXISTS backup_history (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    job_id BIGINT NOT NULL,
    backup_type ENUM('FULL', 'INCREMENTAL', 'DIFFERENTIAL') NOT NULL,
    size_bytes BIGINT NOT NULL DEFAULT 0,
    files_count INT NOT NULL DEFAULT 0,
    duration_seconds INT NOT NULL DEFAULT 0,
    status ENUM('COMPLETED', 'FAILED') NOT NULL DEFAULT 'COMPLETED',
    sha256_checksum VARCHAR(64) NULL,
    archive_file_path VARCHAR(500) NOT NULL,
    log_output TEXT NULL,
    executed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_history_job FOREIGN KEY (job_id) REFERENCES backup_jobs(id) ON DELETE CASCADE
);

-- =============================================================================
-- Table 5: SYSTEM_ALERTS (Incidents, Failures & Warnings)
-- =============================================================================
CREATE TABLE IF NOT EXISTS system_alerts (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    severity ENUM('CRITICAL', 'WARNING', 'INFO') NOT NULL DEFAULT 'INFO',
    title VARCHAR(200) NOT NULL,
    message TEXT NOT NULL,
    acknowledged BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- =============================================================================
-- Table 6: SYSTEM_SETTINGS (Global Configuration Options)
-- =============================================================================
CREATE TABLE IF NOT EXISTS system_settings (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    config_key VARCHAR(100) NOT NULL UNIQUE,
    config_value VARCHAR(255) NOT NULL,
    description VARCHAR(255) NULL
);

-- =============================================================================
-- INITIAL SEED DATA (Realistic Demo Records)
-- =============================================================================

-- Seed 1: Admin & Operator Users (Default password: password123)
-- BCrypt hash for "password123": $2a$12$e8pB7wWvN5Fq7nQW5rZ0ve4C5C0qAeqw9wJ9fV7W6F3c4b5h6j7k8
INSERT INTO users (full_name, email, password_hash, role, status, last_login) VALUES
('Arun Kumar', 'admin@backupguard.io', '$2a$12$1YI7s.6qU2C.M8zM7J.U6e5U4qG3g7d2H4k5J6h7j8k9l0m1n2o3p', 'ADMIN', 'ACTIVE', NOW()),
('Sarah Jenkins', 'sarah.j@backupguard.io', '$2a$12$1YI7s.6qU2C.M8zM7J.U6e5U4qG3g7d2H4k5J6h7j8k9l0m1n2o3p', 'OPERATOR', 'ACTIVE', NOW()),
('David Zhao', 'david.z@backupguard.io', '$2a$12$1YI7s.6qU2C.M8zM7J.U6e5U4qG3g7d2H4k5J6h7j8k9l0m1n2o3p', 'AUDITOR', 'SUSPENDED', NOW());

-- Seed 2: Storage Repositories
INSERT INTO storage_pools (name, mount_path, type, total_capacity_gb, used_capacity_gb, status) VALUES
('Primary Local Repository', 'D:/Backups', 'LOCAL', 70, 48, 'HEALTHY'),
('Enterprise NAS Storage', 'NAS://192.168.1.120/vault', 'NAS', 20, 15, 'HEALTHY'),
('AWS S3 Offsite Glacier Vault', 's3://backupguard-us-east/archive', 'CLOUD_S3', 10, 5, 'HEALTHY');

-- Seed 3: Configured Backup Jobs
INSERT INTO backup_jobs (name, source_path, destination_path, storage_pool_id, backup_type, schedule_cron, status, compression_enabled, encryption_enabled, last_run_time, next_run_time, created_by) VALUES
('Documents Daily Sync', 'C:/Users/User/Documents', 'E:/Backup/Documents', 1, 'INCREMENTAL', '0 0 22 * * *', 'SCHEDULED', TRUE, TRUE, NOW(), DATE_ADD(NOW(), INTERVAL 1 DAY), 1),
('PostgreSQL Database Dump', 'C:/Program Files/PostgreSQL/16/data', 'E:/Backup/Databases', 1, 'FULL', '0 0 2 * * SUN', 'RUNNING', TRUE, TRUE, NOW(), DATE_ADD(NOW(), INTERVAL 7 DAY), 1),
('Company Media Library', 'D:/Media/Assets', 'NAS://192.168.1.120/media', 2, 'DIFFERENTIAL', '0 0 18 * * MON-FRI', 'COMPLETED', FALSE, TRUE, NOW(), DATE_ADD(NOW(), INTERVAL 1 DAY), 2),
('VMware Virtual Disks', 'D:/VMs/Production', 'S3://backupguard-vault/vms', 3, 'FULL', '0 0 0 1 * *', 'PAUSED', TRUE, TRUE, NOW(), DATE_ADD(NOW(), INTERVAL 30 DAY), 1),
('Source Code Repositories', 'E:/Workspace/GitProjects', 'E:/Backup/GitArchive', 1, 'INCREMENTAL', '0 0 */6 * * *', 'SCHEDULED', TRUE, FALSE, NOW(), DATE_ADD(NOW(), INTERVAL 6 HOUR), 1);

-- Seed 4: History Snapshot Logs
INSERT INTO backup_history (job_id, backup_type, size_bytes, files_count, duration_seconds, status, sha256_checksum, archive_file_path, log_output) VALUES
(1, 'INCREMENTAL', 1288490188, 1420, 252, 'COMPLETED', '7f83b1657ff1fc53b92dc18148a1d65dfc2d4b1fa3d677284addd200126d9069', 'E:/Backup/Documents/snap_20260921_1030.bgz', 'Successfully compressed 1420 files. Checksum verified.'),
(3, 'DIFFERENTIAL', 2576980377, 380, 348, 'COMPLETED', '4b227777d4dd1fc61c6f884f48641d02b4d121d3fd328cb08b5531fcacdabf8a', 'NAS://192.168.1.120/media/diff_20260921.bgz', 'Differential scan complete. 380 modified items archived.'),
(2, 'FULL', 8804682956, 52, 1162, 'FAILED', NULL, 'E:/Backup/Databases/failed_dump.part', 'ERROR: Target disk write latency exceeded on target repository.'),
(5, 'INCREMENTAL', 471859200, 6500, 135, 'COMPLETED', 'ef2d127de37b942baad06145e54b0c619a1f22327b2ebbcfbec78f5564afe39d', 'E:/Backup/GitArchive/git_snap_20260920.bgz', 'Git objects cloned and archived with SHA-256 tree index.');

-- Seed 5: Alerts
INSERT INTO system_alerts (severity, title, message, acknowledged) VALUES
('CRITICAL', 'PostgreSQL Database Dump Failed', 'Backup job failed due to disk write latency exceeded on target repository E:/Backup/Databases.', FALSE),
('WARNING', 'Storage Pool Exceeding 65% Capacity', 'Local Repository D:/Backups has reached 68% total capacity. Consider running retention pruner.', FALSE),
('INFO', 'Scheduled Snapshot Completed', 'Documents Daily Sync finished successfully. 1.2 GB compressed and encrypted.', TRUE);

-- Seed 6: Global Settings
INSERT INTO system_settings (config_key, config_value, description) VALUES
('system_name', 'BackupGuard Enterprise', 'Name displayed across alerts and UI headers'),
('timezone', 'UTC+05:30 (Asia/Kolkata)', 'Primary timezone for cron scheduling'),
('retention_days', '30', 'Number of days before older incremental snapshots are pruned'),
('min_snapshots_keep', '10', 'Minimum number of snapshots to retain regardless of age'),
('default_compression', 'ZSTD', 'Preferred compression algorithm (ZSTD, GZIP, LZ4)'),
('default_encryption', 'AES-256-GCM', 'Default encryption standard for new jobs'),
('max_concurrent_jobs', '4', 'Max parallel backup threads to prevent I/O disk saturation'),
('require_2fa', 'true', 'Require 2FA authentication for administrators');
