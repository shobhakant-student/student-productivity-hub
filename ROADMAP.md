# Project Roadmap — Student Productivity Hub

> **Simple Summary (Hinglish):** Ye hamara **safar ka map** hai — Day 1 se lekar poora live website launch karne tak! Hum bilkul jaldi nahi karenge. Ek step khatam → test → samjho → phir agla step!

---

## 1. Visual Journey (Phases 1 to 8)

```mermaid
flowchart LR
    P1["Phase 1: Planning (DONE)"] --> P2["Phase 2: UI/UX Design (DONE)"]
    P2 --> P3["Phase 3: Setup & Git (DONE)"]
    P3 --> P4["Phase 4: Full-Stack App (DONE)"]
    P4 --> P5["Phase 5: Security, Tests & Practices (M5.2-M5.6 DONE)"]
    P5 --> P6["Phase 6: CI/CD Workflow Ready"]
    P6 --> P7["Phase 7: Free Live Deployment (NEXT)"]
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

### Phase 3: Environment Setup & Git Basics  *(DONE ✅)*
- **Goal:** Computer ko ready karna aur hamari "time machine" (Git) start karna.
- **Done:** Clean folder verified, `Node.js v26.15.1` + `npm 11.21.3` + `Git 2.56.1` verified (`psql` will be installed at M4.10), `.gitignore` + `README.md` created, first Git commit saved, and lightweight `client/` (`React 19`, `Vite 8`, `Tailwind CSS 4`) starter built cleanly with zero errors!

### Phase 4: Incremental Feature Development  *(DONE ✅)*
Every single milestone below follows our 8-step loop (Explain → Build → Test → Confirm):
- **M4.1 — Mini HTML/CSS/JS Warm-up (Optional quick check):** Understand how a single HTML/CSS/JS page behaves before React!
- **M4.2 — Design System & Navigation Shell:** *(DONE ✅)* Colors, typography, `Button`/`Card`/`Badge` Lego bricks, Desktop Sidebar, TopBar, Mobile Bottom Bar, and working page switching.
- **M4.3 — Landing Page:** *(DONE ✅)* Public navbar, Hero section, Dashboard preview mockup, 4 feature cards, "How It Works" steps, responsive footer, and smooth Landing ↔ Workspace toggle.
- **M4.4 — Dashboard (with sample data):** *(DONE ✅)* Greeting, 4 live `StatCard`s, interactive priority tasks (`TaskItem`), upcoming deadlines, and live daily goal `ProgressBar`.
- **M4.5 — Task Manager (CRUD + Filter + Search):** *(DONE ✅)* Add/Edit `TaskFormModal`, safe `ConfirmModal` delete, `EmptyState`, search, status/priority/subject filters, sort, live sync with Dashboard, and mobile-polished `TaskItem`.
- **M4.6 — Notes Manager (CRUD + Pin + Subject Pills + Chapterwise Sections):** *(DONE ✅)* Single-screen pill view, optional Chapter field, per-subject chapter sections with unchaptered **Notes** section last, Create/Edit/Reader modals, Pin/Unpin, search, safe delete, `EmptyState`, and live Dashboard sync.
- **M4.7 — Calendar View:** *(DONE ✅)* Interactive Mon–Sun monthly grid, color-coded event dots + auto-synced Task due dates, click-a-day details panel, Add/Edit/Delete Event modals, and live Dashboard sync.
- **M4.8 — Analytics Screen:** *(DONE ✅)* `Last 7 Days` / `All Time` toggle, 4 live KPI `StatCard`s, pure Tailwind 7-day vertical bar chart, Subject Breakdown with `ProgressBar`s, and dynamic Study Insight tip.
- **M4.9 — User Profile Screen:** *(DONE ✅)* Edit name/course/daily goal (live sync to TopBar, Dashboard greeting & goal bar), Manage Subjects (safe delete keeps items!), and working JSON backup download.
- **M4.10 — Backend Foundation (`server/`):** *(DONE ✅)* Express.js API, `/api/health` (`"database": "connected"`), local PostgreSQL `student_hub` schema (6 tables + 6 indexes), idempotent `db:seed`.
- **M4.11 — Connect Frontend to Real Backend:** *(DONE ✅)* Replaced temporary state with real PostgreSQL REST API (`/api/bootstrap`, `/api/profile`, `/api/subjects`, `/api/tasks`, `/api/notes`, `/api/events`) — verified across 3 full page refreshes!

### Phase 5: Professional Software Engineering Practices  *(In progress 🔄)*
- **M5.1 — Git & GitHub Workflow:** Create GitHub repository, push code cleanly, meaningful commit messages & simple branch workflow.
- **M5.2 — Environment Variables & Secrets Hygiene:** *(DONE ✅)* `.env`, `.env.example` (with `SESSION_SECRET` template), confirmed `.gitignore` blocks `server/.env`.
- **M5.3 — Authentication & Authorization:** *(DONE ✅)* Sign Up, Log In, Log Out, Change Password, Node `crypto.scrypt` password hashing + random salt + `timingSafeEqual`, HMAC-SHA256 signed `HttpOnly` cookie sessions, and verified per-user data isolation!
- **M5.4 — Input Validation & Error Handling:** *(DONE ✅)* Server-side UUID/date/enum/length checks, friendly `400`/`401`/`404`/`409` JSON errors, centralized error handler, and frontend inline validation.
- **M5.5 — Automated Testing & Code Quality:** *(DONE ✅)* ESLint (`client/` + `server/` — 0 errors, 0 warnings) + 16 automated unit & API tests (`node --test`, 100% passing!).
- **M5.6 — Security Audit & Backups:** *(DONE ✅)* Verified `0` npm vulnerabilities, `BACKUP_AND_SECURITY.md`, local `pg_dump` backup + `pg_restore --list` integrity check (with `backups/` git-ignored!).

### Phase 6: CI/CD Pipeline (GitHub Actions)  *(DONE ✅ — ready to run on GitHub push!)*
- **Goal:** Har code push par robot automatically check kare ki app toot toh nahi gaya!
- **Deliverables:** [.github/workflows/ci.yml](./.github/workflows/ci.yml) + [CI_CD_GUIDE.md](./CI_CD_GUIDE.md) (5 stages: Install → Lint → Build → Tests → Deployment & Secret Hygiene check!).
- **Done when:** GitHub repo created & first push (`M5.1`) shows green checkmark ✅ on Actions tab!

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
| Phase 3 — Environment Setup & Git Init | ✅ Done (Git ready + React/Vite/Tailwind starter built) |
| Phase 4 — Frontend + Backend + Database | ✅ Done! All 8 screens + Express API + local PostgreSQL live & verified |
| Phase 5 — Auth, Validation, Tests, Backups | 🔄 Almost done! `M5.2`–`M5.6` done ✅ (only `M5.1` GitHub push left before Phase 6 CI/CD!) |
| Phase 6 — GitHub Actions CI/CD | ✅ Workflow & guide ready (`ci.yml`) — push to GitHub (`M5.1`) to see green check! |
| Phase 7 — Free Live Deployment | ⬜ Next up (waiting for your approval!) |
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
