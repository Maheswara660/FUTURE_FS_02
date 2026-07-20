# FUTURE_FS_02 – Client Lead Management System (Mini CRM)

<div align="center">

[![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![Express](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB_Atlas-47A248?style=for-the-badge&logo=mongodb&logoColor=white)](https://www.mongodb.com/cloud/atlas)
[![GitHub Pages](https://img.shields.io/badge/GitHub_Pages-222222?style=for-the-badge&logo=githubpages&logoColor=white)](https://pages.github.com/)
[![Render](https://img.shields.io/badge/Render-46E3B7?style=for-the-badge&logo=render&logoColor=000000)](https://render.com/)
[![License: GPL v3](https://img.shields.io/badge/License-GPLv3-blue.svg?style=for-the-badge&logo=gnu&logoColor=white)](LICENSE)

</div>

---

## 📌 Overview
This project is developed as part of the **Future Interns Full Stack Web Development Internship (Task 2)**.  
It is a comprehensive **Client Lead Management System (Mini CRM)** designed to track and manage client leads generated from website contact forms, referral channels, and marketing campaigns. The system provides lead tracking, status updates, communication history notes, analytics, and secure role-based admin access.

---

## 🚀 Features
- 📊 **Lead Listing & Pipeline Views**: Display leads with fields (`name`, `email`, `phone`, `company`, `source`, `status`, `value`). Supports both **Table View** and **Kanban Pipeline View**.
- ⚡ **Lead Status Updates**: Instant status stage updates (`New` / `Contacted` / `In Discussion` / `Converted` / `Lost`) with celebration effects.
- 📝 **Notes & Follow-ups**: Slide-over timeline drawer to log timestamped notes (`Call`, `Email`, `Meeting`, `Task`, `Social`) and schedule follow-up dates.
- 🔒 **Secure Admin Access**: JWT authentication with password hashing (`bcryptjs`) for protected CRUD operations, plus a guest preview mode.
- 📈 **Analytics Dashboard**: Metric overview cards for Total Leads, New Inquiries, Converted Clients, Conversion Rate (%), and Pipeline Revenue ($).
- 🎨 **Modern Glassmorphic UI**: Sleek aesthetic design with dark/light mode toggling and responsive mobile layout.

---

## 📸 Application Screenshots

### 1. 🌙 Dark Theme Dashboard & Pipeline Table
![Dark Theme Dashboard](assets/home_dark.png)

---

### 2. ☀️ Light Theme Dashboard Overview
![Light Theme Dashboard](assets/home_light.png)

---

### 3. ➕ New Lead Creation Modal Form
![New Lead Modal](assets/new_data.png)

---

### 4. 🔍 Dynamic Search, Filtering & Lead Operations
![Search and Filter](assets/search.png)

---

## 📂 Project Structure

```
FUTURE_FS_02/
├── .gitignore                # Git ignored files
├── LICENSE                   # GNU General Public License v3.0
├── package.json              # Master project scripts & runner
├── render.yaml               # Render web service configuration
├── README.md                 # Project documentation
├── assets/                   # Application UI Screenshots
│   ├── home_dark.png
│   ├── home_light.png
│   ├── new_data.png
│   └── search.png
├── server/                   # Backend Application (Node.js + Express)
│   ├── package.json          # Server dependencies
│   ├── server.js             # Express API entry point & CORS
│   ├── .env.example          # Environment variables template
│   ├── config/
│   │   └── db.js             # Database connection & fallback manager
│   ├── middleware/
│   │   ├── auth.js           # JWT verification middleware
│   │   └── errorHandler.js   # Centralized error handler
│   ├── models/
│   │   ├── User.js           # User / Admin schema
│   │   └── Lead.js           # Lead schema with embedded notes
│   ├── routes/
│   │   ├── authRoutes.js     # Auth routes (/api/auth)
│   │   ├── leadRoutes.js     # Lead CRUD & stats routes (/api/leads)
│   │   └── noteRoutes.js     # Notes timeline routes (/api/leads/:id/notes)
│   └── utils/
│       ├── seedData.js       # Database seeder script
│       └── storage.js        # Fallback DataStore manager
└── client/                   # Frontend Application (React + Vite)
    ├── package.json          # Client dependencies & gh-pages script
    ├── vite.config.js        # Vite config with base path
    ├── index.html            # Entry HTML & typography setup
    └── src/
        ├── App.jsx           # App wrapper & main dashboard layout
        ├── index.css         # Glassmorphism design system & themes
        ├── services/
        │   └── api.js        # API service client
        ├── context/
        │   ├── AuthContext.jsx # Admin auth state
        │   └── LeadContext.jsx # Lead state, filters & API actions
        └── components/
            ├── Navbar.jsx        # Navigation header & theme switcher
            ├── StatsOverview.jsx # Analytics overview cards
            ├── FilterBar.jsx     # Search, filter & view toggle bar
            ├── LeadTable.jsx     # Tabular lead list view
            ├── LeadKanban.jsx    # Kanban pipeline board
            ├── LeadModal.jsx     # Lead creation & edit form
            ├── LeadDrawer.jsx    # Notes & communication drawer
            ├── AuthModal.jsx     # Admin login/signup modal
            └── ConfirmDialog.jsx # Confirmation dialog
```

---

## ⚙️ Setup Instructions

### 1. Clone the Repository
```bash
git clone https://github.com/Maheswara660/FUTURE_FS_02.git
cd FUTURE_FS_02
```

### 2. Install All Dependencies
```bash
npm run install:all
```

### 3. Backend Setup
Create a `.env` file in the `server/` directory:
```env
PORT=5001
MONGODB_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/minicrm?retryWrites=true&w=majority
JWT_SECRET=minicrm_super_secret_jwt_key_2026
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```
*(If `MONGODB_URI` is left blank, the application automatically uses the local fallback DataStore for immediate zero-config testing).*

Run the backend server:
```bash
npm run server
```

### 4. Frontend Setup
Run the client development server:
```bash
npm run client
```
Or start both backend and frontend concurrently:
```bash
npm run dev
```

---

## 🌐 Live Demo Links

- 🌐 **Frontend (GitHub Pages):** [https://maheswara660.github.io/FUTURE_FS_02/](https://maheswara660.github.io/FUTURE_FS_02/)
- ⚡ **Backend API (Render):** `https://mini-crm-backend.onrender.com`
- 📡 **API Health Check:** `https://mini-crm-backend.onrender.com/api/health`

### 🔑 Demo Admin Credentials
- **Email:** `admin@crm.com`
- **Password:** `admin123`

---

## 📜 Internship Task Details
This project fulfills **Task 2: Client Lead Management System (Mini CRM)** requirements for the Future Interns Full Stack Web Development Internship:
- ✅ Build a CRM application to manage client leads.
- ✅ Implement complete CRUD operations for leads and notes.
- ✅ Add role-based authentication for admin access.
- ✅ Deploy the frontend on GitHub Pages and backend on Render with live working links.

---

## 📜 License
This project is licensed under the **GNU General Public License v3.0** — see the [LICENSE](LICENSE) file for details.
