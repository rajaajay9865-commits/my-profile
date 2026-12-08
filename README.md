# S. Ajay Esakki Raja — Full-Stack Personal Portfolio

A modern, responsive full-stack personal portfolio built with **React, TypeScript, Tailwind CSS, Node.js, Express.js, and PostgreSQL (Drizzle ORM)** in an executive olive green and crisp white design. Projects and contact form inquiries are persisted in the database, with a protected **Project Admin** panel for live CRUD management and message review, plus a dynamic **PDF CV generator**.

---

## Key Features

- **Responsive Single-Page Portfolio**: Sticky top navigation with animated underlines, slide-out mobile drawer, Hero section, interactive About Me tabs (**Skills**, **Experience**, **Education & Certifications**), Services grid, dynamic Portfolio gallery, Certifications showcase, and Contact section.
- **Database-Driven Projects (`GET /api/projects`)**: Dynamically fetches projects from PostgreSQL with instant category filtering (**All**, **AI & NLP**, **Full-Stack**, **IoT & Hardware**) and a full Project Detail lightbox modal.
- **Protected Admin Portal**: Owner-authenticated Admin modal (Google Sign-In via Firebase Auth or server-side `ADMIN_API_KEY` Bearer token) providing:
  - Full Project CRUD (**Create, Edit, Delete**) with immediate portfolio updates.
  - Paginated **Contact Inbox** with read/unread toggles and message deletion.
- **Working Contact Form (`POST /api/contact`)**: Client and server validation, IP rate-limiting, PostgreSQL storage, optional HTTPS webhook notifications, and auto-dismissing confirmation feedback.
- **Interactive CV Preview & Dynamic PDF Download (`GET /api/cv/download`)**: Opens a formatted resume preview modal and generates a clean one-page PDF (`Ajay_Esakki_Raja_CV.pdf`) embedding profile photo, skills, roles, project titles, and certifications.
- **Multi-Database & Hosting Portability**: Includes optional MySQL schema/seed (`deployment/mysql/schema.sql`), MongoDB Mongoose models & seed script (`deployment/mongodb/`), `vercel.json`, and `render.yaml`.

---

## Featured Projects (Pre-Seeded)

| Project | Category | Core Stack |
| --- | --- | --- |
| **NeuroTag Studio (Neural Studio)** | AI & NLP | NLP, SVG Knowledge Graph, JavaScript, Node.js, MySQL/JSON/CSV |
| **FinVault-AI** | AI & NLP | Agentic AI, Document Parsing, Prompt Engineering, Full-Stack Web |
| **Timetable-Aware Classroom Ventilation & AC Control** | IoT & Hardware | ESP32, Sensirion SCD30/SCD41, PZEM-004T, PIR Sensor, IoT Telemetry |
| **HydroSense 360°** | IoT & Hardware | Schneider Modicon M221 PLC, IoT Sensors, AI Optimization, Hybrid Energy |
| **English Symposium Portal** | Full-Stack | HTML5, CSS3, JavaScript, Responsive UI/UX |

---

## Tech Stack

- **Frontend**: React 19, TypeScript, Vite, Tailwind CSS v4, Lucide Icons
- **Backend**: Node.js, Express.js, Express Rate Limit, PDFKit
- **Database & ORM**: PostgreSQL + Drizzle ORM (`pg` connection pool)
- **Authentication**: Firebase Authentication (Google Sign-In) + Firebase Admin SDK
- **Optional Templates Included**: MySQL 8 SQL schema, MongoDB Mongoose models & seed, Vercel & Render configs

---

## Project Structure

```text
├── server.ts                         # Express REST API, PDF route, and Vite/static serving
├── index.html                        # HTML entry point & Google Fonts (Outfit, Poppins, JetBrains Mono)
├── src/
│   ├── App.tsx                       # Main SPA layout, section tracking, and modal orchestration
│   ├── index.css                     # Tailwind CSS v4 theme tokens & olive-white styling
│   ├── components/
│   │   ├── Navbar.tsx                # Sticky 3-zone header + mobile slide-out drawer
│   │   ├── HeroSection.tsx           # Executive olive & white hero + academic/engineering strip
│   │   ├── AboutSection.tsx          # Portrait + interactive Skills / Experience / Education tabs
│   │   ├── ServicesSection.tsx       # 3-column capability cards with hover lift
│   │   ├── PortfolioSection.tsx      # Database-driven filterable grid + detail lightbox
│   │   ├── CertificationsSection.tsx # Verified credentials & workshops showcase
│   │   ├── ContactSection.tsx        # Direct contact info + validated API form
│   │   ├── CvPreviewModal.tsx        # Resume preview modal + Blob PDF download
│   │   └── AdminModal.tsx            # Protected Project CRUD Manager + Contact Inbox
│   ├── data/profileData.ts           # Profile bio, skills, experience, certifications & services
│   ├── db/
│   │   ├── index.ts                  # PostgreSQL pg connection pool & Drizzle client
│   │   ├── schema.ts                 # Drizzle tables: users, projects, contact_messages
│   │   ├── queries.ts                # Parameterized CRUD helpers & idempotent 5-project seed
│   │   └── drizzle.config.ts         # Drizzle Kit migration config
│   ├── lib/
│   │   ├── firebase.ts               # Client Firebase Auth initialization
│   │   └── firebase-admin.ts         # Server Firebase Admin token verification
│   ├── middleware/auth.ts            # Admin auth guard (Firebase ID Token / ADMIN_API_KEY)
│   └── server/
│       ├── validation.ts             # Request validation & URL/webhook sanitization
│       └── cvPdf.ts                  # Dynamic PDFKit resume generator
├── deployment/
│   ├── mysql/schema.sql              # Optional MySQL schema + 5-project seed
│   └── mongodb/                      # Optional Mongoose models & seed script
├── vercel.json                       # Vercel deployment configuration
├── render.yaml                       # Render Web Service manifest
└── .env.example                      # Environment variable template
```

---

## API Reference

| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| `GET` | `/api/health` | Public | Server health check |
| `GET` | `/api/projects` | Public | List ordered portfolio projects (`?category=...`) |
| `GET` | `/api/projects/admin` | Admin | Verify admin session and list all projects |
| `POST` | `/api/projects` | Admin | Create a new project |
| `PUT` | `/api/projects/:id` | Admin | Update an existing project |
| `DELETE` | `/api/projects/:id` | Admin | Delete a project |
| `POST` | `/api/contact` | Public (Rate-limited) | Validate and store a contact form submission |
| `GET` | `/api/contact` | Admin | Paginated contact messages (`?page=1&limit=25`) |
| `PATCH` | `/api/contact/:id` | Admin | Mark contact message read or unread |
| `DELETE` | `/api/contact/:id` | Admin | Delete a contact message |
| `GET` | `/api/cv/download` | Public | Generate and download `Ajay_Esakki_Raja_CV.pdf` |

---

## Local Setup

### Prerequisites
- Node.js 20+
- PostgreSQL database (or use the bundled MySQL / MongoDB templates in `deployment/`)

### 1. Clone & Install Dependencies
```bash
git clone https://github.com/rajaajay9865-commits/<your-repo-name>.git
cd <your-repo-name>
npm install
```

### 2. Configure Environment Variables
Copy `.env.example` to `.env` and configure your environment values:
```bash
cp .env.example .env
```

Required PostgreSQL runtime variables:
```env
SQL_HOST=127.0.0.1
SQL_DB_NAME=ajay_portfolio
SQL_USER=your_app_user
SQL_PASSWORD=your_app_password
SQL_ADMIN_USER=your_admin_user
SQL_ADMIN_PASSWORD=your_admin_password
```

Optional variables:
```env
ADMIN_API_KEY=your-long-random-secret-key
CORS_ORIGIN=
CONTACT_WEBHOOK_URL=
```

### 3. Push Database Schema & Run
```bash
npx drizzle-kit push --config=src/db/drizzle.config.ts
npm run dev
```

Open `http://localhost:3000`. The first request to `/api/projects` automatically seeds all five portfolio projects if the table is empty.

### 4. Production Build
```bash
npm run build
npm start
```

---

## Author

**S. Ajay Esakki Raja**  
B.E. Computer Science and Engineering (AI & ML), 2nd Year  
Dhanalakshmi College of Engineering, Chennai (Affiliated with Anna University)

- **Email**: [rajaajay9865@gmail.com](mailto:rajaajay9865@gmail.com)
- **GitHub**: [github.com/rajaajay9865-commits](https://github.com/rajaajay9865-commits)
