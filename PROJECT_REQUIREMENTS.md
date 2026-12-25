# Project Requirements Document — Student Productivity Hub

> **Simple Summary (Hinglish):** Ye document humare project ka **blueprint / pakka plan** hai. Jaise ghar banane se pehle engineer aur family milkar likhte hain ki kitne kamre honge, kahan kitchen hoga, aur budget kitna hai — waise hi coding shuru karne se pehle hum yahan likh rahe hain ki humara **Student Productivity Hub** kya karega aur kya *nahi* karega.

---

## 1. Project Idea & Vision

**Project Name:** Student Productivity Hub  
**Goal:** Build one clean, fast, free, and distraction-free website where students can organize their entire study life in one place — instead of jumping between 5 different apps and messy notebooks.

**Real-Life Problem (Aaj ki problem):**
Aaj ek student ka kaam scattered (bikhra hua) hota hai:
- Homework WhatsApp group mein kho jaata hai.
- Class notes copy, PDF, aur phone screenshots mein pade hote hain.
- Exam dates yaad rakhne ke liye alag calendar dekhna padta hai.
- Student ko pata hi nahi chalta ki is hafte usne kitna kaam actually complete kiya.

**Our Solution:**
One calm "digital study desk" (ek digital study table) jahan student ke paas sab kuch ek jagah ho:
- Aaj kya karna hai? (**Dashboard**)
- Kaunse tasks pending ya done hain? (**Task Manager**)
- Padhai ke notes kahan hain? (**Notes Manager**)
- Agla exam ya deadline kab hai? (**Calendar**)
- Meri progress kaisi chal rahi hai? (**Analytics**)
- Mere study goals aur settings kya hain? (**User Profile**)

---

## 2. Target Users (Ye app kis ke liye hai?)

| User Type | Example | Main Need |
| :--- | :--- | :--- |
| School Student | Class 9–12 student | Homework, exam dates, aur revision notes track karna |
| College Student | B.Tech / B.Sc / B.Com / BA student | Assignments, projects, subjects, aur deadlines manage karna |
| Self-Learner | Koi bhi jo coding/exam/skill seekh raha ho | Daily study goals, notes, aur consistency (streak) maintain karna |

---

## 3. Core Goals vs. Non-Goals (Scope Control)

### ✅ Goals (Version 1 mein hum ye banayenge)
1. **Simple & Clean Interface:** Aisa design jo dekhte hi samajh aa jaye, bina clutter ke.
2. **All-in-One Core Workspace:** Landing Page, Navigation, Dashboard, Tasks, Notes, Calendar, Analytics, aur Profile.
3. **Works on Phone & Laptop:** Mobile screen ho ya computer screen, har jagah sahi dikhe.
4. **Private & Secure Accounts:** Har student ka data uske account tak hi limited rahe.
5. **Real Full-Stack Learning:** Pehle simple frontend, phir backend API, phir real database, phir testing, CI/CD, aur free live deployment.
6. **Zero Extra Cost:** Budget = **₹0 / \$0** (sirf free aur open-source tools).

### 🚫 Non-Goals (Abhi Version 1 mein ye *NAHI* banayenge)
- Live chat / social media feed between students
- Paid subscriptions or payment gateways
- Native Android/iOS Play Store app (pehle responsive website banayenge!)
- Heavy AI chatbot inside the app
- Complex teacher/admin grading portals

> **Why say NO to extra features now?**  
> Agar pehle hi din 50 cheezein banane lagoge, toh project adhoora reh jaata hai. Isko software world mein **Scope Creep** kehte hain — matlab *"chhota project banate-banate galti se bahut bada project ban jaana."*

---

## 4. Functional Requirements (App kya-kya karega?)

**Functional Requirement** matlab: *"App ke kaam karne ki list — jaise button dabane par kya hona chahiye."*

| ID | Area | What the student can do |
| :--- | :--- | :--- |
| FR-01 | Landing Page | New visitor can understand what the hub does, see core features, and click "Get Started" or "Login". |
| FR-02 | Navigation | User can easily jump between Dashboard, Tasks, Notes, Calendar, Analytics, and Profile on desktop and mobile. |
| FR-03 | User Accounts (Phase 5) | Student can register, log in, log out, and only view/edit their own private data. |
| FR-04 | Dashboard | Student sees today's greeting, due tasks, quick summary numbers, upcoming deadlines, and quick-add shortcuts. |
| FR-05 | Task Manager | Student can create, read, edit, mark complete/incomplete, filter, search, and delete tasks with subject, priority, and due date. |
| FR-06 | Notes Manager | Student can create, view, edit, search, pin, organize by subject, and delete study notes. |
| FR-07 | Calendar | Student can view monthly/weekly deadlines, exams, and study events, and click dates to see or add events. |
| FR-08 | Analytics | Student sees simple visual charts of completed tasks, completion rate, subject breakdown, and study streak. |
| FR-09 | User Profile | Student can update name, course/year, daily goal, password (later), and export/backup personal data (later). |

---

## 5. Non-Functional Requirements (App *kitna achha* hona chahiye?)

**Non-Functional Requirement** matlab: *"App ki quality — jaise speed, safety, aur smoothness."*

| Quality | Simple Meaning | Our Target |
| :--- | :--- | :--- |
| **Performance (Speed)** | Pages jaldi khulein | Normal page interactions feel instant; simple API requests respond quickly |
| **Responsiveness** | Har screen par fit ho | Phone, tablet, aur laptop — kahin bhi text ya buttons tootne nahi chahiye |
| **Usability (Ease of use)** | Naye user ko easily samajh aaye | Clean layout, readable fonts, clear buttons and friendly error messages |
| **Security (Suraksha)** | Student ka data safe rahe | Encrypted/hashed passwords, protected routes, input validation, no secrets in code |
| **Reliability & Backups** | Data kho na jaaye | Data stored safely in PostgreSQL + documented database backup steps |
| **Maintainability** | Baad mein change karna aasaan ho | Reusable components, clean folder structure, clear comments & docs |
| **Accessibility** | Sabhi users comfortably use kar sakein | Strong color contrast, readable font sizes, keyboard-friendly buttons/forms |
| **Cost** | Pocket par zero load | 100% free & open-source tools + free-tier hosting |

---

## 6. Success Criteria (Hum kab kahenge ki Version 1 complete ho gaya?)

1. A brand-new student can visit the Landing Page on a phone or laptop and understand the app in 10 seconds.
2. A student can sign up, log in, add/edit/complete/delete tasks, write/search notes, add calendar events, view real analytics, and update their profile.
3. Refreshing the browser does **not** lose data (because data lives in PostgreSQL, not just temporary memory).
4. Automated checks (lint, build, and tests) pass cleanly in GitHub Actions.
5. The live app works online via free deployment links with zero leaked passwords or API keys.
6. **Most important:** *You* understand how every major piece works!

---

## 7. Beginner Concept Box (Naye Words Samjhein)

### MVP (Minimum Viable Product)
1. **What is it?** App ka sabse chhota working version jisme sirf zaroori features hote hain.
2. **Why do we need it?** Taaki hum jaldi real app dekh aur test sakein, bina mahino wait kiye.
3. **How does it work?** Pehle core features banate hain, use test karte hain, phir extra features add karte hain.
4. **Where is it used in our project?** Humara Phase 4 version — jisme basic Dashboard, Tasks, Notes, Calendar, Analytics, aur Profile kaam karenge.
5. **Real-life example:** Bicycle banana ho toh pehle 2 wheels, frame, pedals, aur brakes lagao (MVP). Fancy bell, sticker, aur LED lights baad mein laga sakte ho!

### Responsive Design
1. **What is it?** Aisa design jo screen ke size ke hisaab se apne aap adjust ho jaata hai.
2. **Why do we need it?** Students phone par bhi website kholte hain aur laptop par bhi.
3. **How does it work?** CSS rules (jaise Tailwind classes) screen width check karke layout ko chhota-bada ya stack kar deti hain.
4. **Where is it used in our project?** Laptop par side navigation menu hoga; phone par compact menu/bottom bar hoga.
5. **Real-life example:** Paani (water) jaise glass mein daalo toh glass ka shape le leta hai aur bowl mein daalo toh bowl ka!

### Scope Creep
1. **What is it?** Project bante waqt bina plan ke roz naye-naye features jodne ki aadat.
2. **Why do we need to know it?** Taaki hum focus na khoyein aur project actually complete kar sakein.
3. **How does it work?** Naye ideas ko delete nahi karte — unhe **Phase 8 (Future Roadmap)** list mein daal dete hain.
4. **Where is it used in our project?** Pomodoro timer, study groups, aur reminders abhi roadmap mein rakhe gaye hain.
5. **Real-life example:** Kitchen mein sirf Maggi banane gaye the, phir socha 5-course dinner bhi bana lete hain — end mein na Maggi bani na dinner!

---

## 8. Related Documents
- [FEATURES.md](./FEATURES.md) — Detailed list of every screen and feature
- [TECH_STACK.md](./TECH_STACK.md) — Tools & languages we will use (and why)
- [ARCHITECTURE.md](./ARCHITECTURE.md) — How all parts talk to each other
- [DATABASE_DESIGN.md](./DATABASE_DESIGN.md) — How student data is organized
- [ROADMAP.md](./ROADMAP.md) — Step-by-step journey from planning to live app
- [DEVELOPMENT_GUIDE.md](./DEVELOPMENT_GUIDE.md) — Our coding rules, safety habits, and learning workflow
