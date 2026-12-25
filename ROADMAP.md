# Project Roadmap — Student Productivity Hub

> **Simple Summary (Hinglish):** Ye hamara **safar ka map** hai — Day 1 se lekar poora live website launch karne tak! Hum bilkul jaldi nahi karenge. Ek step khatam → test → samjho → phir agla step!

---

## 1. Visual Journey (Phases 1 to 8)

```mermaid
flowchart LR
    P1["Phase 1: Planning (NOW)"] --> P2["Phase 2: UI/UX Design"]
    P2 --> P3["Phase 3: Setup & Git"]
    P3 --> P4["Phase 4: Build Feature by Feature"]
    P4 --> P5["Phase 5: Security, Tests & Practices"]
    P5 --> P6["Phase 6: CI/CD (GitHub Actions)"]
    P6 --> P7["Phase 7: Free Live Deployment"]
    P7 --> P8["Phase 8: Continuous Development"]
```

---

## 2. Phase-by-Phase Plan

### Phase 1: Project Planning & Documentation  *(DONE ✅)*
- **Goal:** Poora project plan likhna aur samajhna (zero coding yet!).
- **Deliverables:** All 7 `.md` files (`PROJECT_REQUIREMENTS`, `FEATURES`, `TECH_STACK`, `ARCHITECTURE`, `DATABASE_DESIGN`, `ROADMAP`, `DEVELOPMENT_GUIDE`).
- **Status:** Approved by user & moved to `C:\Users\LENOVO\OneDrive\Desktop\PROJECT\Student-Productivity-Hub-PROJECT`!

### Phase 2: UI/UX Design System & Wireframes  *(DONE ✅)*
- **Goal:** Code likhne se pehle decide karna ki website kaisi dikhegi aur feel hogi.
- **Deliverables:** [UI_UX_DESIGN.md](./UI_UX_DESIGN.md) covering colors, typography, spacing, layout, responsive breakpoints, reusable components, and wireframes for all 8 screens.
- **Status:** Approved by user!

### Phase 3: Environment Setup & Git Basics  *(Current Phase — IN PROGRESS)*
- **Goal:** Computer ko ready karna aur hamari "time machine" (Git) start karna.
- **Steps:**
  - Decide clean separate folder (outside `Ai video studio`!) so zero project mix-up happens
  - Check / install free tools: Node.js (`npm`), Git, code editor setup
  - Initialize Git (`git init`), add `.gitignore`, make our first commit (`"docs: initial project planning"`)
  - Create a lightweight starter frontend (`client/`) with React + Vite + Tailwind CSS
- **Done when:** Empty "Hello Student Productivity Hub" starter page opens in your browser and first Git commit is saved!

### Phase 4: Incremental Feature Development (One Milestone at a Time!)
Every single milestone below follows our 8-step loop (Explain → Build → Test → Confirm):
- **M4.1 — Mini HTML/CSS/JS Warm-up (Optional quick check):** Understand how a single HTML/CSS/JS page behaves before React!
- **M4.2 — Design System & Navigation Shell:** Colors, typography, Desktop Sidebar, Mobile Menu, working page switching.
- **M4.3 — Landing Page:** Hero, feature cards, "How it works", responsive footer.
- **M4.4 — Dashboard (with sample data):** Greeting, 4 summary stat cards, today's tasks preview, upcoming deadlines.
- **M4.5 — Task Manager (CRUD + Filter + Search):** Add, view, edit, complete, delete, filter by priority/status/subject.
- **M4.6 — Notes Manager (CRUD + Pin + Search):** Create/read/edit/delete notes, subject filter, pin important notes.
- **M4.7 — Calendar View:** Monthly grid, colored event dots, click-a-day details, add/edit/delete events, task due dates shown.
- **M4.8 — Analytics Screen:** Completion rate, weekly bar chart, subject breakdown, streak counter.
- **M4.9 — User Profile Screen:** Edit name, course/year, daily goal, initials/avatar color.
- **M4.10 — Backend Foundation (`server/`):** Create Express.js API, `/api/health` check, connect PostgreSQL database, create tables from `DATABASE_DESIGN.md`.
- **M4.11 — Connect Frontend to Real Backend:** Replace temporary sample data with real API calls (`tasks`, `notes`, `subjects`, `events`, `analytics`, `profile`) so data survives refresh!

### Phase 5: Professional Software Engineering Practices
- **M5.1 — Git & GitHub Workflow:** Create GitHub repository, push code cleanly, meaningful commit messages & simple branch workflow.
- **M5.2 — Environment Variables & Secrets Hygiene:** `.env`, `.env.example`, verify `.gitignore` blocks secrets.
- **M5.3 — Authentication & Authorization:** Register, Login, Logout, password hashing, protected routes, per-user data isolation.
- **M5.4 — Input Validation & Error Handling:** Server-side checks, friendly UI error states, centralized error handler.
- **M5.5 — Automated Testing & Code Quality:** ESLint linting + unit/API tests for critical flows (e.g., task CRUD, auth rules).
- **M5.6 — Security Audit & Backups:** Check common risks (SQL injection, XSS, CORS, leaked keys) + test `pg_dump` backup & restore.

### Phase 6: CI/CD Pipeline (GitHub Actions)
- **Goal:** Har code push par robot automatically check kare ki app toot toh nahi gaya!
- **Pipeline stages (added step by step):**
  1. Checkout code & install dependencies
  2. Run linting (code quality check)
  3. Run production build check (frontend)
  4. Run automated tests
  5. Deployment readiness check
- **Done when:** GitHub shows a green checkmark ✅ on our workflow run!

### Phase 7: Free Live Deployment
- **Goal:** Apne laptop se nikal kar real internet link par host karna — ₹0 / \$0 mein!
- **Steps:**
  1. Confirm current free-tier limits for Frontend, Backend, and PostgreSQL hosts
  2. Provision free cloud PostgreSQL & run database schema
  3. Configure environment variables safely in host dashboards (never in code!)
  4. Deploy Backend (`server/`) and test `/api/health`
  5. Deploy Frontend (`client/`) connected to live Backend URL
  6. Test the live site on both phone and laptop (signup → task → note → calendar → refresh → logout!)

### Phase 8: Continuous Development (Lifelong App Growth)
- Maintain future backlog (Pomodoro timer, recurring tasks, attachments, reminders, PDF export, study groups, Hinglish/English toggle).
- Before every new feature: inspect codebase → check affected files → check breaking changes → make small plan → implement & test → update docs!

---

## 3. Progress Tracker (Tick Together As We Go!)

| Milestone | Status |
| :--- | :--- |
| Phase 1 — Initial 7 Planning Docs | ✅ Approved & moved to dedicated project folder |
| Phase 2 — UI/UX Design System & Wireframes | ✅ Approved |
| Phase 3 — Environment Setup & Git Init | 🔄 Setting up Git & React/Vite/Tailwind starter |
| Phase 4 — Frontend + Backend + Database | ⬜ Pending |
| Phase 5 — Auth, Validation, Tests, Backups | ⬜ Pending |
| Phase 6 — GitHub Actions CI/CD | ⬜ Pending |
| Phase 7 — Free Live Deployment | ⬜ Pending |
| Phase 8 — Future Features | ⬜ Pending |

---

## 4. Beginner Concept Box (Naye Words Samjhein)

### Milestone
1. **What is it?** Ek bade goal ko chhote-chhote achievable checkpoints mein baantna.
2. **Why do we need it?** Taaki progress clear dikhe aur har chhoti win par confidence badhe!
3. **How does it work?** Ek waqt mein sirf ek chhota goal (e.g., "Build Task Manager") complete aur test karte hain.
4. **Where is it used in our project?** Upar M4.1 se M5.6 tak har milestone ek chhota finish line hai.
5. **Real-life example:** Poora syllabus ek raat mein nahi padhte — Chapter 1 khatam, tick lagao; phir Chapter 2!

### CI/CD (Continuous Integration / Continuous Delivery)
1. **What is it?** Automatic system jo har naye code ko check/test karta hai (**CI**) aur sahi hone par live deploy karne mein help karta hai (**CD**).
2. **Why do we need it?** Manually har baar sab test karna boring aur risky hai.
3. **How does it work?** GitHub Actions har push par scripts run karke pass ✅ ya fail ❌ dikhata hai.
4. **Where is it used in our project?** Phase 6 (`.github/workflows/ci.yml`).
5. **Real-life example:** Biscuit factory ka conveyor belt — har packet automatic machine se check aur pack hokar bahar jaata hai!
