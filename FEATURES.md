# Features Specification — Student Productivity Hub

> **Simple Summary (Hinglish):** Ye humari **complete feature checklist** hai. Har feature ko priority di gayi hai taaki humein clear pata ho ki *pehle kya banana hai* aur *baad mein kya add karna hai*.

---

## 1. Priority System (Kaunsi cheez pehle banegi?)

Hum ek simple method use kar rahe hain jise **MoSCoW** kehte hain:
- **P1 — Must-Have:** Iske bina app adhoora hai (Version 1 ke liye zaroori).
- **P2 — Should-Have:** Bahut useful hai; core features ke baad add karenge.
- **P3 — Could-Have:** Nice bonus feature; time milne par add karenge.
- **P4 — Future / Won't-Have (Yet):** Phase 8 (Continuous Development) ke liye parked.

> **Real-life example (School bag):**  
> Notebooks aur pen = **Must-Have**. Geometry box = **Should-Have**. Extra colored stickers = **Could-Have**. PlayStation = **Won't-Have right now**.

---

## 2. Student Journey (User Flow Diagram)

```mermaid
flowchart TD
    A["Visitor opens Website"] --> B["Landing Page"]
    B --> C{"Already has account?"}
    C -- "No (New Student)" --> D["Sign Up (Phase 5)"]
    C -- "Yes" --> E["Log In (Phase 5)"]
    D --> F["Dashboard"]
    E --> F["Dashboard"]
    F --> G["Task Manager"]
    F --> H["Notes Manager"]
    F --> I["Calendar"]
    F --> J["Analytics"]
    F --> K["User Profile"]
    K --> L["Log Out"]
    L --> B
```

*(Note: Phase 4 ke shuru mein bina Login ke bhi hum screens ko safe sample data ke saath build aur test karenge, phir Phase 5 mein real Login/Sign Up jodeinge!)*

---

## 3. Core Modules & Features

### 3.1 Landing Page
| Feature | Priority | Simple Description |
| :--- | :--- | :--- |
| Hero Section | P1 | Clean headline, short promise, and "Get Started" button |
| Feature Showcase | P1 | Simple cards showing Tasks, Notes, Calendar, and Analytics |
| How It Works (3 steps) | P2 | Step 1: Add Tasks → Step 2: Take Notes → Step 3: Track Progress |
| App Preview Mockup | P2 | Clean visual preview card of the Dashboard |
| Footer | P1 | Project name, helpful links, and beginner-friendly credits |

### 3.2 Navigation
| Feature | Priority | Simple Description |
| :--- | :--- | :--- |
| Desktop Sidebar Menu | P1 | Left-side menu with icons + labels for all app pages |
| Mobile Navigation | P1 | Clean collapsible menu (hamburger) or bottom tab bar on phones |
| Active Page Highlight | P1 | Clearly shows which page you are currently viewing |
| Quick Search / Top Bar | P2 | Page title + quick "+ Add Task" button + user initials |
| Light / Dark Theme Toggle | P3 | Switch calmly between day and night mode |

### 3.3 Dashboard (Control Center)
| Feature | Priority | Simple Description |
| :--- | :--- | :--- |
| Friendly Greeting | P1 | "Good morning, Aarav!" + today's date |
| Summary Stat Cards | P1 | 4 cards: Tasks Due Today, Completed This Week, Total Notes, Study Streak |
| Today's Priority Tasks | P1 | Top pending tasks with one-click checkbox to complete |
| Upcoming Deadlines | P1 | Next 3–5 exams or assignments from Calendar |
| Quick Add Buttons | P2 | Fast buttons to jump straight to adding a task or note |
| Weekly Mini-Progress | P2 | Simple progress bar showing how much of today's plan is done |

### 3.4 Task Manager
| Feature | Priority | Simple Description |
| :--- | :--- | :--- |
| Create Task | P1 | Add title, description, subject, priority (Low/Medium/High), and due date |
| View Task List | P1 | Clean list/cards showing status, priority badge, subject tag, and due date |
| Edit Task | P1 | Update any task detail anytime |
| Complete / Undo Task | P1 | Tick checkbox to mark done (and untick if needed) |
| Delete Task | P1 | Remove task with a confirmation step so nothing gets deleted by mistake |
| Filter by Status / Priority / Subject | P1 | Quickly see only "Pending", "Completed", or "High Priority" tasks |
| Search Tasks | P2 | Type a word like "Maths" to instantly narrow down tasks |
| Sort Tasks | P2 | Sort by due date, priority, or newest first |

### 3.5 Notes Manager
| Feature | Priority | Simple Description |
| :--- | :--- | :--- |
| Subject Folder Tiles | P1 | Separate clickable tiles for each subject — open a subject to see only its notes |
| Add Custom Subject Folder | P1 | Create new subject tiles (e.g., DSA, Physics) with a chosen color |
| Chapter / Topic Tag | P2 | Optional chapter/topic label inside each subject for easy separation |
| Create Note | P1 | Pick Subject folder (required) + optional Chapter/Topic + Title + Content |
| View & Edit Note | P1 | Open any note comfortably to read or update it |
| Delete Note | P1 | Remove old notes with confirmation |
| Search Notes | P1 | Search by title or words inside the note |
| Filter by Subject | P1 | Show only Physics, English, Coding, etc. |
| Pin Important Note | P2 | Keep formula sheets or syllabus notes always at the top |
| Markdown / Rich Formatting | P3 | Support headings, bold text, bullet points, and checklists |

### 3.6 Calendar
| Feature | Priority | Simple Description |
| :--- | :--- | :--- |
| Monthly Grid View | P1 | Classic calendar showing today highlighted and colored dots for events |
| View Tasks & Events on a Date | P1 | Click any day to see exams, deadlines, or study sessions on that date |
| Add / Edit / Delete Event | P1 | Create events (Exam, Assignment, Study Session, Class, Reminder) |
| Color Coding by Type | P2 | Different soft badge colors for Exam vs Assignment vs Study Session |
| Weekly View Toggle | P3 | Switch between full month and focused 7-day week view |
| Auto-Show Task Due Dates | P2 | Tasks with due dates automatically show up on the calendar too! |

### 3.7 Analytics (Progress Insights)
| Feature | Priority | Simple Description |
| :--- | :--- | :--- |
| Total & Weekly Completion Cards | P1 | Show how many tasks were completed today, this week, and overall |
| Completion Rate Percentage | P1 | Clear percentage (e.g., 7 of 10 tasks done = 70%) |
| Weekly Bar Chart | P1 | Visual bars showing tasks completed Mon–Sun |
| Subject-Wise Breakdown | P2 | See which subjects get the most attention (and which are ignored!) |
| Study Streak Counter | P2 | Track how many days in a row the student completed at least 1 task |
| Friendly Insight Messages | P3 | Simple non-judgmental tips like "Great streak! Keep it steady." |

### 3.8 User Profile & Settings
| Feature | Priority | Simple Description |
| :--- | :--- | :--- |
| View / Edit Profile | P1 | Full name, initials/avatar color, course/class, and academic year |
| Daily Study Goal | P2 | Example: "Complete 4 tasks per day" |
| Authentication (Phase 5) | P1 | Secure Sign Up, Log In, Log Out |
| Change Password (Phase 5) | P2 | Safely update password after verifying current password |
| Export My Data (JSON/CSV) | P3 | Download personal tasks & notes as a backup copy |
| Delete Account (Phase 5) | P3 | Safe confirmation flow so a student controls their own data |

---

## 4. Future Backlog (Phase 8 — Continuous Development)

We are **not** building these yet — they are saved safely for later!
- ⏱️ Pomodoro Focus Timer (25 min study / 5 min break) linked to `study_logs`
- 🔁 Recurring tasks (e.g., "Revise vocabulary every day")
- 📎 File attachments (PDFs, images of class notes)
- 🔔 Browser reminders & deadline notifications
- 📤 Printable / PDF study summaries
- 👥 Optional study groups & shared checklists
- 🌍 Multi-language UI (English / Hinglish toggle)

---

## 5. Beginner Concept Box (Naye Words Samjhein)

### CRUD (Create, Read, Update, Delete)
1. **What is it?** Duniya ke lagbhag har app ke 4 basic actions ka short name:
   - **C**reate = Naya data banana (Add a task)
   - **R**ead = Data dekhna (View task list)
   - **U**pdate = Data badalna (Edit or mark complete)
   - **D**elete = Data hatana (Remove a task)
2. **Why do we need it?** Agar aap is 4-word pattern ko samajh gaye, toh samjho aap 70% web apps ka core logic samajh gaye!
3. **How does it work?** User button dabata hai → React backend ko message bhejta hai → PostgreSQL database mein woh 1 kaam hota hai.
4. **Where is it used in our project?** Task Manager, Notes Manager, Calendar Events, aur Subjects — sab CRUD follow karte hain.
5. **Real-life example:** Tumhari school diary! Naya homework likhna (Create), padhna (Read), correction karna (Update), aur galat line kaatna (Delete).

### UI Component
1. **What is it?** Screen ka ek chhota reusable tukda (jaise ek Button, ek Card, ya ek Search Box).
2. **Why do we need it?** Taaki same code baar-baar copy-paste na karna pade, aur poori website consistent dikhe.
3. **How does it work?** Ek baar `Button` ya `TaskCard` banao, aur jahan zaroorat ho usme alag text/data pass karke reuse karo.
4. **Where is it used in our project?** Dashboard aur Task Manager dono same `TaskCard` component reuse kar sakte hain!
5. **Real-life example:** Lego bricks! Ek hi tarah ke block se ghar ki deewar, bridge, aur tower sab ban jaata hai.

### User Flow
1. **What is it?** Ek step-by-step map jo dikhata hai ki user ek page se doosre page par kaise jaata hai.
2. **Why do we need it?** Taaki koi button dead-end na ho aur user kabhi confuse na ho.
3. **How does it work?** Boxes aur arrows (jaise upar Mermaid diagram) se har screen ka connection draw karte hain.
4. **Where is it used in our project?** Visitor Landing Page se Dashboard tak bina bhatke pahunch sake.
5. **Real-life example:** Mall ya Metro station ka map board jo dikhata hai: *"You are here → Ticket Counter → Platform → Train."*
