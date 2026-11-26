# 📸 PixVerse — Modern Cloud Photo Gallery & Media Suite

[![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-5.4-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Supabase](https://img.shields.io/badge/Supabase-PostgreSQL_%26_Storage-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white)](https://supabase.com/)
[![Node.js](https://img.shields.io/badge/Node.js-18+-339933?style=for-the-badge&logo=node.js&logoColor=white)](https://nodejs.org/)
[![Express](https://img.shields.io/badge/Express-Backend_API-000000?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com/)
[![Netlify](https://img.shields.io/badge/Netlify-Deployed-00C7B7?style=for-the-badge&logo=netlify&logoColor=white)](https://www.netlify.com/)

**PixVerse** is a modern, responsive web application and cloud media suite designed to provide a privacy-conscious, feature-rich alternative to services like Google Photos and Apple Photos. It combines **multi-user cloud storage**, **interactive timelines**, **in-browser photo editing**, and **Instagram-style memories** in a clean, high-performance interface.

---

## 🌟 Key Features

### 📅 1. Interactive Timeline & Masonry Gallery
- Displays your photo stream chronologically with intuitive date group separators.
- Responsive masonry grid with lazy loading and high-resolution thumbnail generation.

### ✨ 2. Memories Bar & Stories View
- Relive past events with auto-curated "On this day" moments.
- Interactive full-screen **Stories Modal** with auto-advance and touch swipe gestures.

### 🎨 3. Built-In In-Browser Photo Editor
- Fine-tune images directly inside the browser before sharing or saving.
- Real-time sliders for **Brightness**, **Contrast**, **Saturation**, and one-click artistic filters (Vintage, Noir, Vivid, Warm).

### 📁 4. Smart Album Management & Multi-Select
- Organize photos into custom albums with custom covers.
- Multi-select action bar to favorite, download, add to album, or soft-delete multiple items simultaneously.

### 🔍 5. Immersive Lightbox & Metadata Viewer
- High-fidelity full-screen photo preview with zoom and pan capabilities.
- Inspect detailed EXIF metadata including capture date, resolution, file size, and upload timestamps.

### 🗑️ 6. Trash & Soft-Delete Recovery System
- Two-stage deletion process prevents accidental data loss.
- Soft-deleted photos can be restored back to the gallery with one click or permanently purged.

### 🔐 7. Multi-User Isolation & Cloud Architecture
- Built on **Supabase PostgreSQL** with automated database migrations and Row-Level Security (RLS).
- Dedicated media buckets on **Supabase Storage** for scalable asset hosting.

---

## 🛠️ Technology Stack

| Layer | Technology | Purpose |
| :--- | :--- | :--- |
| **Frontend UI** | React 18 + Vite | Component-driven, ultra-fast client-rendered application |
| **Styling** | Custom Modern CSS + Icons | Sleek dark theme, glassmorphism, responsive breakpoints |
| **Backend API** | Node.js + Express | Dedicated backend service for authentication & media routing |
| **Database** | Supabase (PostgreSQL) | Relational schema, album associations, user preferences |
| **Cloud Storage** | Supabase Storage | Multi-resolution image upload & CDN delivery |
| **Linting & Quality**| Oxlint | High-speed JavaScript linting |
| **Deployment** | Netlify | Global CDN hosting with SPA redirect support (`netlify.toml`) |

---

## 📁 Project Structure

```
photogalary/
├── public/                 # Static assets, icons, and _redirects
├── server/                 # Express backend API server
│   ├── auth.js             # Authentication endpoints & JWT validation
│   ├── db.js               # Database connection pool
│   ├── index.js            # Express server entry point
│   └── package.json        # Server-side dependencies
├── src/                    # React frontend application
│   ├── assets/             # Branding graphics and hero images
│   ├── components/         # Modular UI architecture
│   │   ├── common/         # ToastContainer, EmptyState, PixVerseLogo
│   │   ├── gallery/        # TimelineView, PhotoCard, FloatingActionBar, MemoriesBar
│   │   ├── layout/         # Navbar, Sidebar, CategoryBar
│   │   ├── modals/         # PhotoEditorModal, LightboxModal, UploadModal, StoriesModal
│   │   └── views/          # AlbumsView, ExploreView, FavoritesView, TrashView
│   ├── api.js              # Centralized API fetch handlers
│   ├── supabase.js         # Supabase client SDK integration
│   ├── App.jsx             # Main application layout & state
│   └── main.jsx            # React root DOM mount
├── supabase/               # Database migrations & schemas
│   └── migrations/         # PostgreSQL table creation & storage policies
├── netlify.toml            # Netlify build configuration & redirect rules
└── package.json            # Frontend dependencies & Vite scripts
```

---

## 🚀 Quick Start Guide

### Prerequisites
- [Node.js](https://nodejs.org/) (version 18+)
- [Git](https://git-scm.com/)
- A free [Supabase](https://supabase.com/) account

### 1. Clone the Repository
```bash
git clone https://github.com/tec-ritam/photogalary.git
cd photogalary
```

### 2. Frontend Setup
```bash
# Install frontend dependencies
npm install

# Start Vite development server
npm run dev
```
The app will be running at **`http://localhost:5173`**.

### 3. Backend Setup (Optional for standalone API)
```bash
cd server
npm install
npm start
```
The backend API starts on **`http://localhost:5000`**.

### 4. Environment Variables
Create a `.env` file in the root directory:
```env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 5. Production Build
```bash
npm run build
```
Generates production-ready static assets in `dist/`.

---

## 👨‍💻 Author

**Ritam Bhoumik**  
- **Department**: Department of Computational Sciences, Brainware University  
- **GitHub**: [@tec-ritam](https://github.com/tec-ritam)  
- **Email**: [britam0099@gmail.com](mailto:britam0099@gmail.com)
