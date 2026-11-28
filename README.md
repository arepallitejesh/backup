# BackupGuard – Secure Backup and Recovery Management System

BackupGuard is an enterprise-grade web application for monitoring, scheduling, and executing data backups and disaster recovery operations.

---

## Technology Stack

### Frontend (Phase 1 & Phase 2)
- **Framework**: React 18 with Vite
- **Routing**: React Router DOM (v6)
- **API Client**: Axios
- **Styling**: Pure Vanilla CSS (CSS Custom Properties / Design Tokens, Flexbox, Grid, No Tailwind, No Bootstrap)
- **Icons**: Custom High-Performance SVG Icon Library

### Planned Backend & Infrastructure (Phases 3 - 12)
- **Language**: Java 21
- **Framework**: Spring Boot (Spring Web, Spring Data JPA, Hibernate, Spring Security)
- **Database**: MySQL & MySQL Workbench
- **Deployment**: Docker, Docker Compose, AWS

---

## Project Structure (Phase 1)

```
backup-repository-project/
├── index.html
├── package.json
├── vite.config.js
├── README.md
└── src/
    ├── assets/
    │   └── logo.svg                 # BackupGuard Vector Shield Brand Logo
    ├── components/
    │   ├── Header.jsx               # Top navigation bar with live search & alerts bell
    │   ├── Sidebar.jsx              # Responsive navigation drawer
    │   ├── StatCard.jsx             # Key metric summary card
    │   ├── StatusBadge.jsx          # Color-coded pill badge (Running, Completed, Failed, etc.)
    │   ├── BackupTable.jsx          # Reusable searchable data table
    │   ├── Modal.jsx                # Accessible modal dialog
    │   ├── Loading.jsx              # Loading spinner & state
    │   └── Icons.jsx                # Clean inline SVG icon components
    ├── pages/
    │   ├── Dashboard.jsx            # Summary statistics, storage usage bar & recent activity
    │   ├── BackupJobs.jsx           # Backup jobs list & Create Backup modal form
    │   ├── BackupHistory.jsx        # Audit trail, execution logs & download
    │   ├── Restore.jsx              # Point-in-time snapshot restore wizard
    │   ├── Storage.jsx              # Physical drives, NAS, S3 vaults & retention policies
    │   ├── Alerts.jsx               # Incidents feed & notification webhook triggers
    │   ├── Users.jsx                # Operator & administrator access control
    │   ├── Settings.jsx             # System defaults, compression & security settings
    │   ├── Login.jsx                # Enterprise login portal
    │   └── Register.jsx             # Node registration & vault initialization
    ├── services/
    │   ├── api.js                   # Axios client with fallback to in-memory state
    │   └── mockData.js              # Initial realistic datasets
    ├── styles/
    │   ├── variables.css            # Dark slate design tokens & CSS variables
    │   ├── layout.css               # Shell layout, sidebar and header responsiveness
    │   ├── components.css           # Cards, tables, forms, badges, modals
    │   └── pages.css                # Page-specific grids and progress meters
    ├── App.jsx                      # Route hierarchy & layout wrapper
    ├── main.jsx                     # Application root entry point
    └── index.css                    # Global typography & resets
```

---

## How to Run Frontend

1. Open your terminal in this directory:
   ```bash
   npm install
   ```

2. Start the Vite development server:
   ```bash
   npm run dev
   ```

3. Open your browser and navigate to:
   ```
   http://localhost:3000
   ```
   (or the local port shown by Vite)

---

## Demo Credentials
- **Email**: `admin@backupguard.io`
- **Password**: `password123`
*(Or click "Sign In" directly on the login page)*
