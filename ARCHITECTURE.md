# System Architecture — Student Productivity Hub

> **Simple Summary (Hinglish):** Architecture ka matlab hai: **"Humari website ke alag-alag hisse kaise organized hain aur ek doosre se kaise baat karte hain?"**  
> Socho ek **Restaurant** — customer, waiter, kitchen, aur pantry! Hamara web app bilkul waise hi kaam karta hai!

---

## 1. The Restaurant Analogy (Sabse Aasaan Mental Model)

| Restaurant Part | Our App Part | Job |
| :--- | :--- | :--- |
| Dining Table & Menu | **Frontend (React + Tailwind CSS)** | Student jo screen dekhta hai aur buttons dabata hai |
| Polite Waiter | **REST API (HTTP Requests + JSON)** | Student ka request kitchen tak le jaata hai aur reply laata hai |
| Kitchen & Chef | **Backend (Node.js + Express.js)** | Rules check karta hai (login hai? data sahi hai?) aur kaam karta hai |
| Pantry / Fridge | **Database (PostgreSQL)** | Saara data safely store aur organize karke rakhta hai |
| Gatekeeper / Security Guard | **Authentication & Validation (Phase 5)** | Ensure karta hai ki koi galat data ya stranger doosre ka data na dekhe |

---

## 2. High-Level Architecture Diagram

```mermaid
flowchart LR
    subgraph UserSide["Student's Device (Browser)"]
        UI["React + Tailwind CSS (Frontend)"]
    end

    subgraph ServerSide["Backend Server"]
        API["Express.js REST API (Routes & Rules)"]
        AUTH["Auth & Validation Middleware (Phase 5)"]
    end

    subgraph DataSide["Storage"]
        DB[("PostgreSQL Database")]
    end

    subgraph DevOps["Developer Workflow"]
        GIT["Git + GitHub"]
        CI["GitHub Actions (Lint, Build, Test)"]
    end

    UI -- "1. HTTP Request (JSON)" --> API
    API --> AUTH
    AUTH -- "2. SQL Query" --> DB
    DB -- "3. Saved Rows" --> API
    API -- "4. HTTP Response (JSON)" --> UI
    GIT --> CI
```

---

## 3. What Happens in 1 Second When a Student Adds a Task?

```mermaid
sequenceDiagram
    actor Student
    participant React as Frontend (React)
    participant Express as Backend (Express API)
    participant DB as Database (PostgreSQL)

    Student->>React: Types "Finish Maths homework" & clicks Add
    React->>React: Quick check (Is title empty?)
    React->>Express: POST /api/tasks (JSON with title, due date, subject)
    Express->>Express: Check login & validate data
    Express->>DB: INSERT INTO tasks (...)
    DB-->>Express: Saved task with new unique ID
    Express-->>React: 201 Created (saved task as JSON)
    React-->>Student: New task instantly appears in the list!
```

Dekha? Student ko sirf "click → task appeared!" lagta hai, par peeche 4 smart teams smoothly teamwork karti hain!

---

## 4. Evolution Strategy (Hum Dheere-Dheere Build Karenge!)

Hum pehle hi din sab kuch ek saath nahi banayenge. Architecture 3 calm stages mein grow karegi:

1. **Stage A — Frontend First (Simple Sample Data):**  
   Pehle HTML/CSS/JS basics → phir React + Tailwind CSS se saari 8 screens sundar aur responsive banayenge, temporary fake/sample data (jaise browser memory) ke saath. *Isse aapko turant visible result dikhega aur motivation high rahega!*
2. **Stage B — Backend + Database:**  
   Phir Express.js API banayenge, PostgreSQL connect karenge, aur fake data ko real saved database data se replace karenge.
3. **Stage C — Security, Testing, CI/CD & Launch:**  
   Authentication (Sign Up / Log In), input validation, automated tests, GitHub Actions, aur free live deployment add karenge!

---

## 5. Planned Folder Structure (Abhi banayi NAHI hai — Sirf Plan!)

> **Important Note:** Niche wala folder layout **Phase 3/4** mein banega, jab aap is plan ko approve kar doge aur hum project folder final kar lenge.

```text
student-productivity-hub/
├── PROJECT_REQUIREMENTS.md   # Phase 1 planning docs
├── FEATURES.md
├── TECH_STACK.md
├── ARCHITECTURE.md
├── DATABASE_DESIGN.md
├── ROADMAP.md
├── DEVELOPMENT_GUIDE.md
│
├── client/                   # Frontend (React + Vite + Tailwind CSS)
│   ├── index.html            # Main HTML entry page
│   ├── package.json          # Frontend tools list
│   └── src/
│       ├── main.jsx          # React starting point
│       ├── App.jsx           # Page routes / main app wrapper
│       ├── components/       # Reusable Lego bricks (Button, Card, Modal, Navbar, Sidebar)
│       ├── pages/            # 8 main screens (Landing, Dashboard, Tasks, Notes, Calendar, Analytics, Profile)
│       ├── services/         # Functions that talk to Backend API
│       ├── data/             # Temporary sample data (Stage A only)
│       └── styles/           # Tailwind & global styles
│
├── server/                   # Backend (Node.js + Express.js)
│   ├── package.json          # Backend tools list
│   ├── .env.example          # Safe template showing needed secret names (NO real passwords!)
│   └── src/
│       ├── index.js          # Starts Express server
│       ├── config/           # Database connection setup
│       ├── routes/           # URL endpoints (/api/tasks, /api/notes, /api/auth...)
│       ├── controllers/      # Business logic for each route
│       ├── middleware/       # Auth checks, validation, error handler
│       └── db/               # SQL schema & migration files
│
└── .github/
    └── workflows/            # GitHub Actions auto-check recipes (Phase 6)
        └── ci.yml
```

**Why separate `client/` and `server/`?**  
Taaki Frontend aur Backend neatly alag rahein — agar kal ko mobile app banana ho, toh wahi `server/` bina badle mobile app ko bhi data de sakta hai!

---

## 6. Planned API Endpoints (Waiter's Menu Card)

| Method | URL Endpoint | Plain-English Meaning |
| :--- | :--- | :--- |
| `POST` | `/api/auth/register` | Naya student account banao (Phase 5) |
| `POST` | `/api/auth/login` | Student login kare (Phase 5) |
| `POST` | `/api/auth/logout` | Student logout kare (Phase 5) |
| `GET` | `/api/dashboard` | Dashboard ka summary data laao |
| `GET` | `/api/tasks` | Student ke saare tasks laao (with filter/search) |
| `POST` | `/api/tasks` | Naya task banao |
| `PATCH` | `/api/tasks/:id` | Kisi ek task ko edit ya complete karo |
| `DELETE` | `/api/tasks/:id` | Kisi ek task ko delete karo |
| `GET / POST / PATCH / DELETE` | `/api/notes` (`/:id`) | Study notes dekhna, banana, edit, delete karna |
| `GET / POST / PATCH / DELETE` | `/api/events` (`/:id`) | Calendar events manage karna |
| `GET / POST / PATCH / DELETE` | `/api/subjects` (`/:id`) | Subjects (Maths, Science, Coding...) manage karna |
| `GET` | `/api/analytics` | Weekly stats, completion rate, streak calculate karke bhejo |
| `GET / PATCH` | `/api/profile` | Profile settings dekhna aur update karna |

---

## 7. Security & Safety Basics (Built-in From Day 1)

1. **Authentication vs Authorization:**
   - *Authentication* = "Tum kaun ho?" (ID card check at school gate)
   - *Authorization* = "Kya tumhe is kamre mein jaane ki permission hai?" (Aarav sirf Aarav ke tasks dekh sakta hai, Priya ke nahi!)
2. **Password Safety:** Real passwords kabhi database mein store nahi karte — unhe one-way scrambled code (**password hash**) bana kar save karte hain.
3. **Parameterized SQL Queries:** User ke typed text ko kabhi seedha SQL command mein paste nahi karte — safe placeholders (`$1`, `$2`) use karte hain taaki **SQL Injection** attacks rok sakein.
4. **Secrets Stay Out of GitHub:** Database password aur secret keys sirf local `.env` file (jo `.gitignore` se chhupi hoti hai) ya host dashboard settings mein rahenge.
5. **Input Validation & Clean Errors:** Backend har request check karega; agar kuch galat ho toh user ko friendly message milega (raw server crash details kabhi leak nahi hongi!).
6. **CORS Protection:** Backend sirf hamare allowed frontend address ki requests accept karega.

---

## 8. Beginner Concept Box (Naye Words Samjhein)

### API & REST API
1. **What is it?** Do programs ke aapas mein baat karne ka rules wala rasta (Application Programming Interface).
2. **Why do we need it?** Frontend ko database se directly baat karna safe nahi hota; beech mein Express API security aur rules sambhalti hai.
3. **How does it work?** Frontend specific URL (jaise `/api/tasks`) par HTTP method bhejta hai (`GET` = laao, `POST` = naya banao, `PATCH` = update karo, `DELETE` = hatao), aur JSON format mein jawab milta hai.
4. **Where is it used in our project?** Saara data flow `client/` ↔ `server/` API ke through hi hoga.
5. **Real-life example:** Restaurant menu & waiter! Customer kitchen mein nahi jaata; menu se order deta hai aur waiter plate laata hai.

### JSON (JavaScript Object Notation)
1. **What is it?** Data ko text format mein bhejne ka super-clean format, jo humans aur computers dono easily padh sakte hain.
2. **Why do we need it?** Frontend aur Backend ko ek common "language" chahiye data bhejne ke liye.
3. **How does it work?** Key-value pairs mein likhte hain: `{ "title": "Read Ch 3", "done": false }`.
4. **Where is it used in our project?** Har API request aur response mein!
5. **Real-life example:** School report card ya label sticker jahan har line par `Name: Aarav`, `Class: 10` likha hota hai.

### HTTP Status Codes
1. **What is it?** Server ke reply ke saath aane wala 3-digit code jo batata hai ki request ka kya hua.
2. **Why do we need it?** Frontend ko turant samajh aata hai ki kaam success hua ya error aaya.
3. **How does it work?** Common codes: `200` (OK!), `201` (Created!), `400` (Bad input / galat form), `401` (Login required), `403` (Not allowed), `404` (Not found), `500` (Server error).
4. **Where is it used in our project?** Har Express API response mein.
5. **Real-life example:** Traffic lights ya thumbs-up/cross signs — number dekhte hi result pata chal jaata hai!

### Environment Variables (`.env`)
1. **What is it?** App ke secret aur environment-specific settings (like database password, server port) jo code files se alag rakhe jaate hain.
2. **Why do we need it?** Taaki passwords kabhi GitHub par leak na hon, aur laptop vs live website ke alag settings easily chal sakein.
3. **How does it work?** Ek hidden `.env` file computer par rehti hai (Git usse ignore karta hai); code `process.env.DATABASE_URL` se value padhta hai.
4. **Where is it used in our project?** `server/.env` mein database connection URL aur secret keys store hongi (Phase 4/5).
5. **Real-life example:** ATM PIN code — diary ke cover (GitHub) par kabhi nahi likhte, dimaag/safe locker mein rakhte ho!
