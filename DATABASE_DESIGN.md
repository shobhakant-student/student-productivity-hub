# Database Design — Student Productivity Hub

> **Simple Summary (Hinglish):** Ye document batata hai ki hum **PostgreSQL** (hamari digital steel almirah) ke andar kaun-kaun se drawers (**tables**) banayenge aur unhe aapas mein kaise jodenge — taaki ek bhi task, note, ya exam date kabhi mix ya gum na ho!

---

## 1. Why PostgreSQL?

Humara student data **cleanly connected** hai:
- Ek Student (`users`) ke paas kai Subjects (`subjects`) ho sakte hain.
- Har Subject se kai Tasks (`tasks`), Notes (`notes`), aur Calendar Events (`calendar_events`) jude ho sakte hain.
- Har Task complete hone par Analytics ke liye ek record (`study_logs`) ban sakta hai.

Relational database (**PostgreSQL**) aisi connected tables ke liye best, safe, fast, aur 100% free & open-source hai!

---

## 2. Visual Map (ER Diagram — Kaun kisse juda hai?)

**ER Diagram** (Entity-Relationship Diagram) ek simple map hota hai jo tables aur unke connections dikhata hai (`||--o{` ka matlab hai: **"Ek → kai ho sakte hain"**, jaise *1 student ke paas kai tasks ho sakte hain*).

```mermaid
erDiagram
    USERS ||--o{ SUBJECTS : "creates"
    USERS ||--o{ TASKS : "owns"
    USERS ||--o{ NOTES : "writes"
    USERS ||--o{ CALENDAR_EVENTS : "schedules"
    USERS ||--o{ STUDY_LOGS : "tracks"
    SUBJECTS ||--o{ TASKS : "categorizes"
    SUBJECTS ||--o{ NOTES : "categorizes"
    SUBJECTS ||--o{ CALENDAR_EVENTS : "categorizes"
    TASKS ||--o{ STUDY_LOGS : "records completion"

    USERS {
        uuid id PK
        text full_name
        text email UK
        text password_hash
        text course_or_class
        int daily_task_goal
        text theme_preference
        timestamptz created_at
    }

    SUBJECTS {
        uuid id PK
        uuid user_id FK
        text name
        text color_hex
        timestamptz created_at
    }

    TASKS {
        uuid id PK
        uuid user_id FK
        uuid subject_id FK "nullable"
        text title
        text description
        text priority "low | medium | high"
        text status "pending | completed"
        date due_date "nullable"
        timestamptz completed_at "nullable"
        timestamptz created_at
        timestamptz updated_at
    }

    NOTES {
        uuid id PK
        uuid user_id FK
        uuid subject_id FK "nullable"
        text chapter "nullable"
        text title
        text content
        boolean is_pinned
        timestamptz created_at
        timestamptz updated_at
    }

    CALENDAR_EVENTS {
        uuid id PK
        uuid user_id FK
        uuid subject_id FK "nullable"
        text title
        text description
        text event_type "exam | assignment | study | class | other"
        timestamptz start_time
        timestamptz end_time "nullable"
        boolean all_day
        timestamptz created_at
    }

    STUDY_LOGS {
        uuid id PK
        uuid user_id FK
        uuid task_id FK "nullable"
        date log_date
        int completed_count
        int focus_minutes
        timestamptz created_at
    }
```

---

## 3. Simple Explanation of Every Table

### Table 1: `users` (Student Accounts & Profile)
| Column | Type | Simple Meaning | Example |
| :--- | :--- | :--- | :--- |
| `id` | UUID (PK) | Har student ka unique ID number | `u-101...` |
| `full_name` | Text | Student ka naam | `"Aarav Sharma"` |
| `email` | Text (Unique) | Login email (ek email = ek account) | `"aarav@example.com"` |
| `password_hash` | Text | Scrambled safe password (real password kabhi nahi!) | `"$2b$10$xyz..."` |
| `course_or_class` | Text | Class ya degree | `"Class 10"` / `"B.Tech Year 1"` |
| `daily_task_goal` | Integer | Roz kitne tasks complete karne ka aim (default: `3`) | `4` |
| `theme_preference` | Text | Light ya dark preference (default: `"light"`) | `"light"` |
| `created_at` | Timestamp | Account kab bana | `2026-12-25 10:00` |

### Table 2: `subjects` (Maths, Physics, Coding...)
| Column | Type | Simple Meaning | Example |
| :--- | :--- | :--- | :--- |
| `id` | UUID (PK) | Unique subject ID | `s-201...` |
| `user_id` | UUID (FK) | Ye subject kis student ka hai | `u-101...` |
| `name` | Text | Subject ka naam (per user unique) | `"Mathematics"` |
| `color_hex` | Text | Badge/calendar dot ka soft color | `"#4F46E5"` |
| `created_at` | Timestamp | Kab add hua | `2026-12-25 10:05` |

### Table 3: `tasks` (Task Manager)
| Column | Type | Simple Meaning | Example |
| :--- | :--- | :--- | :--- |
| `id` | UUID (PK) | Unique task ID | `t-301...` |
| `user_id` | UUID (FK) | Kis student ka task hai | `u-101...` |
| `subject_id` | UUID (FK, optional) | Kis subject se juda hai (blank bhi chal sakta hai!) | `s-201...` |
| `title` | Text | Short task title (required!) | `"Solve Algebra Ex 4.2"` |
| `description` | Text | Extra details (optional) | `"Questions 1 to 10"` |
| `priority` | Text | Importance: `low`, `medium`, or `high` | `"high"` |
| `status` | Text | `pending` or `completed` | `"pending"` |
| `due_date` | Date (optional) | Last date kab hai | `2026-12-28` |
| `completed_at` | Timestamp (optional) | Exact kab complete hua (Analytics ke liye!) | `null` |
| `created_at` / `updated_at` | Timestamp | Kab bana aur last kab edit hua | `2026-12-25 10:10` |

### Table 4: `notes` (Notes Manager)
| Column | Type | Simple Meaning | Example |
| :--- | :--- | :--- | :--- |
| `id` | UUID (PK) | Unique note ID | `n-401...` |
| `user_id` | UUID (FK) | Kis student ka note hai | `u-101...` |
| `subject_id` | UUID (FK, optional) | Subject folder tile (prompted/required in UI!) | `s-201...` |
| `chapter` | Text (optional) | Chapter or topic inside the subject folder | `"Ch 4: Quadratics"` |
| `title` | Text | Note ki heading | `"Quadratic Formula Sheet"` |
| `content` | Text | Note ka poora text | `"x = (-b ± √(b² - 4ac)) / 2a"` |
| `is_pinned` | Boolean (`true`/`false`) | Upar chipka kar rakhna hai ya nahi | `true` |
| `created_at` / `updated_at` | Timestamp | Created / last edited time | `2026-12-25 10:15` |

### Table 5: `calendar_events` (Exams, Classes & Study Blocks)
| Column | Type | Simple Meaning | Example |
| :--- | :--- | :--- | :--- |
| `id` | UUID (PK) | Unique event ID | `e-501...` |
| `user_id` | UUID (FK) | Kis student ka event hai | `u-101...` |
| `subject_id` | UUID (FK, optional) | Subject link | `s-201...` |
| `title` | Text | Event ka naam | `"Maths Unit Test"` |
| `description` | Text | Syllabus ya notes | `"Chapters 3 and 4"` |
| `event_type` | Text | `exam`, `assignment`, `study`, `class`, `other` | `"exam"` |
| `start_time` | Timestamp | Event kab start hoga | `2026-12-30 09:00` |
| `end_time` | Timestamp (optional) | Event kab khatam hoga | `2026-12-30 10:30` |
| `all_day` | Boolean | Kya poore din ka event hai? | `false` |
| `created_at` | Timestamp | Kab create hua | `2026-12-25 10:20` |

### Table 6: `study_logs` (Analytics & Streak Tracking)
| Column | Type | Simple Meaning | Example |
| :--- | :--- | :--- | :--- |
| `id` | UUID (PK) | Unique log ID | `l-601...` |
| `user_id` | UUID (FK) | Kis student ka log hai | `u-101...` |
| `task_id` | UUID (FK, optional) | Kis task se juda hai | `t-301...` |
| `log_date` | Date | Kis din study/task hua | `2026-12-25` |
| `completed_count` | Integer | Kitne tasks count hue | `1` |
| `focus_minutes` | Integer | Study minutes (future Pomodoro timer ke liye ready!) | `0` |
| `created_at` | Timestamp | Kab record hua | `2026-12-25 18:00` |

> **Why keep `subjects` in a separate table instead of typing `"Maths"` on every task?**  
> Socho agar student ne 50 tasks mein `"Maths"` likha, phir kal `"Mathematics"` rename karna chahe — alag table ki wajah se sirf **1 row** update karni padegi aur saare 50 tasks instantly update ho jayenge! (Is smart rule ko **Normalization** kehte hain.)

---

## 4. Real Example (Rows Ko Aankhon Se Dekho!)

**`users` table:**
| id | full_name | course_or_class | daily_task_goal |
| :--- | :--- | :--- | :--- |
| `u1` | Aarav | Class 10 | 4 |

**`subjects` table:**
| id | user_id | name | color_hex |
| :--- | :--- | :--- | :--- |
| `s1` | `u1` | Maths | `#4F46E5` |
| `s2` | `u1` | Science | `#0D9488` |

**`tasks` table:**
| id | user_id | subject_id | title | priority | status | due_date |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `t1` | `u1` | `s1` | Algebra Ex 4.2 | high | pending | 2026-12-28 |
| `t2` | `u1` | `s2` | Draw plant cell diagram | medium | completed | 2026-12-25 |

Dekho! `t1` aur `t2` dono `u1` (Aarav) ke hain. `subject_id = s1` bolta hai ki `t1` Maths ka hai! Agar kal Priya (`u2`) join karegi, toh hamara Backend har query mein `WHERE user_id = current_user` check karega — taaki Priya aur Aarav ka data kabhi mix na ho!

---

## 5. Planned Performance & Safety Rules

1. **Indexes (Fast Search):** Common lookup columns (`user_id`, `tasks.due_date`, `tasks.status`, `notes.subject_id`) par indexes lagayenge — taaki hazaaron tasks ke baad bhi search lightning fast rahe!
2. **Safe Delete Rules:**
   - Agar koi Subject delete ho → uske tasks/notes delete **nahi** honge, sirf unka `subject_id` khali (`NULL`) ho jayega! *(No accidental data loss!)*
   - Agar koi Student apna account delete karne ki double-confirmation de → uske saare records cleanly remove ho jayenge (`ON DELETE CASCADE`).
3. **Free Backup Plan (Phase 5):** PostgreSQL ka free built-in tool **`pg_dump`** poori database ko ek single backup `.sql` file mein export kar deta hai (local ya cloud dono ke liye!). Backup files kabhi GitHub par upload nahi karenge (kyunki unme personal data hota hai!).

---

## 6. Beginner Concept Box (Naye Words Samjhein)

### Primary Key (PK) & Foreign Key (FK)
1. **What is it?** **Primary Key** kisi row ka apna unique ID number hota hai. **Foreign Key** doosri table ki Primary Key ki copy hoti hai jo dono rows ko jodti hai.
2. **Why do we need it?** Same naam ke 2 students ya 2 tasks ho sakte hain — unique ID se kabhi confusion nahi hota!
3. **How does it work?** `tasks.user_id` (FK) hamesha `users.id` (PK) ki taraf ishara karta hai.
4. **Where is it used in our project?** Har table ki apni `id` (PK) hai, aur baaki tables `user_id` aur `subject_id` (FK) se judti hain.
5. **Real-life example:** Tumhara **School Roll Number / Aadhaar ID** = Primary Key. Library card par likha tumhara Roll Number = Foreign Key!

### Database Index
1. **What is it?** Database ke liye ek smart shortcut list jo rows ko jaldi dhoondhne mein madad karti hai.
2. **Why do we need it?** Jab 10 tasks hon toh farq nahi padta, par 10,000 tasks mein bina index har row check karni padti hai (slow!).
3. **How does it work?** PostgreSQL ek sorted lookup table rakhta hai so search seedha sahi jagah jump karta hai.
4. **Where is it used in our project?** `user_id` aur `due_date` jaise columns par.
5. **Real-life example:** Kisi moti textbook ke aakhir mein bana **Index page** — poori book palatne ki bajay seedha page 142 khol lo!

### Database Backup (`pg_dump`)
1. **What is it?** Database ke poore data ki ek safe copy file banana.
2. **Why do we need it?** Galti se koi table delete ho jaaye ya computer crash ho, toh data wapas aa sake!
3. **How does it work?** Ek command poora structure aur rows ek `.sql` file mein save kar deti hai.
4. **Where is it used in our project?** Phase 5 (Engineering Practices) mein hum safe backup + restore test karke dekhenge.
5. **Real-life example:** Exam se pehle important notes ki photocopy kar ke alag folder mein rakhna!
