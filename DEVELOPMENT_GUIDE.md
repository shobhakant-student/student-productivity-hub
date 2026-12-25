# Development Guide — Student Productivity Hub

> **Simple Summary (Hinglish):** Ye hamara **Team Rulebook** hai — hum dono (Aap + Mentor) is project ko kaise calmly, cleanly, aur safely banayenge, aur galtiyon se bina dare kaise seekhenge!

---

## 1. Project Folder Location (Confirmed ✅)

Aapka **Student Productivity Hub** ab apne bilkul alag, clean folder mein shift ho chuka hai — taaki kisi doosre project (jaise `Ai video studio`) ke saath kabhi mix na ho:

```text
C:\Users\LENOVO\OneDrive\Desktop\PROJECT\Student-Productivity-Hub-PROJECT
```

> **Tip before Phase 3 (Setup & Git):**  
> Coding aur `git init` shuru karne se pehle apne editor/workspace mein yahi `Student-Productivity-Hub-PROJECT` folder open kar lena best practice hai!

---

## 2. Our Golden 8-Step Feature Loop (Phase 4+)

Har ek feature ke liye hum exact yehi 8 steps follow karenge:

1. **Explain WHAT:** Hum kya bana rahe hain aur student ko isse kya fayda hoga?
2. **Explain HOW:** Simple diagram/real-life example se samajhna ki peeche kya hoga.
3. **List Files:** Exact kaunsi files banengi ya change hongi (bina blind edits ke!).
4. **Implement:** Chhota, clean, reusable code likhna.
5. **Explain Important Code:** Line-by-line key logic simple Hinglish + English mein samjhana.
6. **Check & Test:** Feature ko actually chala kar / automated test se check karna.
7. **Fix & Explain Errors:** Agar koi error aaye, toh uska matlab aur solution samjhna.
8. **Confirm Before Moving On:** Jab aap dekho aur bolo "Yes, works & understood!", tabhi next feature!

---

## 3. Clean Coding & Naming Habits

| Thing | Rule | Good Example | Bad Example |
| :--- | :--- | :--- | :--- |
| React Component files | PascalCase (bade letter se start) | `TaskCard.jsx`, `Sidebar.jsx` | `tc.jsx`, `thing1.jsx` |
| Normal JS variables & functions | camelCase | `completedTasks`, `addNewTask()` | `x`, `doStuff()` |
| Database tables & columns | snake_case | `calendar_events`, `due_date` | `CalEvents`, `dDate` |
| Constants | UPPER_SNAKE_CASE | `MAX_TITLE_LENGTH` | `max` |
| Folder names | lowercase-with-hyphens | `student-productivity-hub` | `My Final Project New 2` |

**3 Simple Code Rules:**
- **One job per function:** Ek function chhota rakho aur ek hi kaam karwao.
- **No copy-paste duplication (DRY — Don't Repeat Yourself):** Agar same button/card 3 jagah chahiye, ek reusable component banao!
- **Comments explain *why*, not obvious *what*:** Useful short notes likho jo 6 mahine baad bhi samajh aayein.

---

## 4. Git & Commit Message Guide

Socho Git ek **notebook of save points** hai. Har meaningful commit message chhota aur clear hona chahiye:

| Prefix | Use When | Example |
| :--- | :--- | :--- |
| `docs:` | Planning / README / guides update | `docs: add Phase 1 planning documents` |
| `feat:` | Naya feature add kiya | `feat: add task completion toggle` |
| `fix:` | Koi bug ya error theek kiya | `fix: prevent empty task submission` |
| `style:` | Sirf design/spacing/CSS change | `style: improve mobile sidebar padding` |
| `refactor:` | Code clean kiya bina behavior badle | `refactor: reuse TaskCard on dashboard` |
| `test:` | Automated test add ya update kiya | `test: verify task filter logic` |
| `ci:` | GitHub Actions workflow update | `ci: add lint and build workflow` |

---

## 5. Secrets & Safety Rules (NEVER Break These!)

- ❌ **NEVER** write real passwords, database URLs, or API keys directly inside code files.
- ❌ **NEVER** push `.env` files or database backup `.sql` files to GitHub.
- ✅ **ALWAYS** list `.env`, `node_modules/`, and backup files inside `.gitignore`.
- ✅ **ALWAYS** share only a fake-value template file called `.env.example` (e.g., `DATABASE_URL=your_postgres_url_here`).
- ✅ **ALWAYS** inspect existing code before editing and ask permission before deleting any working feature!

---

## 6. How to Handle Errors Without Panic

> **Golden Mindset:** *Error message aapki daant (scolding) nahi hai — error message aapka GPS navigator hai!*

Jab bhi koi error dikhe:
1. **Read calmly** — error ka last/main line padho.
2. **Find the clue** — usually file name + line number wahi likha hota hai (e.g., `TaskCard.jsx:14`).
3. **Ask "What did the computer expect vs get?"** (e.g., typo in variable name, missing comma, server stopped).
4. **Fix one small thing and re-test.**
5. **Write down the lesson** so next time woh 2 seconds mein fix ho!

---

## 7. Definition of Done (Kab ek feature "Complete" maana jaayega?)

- [ ] Works cleanly on both desktop and mobile screen widths
- [ ] Handles empty states nicely (e.g., "No tasks yet — add your first one!")
- [ ] Handles invalid input gently (no blank title crash!)
- [ ] No console errors or warnings left behind
- [ ] Relevant checks/tests pass
- [ ] Code explained and understood by the learner
- [ ] Saved with a clean Git commit

---

## 8. Safe Change Checklist (Phase 8 — Continuous Development)

Naya feature add karne se pehle hamesha check karo:
1. Existing codebase ko inspect karo.
2. Samjho ki current flow kaise kaam kar raha hai.
3. Exact affected files aur tables list karo.
4. Check karo ki kahin koi purana feature toot toh nahi jayega (**breaking change**).
5. Chhota implementation plan likho.
6. Implement + test karo.
7. Related docs (`FEATURES.md`, `DATABASE_DESIGN.md`, `ROADMAP.md`) update karo!

---

## 9. Phase 1 Quick Glossary (Cheat Sheet)

| Term | 1-Line Kid-Friendly Meaning |
| :--- | :--- |
| **Frontend** | Website ka wo hissa jo user ki screen par dikhta hai (React + Tailwind) |
| **Backend** | Peeche chalne wala server brain jo rules, security aur data handle karta hai (Node.js + Express) |
| **Database** | Digital steel almirah jo data hamesha ke liye save rakhti hai (PostgreSQL) |
| **API** | Waiter jo Frontend aur Backend ke beech messages (JSON) le jaata hai |
| **CRUD** | Create, Read, Update, Delete — har app ke 4 main actions |
| **MVP** | Sabse chhota kaam karne wala first version |
| **Component** | Reusable Lego brick of UI (Button, Card, Modal) |
| **Responsive** | Phone, tablet, aur laptop — sab screens par fit hone wala design |
| **Git / GitHub** | Local code time machine / online cloud locker |
| **CI/CD** | Automatic robot checks jo har push par code verify karte hain |
| **`.env`** | Hidden file jisme passwords/secret settings safe rehti hain |
| **`.gitignore`** | List jo Git ko batati hai ki kaunsi files cloud par upload *nahi* karni hain |
| **Scope Creep** | Chhote project mein bina plan ke dher saare extra features jodne lagna |
| **Breaking Change** | Naya change jisse pehle se chal raha koi feature toot jaaye |
