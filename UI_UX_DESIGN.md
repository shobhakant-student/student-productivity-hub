# UI/UX Design System & Wireframes — Student Productivity Hub

> **Simple Summary (Hinglish):** Ye humari website ka **Interior Design Book** hai!  
> Ghar mein bricks (HTML) lagane aur paint (CSS) karne se pehle, architect decide karta hai ki wall ka color kya hoga, sofa kahan rakha jaayega, aur rooms kitne bade honge. Yahi kaam hum Phase 2 mein apni **8 screens** ke liye kar rahe hain — abhi bhi **zero code!**

---

## 1. Design Philosophy: "Calm Digital Study Desk"

Ek student jab padhne baithta hai, toh flashing neon colors aur bheed-bhaad wala screen uska focus tod deta hai.  
Isliye hamara design vibe hoga:
- **Calm & Clean:** Soft white/light-gray background + plenty of breathing space (**whitespace**).
- **Focused & Friendly:** Ek strong main accent color (**Indigo**), taaki student ki aankhon ko turant dikhe ki main action button kaunsa hai!
- **Readable First:** Crisp, clean fonts jo laptop aur phone dono par bina aankhon par zor dale padhe ja sakein.
- **Consistent:** Har page par same button style, same card corners, same spacing — taaki poori app ek team ki bani lage!

---

## 2. Color Palette (Humare Website Ke Rang)

| Role | Color Name | Hex Code | Tailwind Class | Where We Use It |
| :--- | :--- | :--- | :--- | :--- |
| **Primary (Main Brand)** | Calm Indigo | `#4F46E5` | `indigo-600` | Main buttons (`+ Add Task`, `Get Started`), active menu highlight, links |
| **Primary Hover** | Deep Indigo | `#4338CA` | `indigo-700` | Jab mouse button ke upar jaaye |
| **Primary Soft Tint** | Soft Lavender | `#EEF2FF` | `indigo-50` | Active sidebar item background, subtle highlights |
| **Secondary Accent** | Study Teal | `#0D9488` | `teal-600` | Study streaks, positive charts, secondary highlights |
| **Page Background** | Mist White | `#F8FAFC` | `slate-50` | Main app background (pure bright white se soft aur eye-friendly!) |
| **Card Surface** | Pure White | `#FFFFFF` | `white` | Cards, sidebar, modals, task rows |
| **Border / Divider** | Soft Gray | `#E2E8F0` | `slate-200` | Subtle lines separating cards and sections |
| **Main Text** | Deep Slate | `#0F172A` | `slate-900` | Headings, task titles, big numbers |
| **Secondary Text** | Medium Slate | `#475569` | `slate-600` | Descriptions, subtitles, metadata |
| **Muted Text** | Light Slate | `#64748B` | `slate-500` | Helper notes, timestamps, placeholders |

### Semantic Status & Priority Colors (Rang jo matlab batate hain!)

| Meaning | Color | Hex / Soft BG | Example |
| :--- | :--- | :--- | :--- |
| **Success / Completed / Low Priority** | Fresh Green | `#15803D` on `#DCFCE7` | Completed task, Low priority badge, "Saved!" toast |
| **Warning / Medium Priority / Assignment** | Warm Amber | `#B45309` on `#FEF3C7` | Medium priority, due tomorrow, Assignment dot |
| **Danger / High Priority / Exam / Delete** | Clear Rose | `#B91C1C` on `#FEE2E2` | High priority, Exam alert, Delete button, form error |
| **Info / Study Session** | Calm Blue | `#1D4ED8` on `#DBEAFE` | Study block, helpful tip banner |

### Future Dark Mode Preview (P3 — Built cleanly later!)
- Background: `#0F172A` (`slate-900`) | Cards: `#1E293B` (`slate-800`) | Borders: `#334155` (`slate-700`) | Text: `#F8FAFC` (`slate-50`) | Primary Accent: `#6366F1` (`indigo-500`).

> **Why choose only 1 main color + 1 accent + soft grays?**  
> Agar 10 bright colors use karoge toh student confused ho jaayega ki click kahan karna hai. Is classic **60-30-10 rule** mein:  
> **60%** clean neutral background, **30%** white cards/text structure, **10%** Indigo/Teal accent buttons!

---

## 3. Typography (Text Style & Size Scale)

**Primary Font:** `Inter` (100% free Google Font — clean, modern, super easy to read!), with safe fallback to system font (`sans-serif`).

| Text Role | Size | Weight | Tailwind Example | Where Used |
| :--- | :--- | :--- | :--- | :--- |
| **Hero Title** | `36px–48px` | Bold (`700`) | `text-4xl md:text-5xl font-bold` | Landing Page headline |
| **Page Title (H1)** | `24px–28px` | Bold (`700`) | `text-2xl font-bold` | `"Dashboard"`, `"Task Manager"` |
| **Section Title (H2)** | `18px–20px` | SemiBold (`600`) | `text-lg font-semibold` | `"Today's Tasks"`, `"Weekly Progress"` |
| **Card Title (H3)** | `15px–16px` | SemiBold (`600`) | `text-base font-semibold` | Task titles, Note titles |
| **Body Text** | `14px–15px` | Regular (`400`) | `text-sm md:text-[15px]` | Notes content, descriptions, paragraphs |
| **Small / Meta / Badge** | `12px` | Medium (`500`) | `text-xs font-medium` | Due dates, priority badges, helper text |
| **Big Stat Number** | `28px–32px` | Bold (`700`) | `text-3xl font-bold` | Dashboard cards (`12`, `85%`, `5 days`) |

*(Golden rule: readable text size kabhi `12px` se chhota nahi rakhenge!)*

---

## 4. Spacing, Shape & Icons

- **Spacing Grid (4px Rule):** Jaise math copy ke neat boxes! Padding aur gaps hum `4px` ke multiples mein rakhenge:
  - Tight gap: `8px` (`gap-2`) — icon aur text ke beech
  - Card inner padding: `16px–24px` (`p-4 md:p-6`)
  - Section gap: `24px` (`space-y-6`) — alag cards ke beech breathing space
- **Border Radius (Gol Corners):**
  - Buttons & Inputs: `8px` (`rounded-lg`) — friendly & crisp
  - Cards & Modals: `12px–16px` (`rounded-xl`) — modern & calm
  - Badges / Pills: full round (`rounded-full`)
- **Shadows:** Bahut soft aur subtle (`shadow-sm`), plus thin `1px` border (`border-slate-200`). Heavy dark shadows avoid karenge!
- **Icons:** Later Phase 4 mein free open-source **`lucide-react`** (same clean line thickness across every page: CheckSquare, BookOpen, Calendar, BarChart3, User, Home, Plus, Search, Trash2, Edit3, Pin).

---

## 5. Responsive Layout System (Laptop vs Tablet vs Phone)

| Device | Width (Breakpoint) | Navigation | Grid Columns |
| :--- | :--- | :--- | :--- |
| **Mobile** | `< 768px` (default) | Top compact bar + Bottom tab bar (5 quick icons) | `1` column (cards stack vertically!) |
| **Tablet** | `768px – 1023px` (`md:`) | Collapsible left drawer menu | `2` columns for stats & notes |
| **Laptop / Desktop** | `>= 1024px` (`lg:`) | Fixed left Sidebar (`240px` wide) + TopBar | `4` stat cards, `2–3` columns main area |

```text
DESKTOP (>= 1024px)                      MOBILE (< 768px)
+------------+------------------------+  +----------------------+
|  Sidebar   | TopBar (Title + +Task) |  | Logo  Title  Avatar  |
|  (240px)   +------------------------+  +----------------------+
|            |                        |  |                      |
| Dashboard  |   Main Page Content    |  |  Single-column       |
| Tasks      |   (Max width 1200px,   |  |  cards stacked       |
| Notes      |    clean margins!)     |  |  comfortably         |
| Calendar   |                        |  |                      |
| Analytics  |                        |  +----------------------+
| Profile    |                        |  | Home Tasks Notes Cal |
+------------+------------------------+  +----------------------+
```

---

## 6. Wireframes for All 8 Screens (Simple Blueprint Boxes!)

### Screen 1: Landing Page (First Impression)
```text
+------------------------------------------------------------------+
| [Logo] StudentHub       Features   How it Works   [Log In] [Join]|
+------------------------------------------------------------------+
|                                                                  |
|    Organize Your Entire Study Life in One Calm Place.            |
|    Track tasks, write notes, plan exams, and see real progress.  |
|             [ Get Started — Free ]   [ See Preview ]             |
|                                                                  |
|            +----------------------------------------+            |
|            |   Clean Dashboard Preview Mockup       |            |
|            |   [4 Stats]  [Today's Tasks] [Streak]  |            |
|            +----------------------------------------+            |
+------------------------------------------------------------------+
|  [Tasks Card]   [Notes Card]   [Calendar Card]   [Analytics]     |
+------------------------------------------------------------------+
|  How It Works:  1. Add Subjects  ->  2. Plan Daily  ->  3. Grow  |
+------------------------------------------------------------------+
|  Footer: Student Productivity Hub • Free & Open-Source Project   |
+------------------------------------------------------------------+
```

### Screen 2: Navigation (App Shell)
- **Desktop:** Fixed Left Sidebar (`Logo`, `Dashboard`, `Tasks`, `Notes`, `Calendar`, `Analytics`, divider, `Profile`, bottom `Log Out` later). Active page gets **Soft Lavender BG + Indigo text + thin left accent bar**.
- **TopBar:** Left = Page Title (`Dashboard`) + Date. Right = Quick `+ Add Task` Indigo button + Student initials circle (`AS`).
- **Mobile:** TopBar (Page Title + `+` button + Profile avatar) + Sticky Bottom Bar (`Home`, `Tasks`, `Notes`, `Calendar`, `Stats`) so thumb se 1 tap mein har page khul jaaye!

### Screen 3: Dashboard (Control Center)
```text
+------------------------------------------------------------------+
| Good morning, Aarav!  (Fri, 25 Dec)                [+ Add Task]  |
+------------------------------------------------------------------+
| +--------------+ +--------------+ +--------------+ +-----------+ |
| | Due Today    | | Done/Week    | | Total Notes  | | Streak    | |
| |      3       | |      12      | |       8      | |  5 days   | |
| +--------------+ +--------------+ +--------------+ +-----------+ |
|                                                                  |
| +----------------------------------+ +-------------------------+ |
| | Today's Priority Tasks  (See All)| | Upcoming Deadlines      | |
| | [ ] Maths Ex 4.2   [High]  Today | | * 30 Dec - Maths Exam   | |
| | [x] Plant Diagram  [Med]   Done  | | * 02 Jan - CS Project   | |
| | [ ] English Essay  [Low]   27 Dec| | * 05 Jan - Chem Lab     | |
| +----------------------------------+ +-------------------------+ |
|                                                                  |
| +--------------------------------------------------------------+ |
| | Today's Goal Progress:  [========--------]  2 / 4 tasks done | |
| +--------------------------------------------------------------+ |
+------------------------------------------------------------------+
```

### Screen 4: Task Manager
```text
+------------------------------------------------------------------+
| Task Manager                                       [+ Add Task]  |
+------------------------------------------------------------------+
| [ Search tasks...       ]  [All v] [Priority v] [Subject v]      |
+------------------------------------------------------------------+
| ( ) Finish Algebra Ex 4.2   [Maths]  [High]   Due: 28 Dec [E][D] |
| (x) Draw Plant Cell         [Science][Med]    Done        [E][D] |
| ( ) Read History Ch 5       [History][Low]    Due: 30 Dec [E][D] |
+------------------------------------------------------------------+
  (Click "+ Add Task" or [E] Edit -> Opens clean Modal form!)
  Modal fields: Title*, Description, Subject, Priority, Due Date
  [ Cancel ]                                     [ Save Task ]
```

### Screen 5: Notes Manager
```text
+------------------------------------------------------------------+
| Notes Manager                                      [+ New Note]  |
+------------------------------------------------------------------+
| [ Search notes...       ]  [All Subjects] [Maths] [Science] [CS] |
+------------------------------------------------------------------+
| PINNED NOTES                                                     |
| +------------------------+  +----------------------------------+ |
| | [Pin] Quadratic Sheet  |  | [Pin] Physics Formulas           | |
| | Maths • Updated 2h ago |  | Science • Updated Yesterday      | |
| | x = (-b ± sqrt(...))   |  | F = ma, v = u + at...            | |
| +------------------------+  +----------------------------------+ |
| ALL NOTES                                                        |
| +------------------------+  +----------------------------------+ |
| | Essay Outline          |  | JS Array Notes                   | |
| | English • 22 Dec       |  | Coding • 20 Dec                  | |
| +------------------------+  +----------------------------------+ |
+------------------------------------------------------------------+
  (Clicking a note opens a spacious Reader / Editor panel!)
```

### Screen 6: Calendar
```text
+------------------------------------------------------------------+
| Calendar                 <  December 2026  >       [+ Add Event] |
+------------------------------------------------------------------+
| +--------------------------------------+ +---------------------+ |
| | Mon  Tue  Wed  Thu  Fri  Sat  Sun    | | Selected: 25 Dec    | |
| |  .    .    1    2    3    4    5     | |                     | |
| |  6    7    8    9   10   11   12     | | * Maths Ex (Task)   | |
| | 13   14   15   16   17   18   19     | | * Coding Study      | |
| | 20   21   22   23   24  [25]  26     | |   7:00 - 8:30 PM    | |
| | 27   28*  29   30*  31               | |                     | |
| | (* Red = Exam, Amber = Assignment,   | | [+ Add for this day]| |
| |    Blue = Study, Indigo = Task Due)  | +---------------------+ |
| +--------------------------------------+                         |
+------------------------------------------------------------------+
```

### Screen 7: Analytics
```text
+------------------------------------------------------------------+
| Analytics (Your Study Progress)                 [This Week v]    |
+------------------------------------------------------------------+
| +----------------+ +----------------+ +--------------+ +-------+ |
| | Completion Rate| | Completed      | | Best Subject | | Streak| |
| |      75%       | |    12 / 16     | |    Maths     | | 5 days| |
| +----------------+ +----------------+ +--------------+ +-------+ |
|                                                                  |
| +--------------------------------+ +---------------------------+ |
| | Tasks Completed (Mon - Sun)    | | Subject Breakdown         | |
| |    ||        ||                | | Maths    [========]  6    | |
| | || ||  ||    ||  ||            | | Science  [=====---]  4    | |
| | M  T   W  T  F   S  S          | | English  [===-----]  2    | |
| +--------------------------------+ +---------------------------+ |
| +--------------------------------------------------------------+ |
| | Tip: Great 5-day streak! Try adding 1 quick task for English.| |
| +--------------------------------------------------------------+ |
+------------------------------------------------------------------+
```

### Screen 8: User Profile & Settings
```text
+------------------------------------------------------------------+
| Profile & Settings                                               |
+------------------------------------------------------------------+
| +--------------------------------------------------------------+ |
| |  ( AS )   Aarav Sharma                       [Edit Avatar]   | |
| |           Class 10 • aarav@example.com                       | |
| +--------------------------------------------------------------+ |
|                                                                  |
| Personal Info                                                    |
|   Full Name:        [ Aarav Sharma              ]                |
|   Course / Class:   [ Class 10                  ]                |
|   Daily Task Goal:  [ 4 ] tasks per day                          |
|   Theme Preference: (o) Light    ( ) Dark (coming soon)          |
|                                         [ Save Changes ]         |
|                                                                  |
| Account & Data (Phase 5)                                         |
|   Change Password   [ Update ]                                   |
|   Export My Data    [ Download JSON Backup ]                     |
|   Log Out           [ Log Out ]                                  |
+------------------------------------------------------------------+
```

---

## 7. Reusable Components Map (Humare Smart Lego Bricks!)

| Component Name | Job | Reused On | Sample Inputs (`props`) |
| :--- | :--- | :--- | :--- |
| `Button` | Primary, Secondary, Ghost & Danger buttons | Every page | `variant`, `size`, `onClick`, `disabled`, `children` |
| `Card` | Clean white box with border, padding & rounded corners | All pages | `title`, `action`, `children` |
| `Badge` | Small colored pill tag | Dashboard, Tasks, Notes, Calendar | `label`, `color` (`indigo`, `green`, `amber`, `rose`) |
| `StatCard` | Big number + label + icon + soft color | Dashboard, Analytics | `label`, `value`, `icon`, `hint` |
| `Input` / `Textarea` / `Select` | Accessible form fields with label & error text | Modals, Profile, Search | `label`, `value`, `onChange`, `error` |
| `Modal` | Clean popup dialog box for Add/Edit/Confirm | Tasks, Notes, Calendar, Delete confirm | `isOpen`, `title`, `onClose`, `children` |
| `TaskCard` | Single task row with checkbox, subject, priority & actions | Dashboard + Task Manager | `task`, `onToggle`, `onEdit`, `onDelete` |
| `NoteCard` | Preview card for a note with pin icon | Notes Manager | `note`, `onOpen`, `onPin`, `onDelete` |
| `ProgressBar` | Horizontal bar showing % complete | Dashboard, Analytics | `value`, `max`, `label` |
| `EmptyState` | Friendly illustration/icon + message + button when list is empty | Tasks, Notes, Calendar | `title`, `description`, `actionLabel` |
| `Sidebar` & `MobileNav` | Consistent navigation across app pages | App shell (Screens 3–8) | `activePage`, `onNavigate` |

---

## 8. Every Button & Screen Needs States! (Pro UI Habit)

Beginners sirf "happy path" banate hain — professionals ye **6 states** hamesha sochte hain:
1. **Default:** Normal clean look.
2. **Hover & Focus:** Mouse upar laane ya keyboard `Tab` dabane par clear highlight ring!
3. **Loading:** Slow internet par chhota calm message (`"Saving task..."`).
4. **Empty State:** Agar abhi 0 tasks hon, toh blank white page mat dikhao! Dikhao: *"No tasks yet — click + Add Task to plan your day!"*
5. **Error State:** Friendly Hinglish/English message — *"Title cannot be empty"* ya *"Server couldn't save right now. Please try again."*
6. **Success Feedback:** Chhota green message — *"Task saved!"*

---

## 9. Accessibility Checklist (Website Sabke Liye Easy Ho!)

- Strong color contrast (dark slate text on light background — never light gray text on white!).
- Buttons aur icons clickable aur kam se kam ~`40px–44px` touch-friendly on phones.
- Every form box has a visible `<label>` (sirf placeholder par bharosa nahi!).
- Keyboard `Tab` se saare buttons aur inputs reach ho sakein, clear focus border ke saath.
- Sirf color se meaning mat dikhao — saath mein text word bhi rakho (jaise red badge par `"High"` bhi likho, taaki color-blind users bhi turant samjhein!).

---

## 10. Beginner Concept Box (Naye Words Samjhein)

### UI vs UX
1. **What is it?** **UI** (User Interface) = website *kaisi dikhti hai*. **UX** (User Experience) = website *use karne mein kaisi lagti hai*.
2. **Why do we need it?** Sundar app agar confusing ho toh koi use nahi karega!
3. **How does it work?** UI picks colors/fonts/buttons; UX decides button kahan rakhein aur kitne clicks lagenge.
4. **Where is it used in our project?** UI = Indigo theme & cards; UX = `+ Add Task` hamesha top-right mein aur mobile bottom bar!
5. **Real-life example:** School bottle ka color & sticker = **UI**. Cap aasaani se khulna aur paani spill na hona = **UX**.

### Design System
1. **What is it?** Website ke colors, fonts, spacing, aur button styles ki ek master rulebook.
2. **Why do we need it?** Taaki Dashboard aur Calendar alag-alag website jaise na lagein!
3. **How does it work?** Ek baar rules decide karke Tailwind classes aur reusable components mein use karte hain.
4. **Where is it used in our project?** Section 2, 3, 4, aur 7 of this exact document!
5. **Real-life example:** School uniform! Har student ka dress code same hone se sab ek team ke lagte hain.

### Wireframe
1. **What is it?** Code ya final colors se pehle banaya gaya simple black-and-white layout sketch.
2. **Why do we need it?** Paper/text par layout badalna 10 seconds lagta hai; code likhne ke baad badalna 2 ghante!
3. **How does it work?** Boxes aur labels se dikhate hain ki kaunsi cheez top, left, center, ya bottom mein hogi.
4. **Where is it used in our project?** Section 6 ke saare 8 screen diagrams!
5. **Real-life example:** Ghar banane se pehle pencil se draw kiya hua rough naksha (floor plan).

### Breakpoint
1. **What is it?** Woh exact screen width jahan layout apna shape change karta hai.
2. **Why do we need it?** 4-column desktop cards agar chhote phone par force karoge toh sab chipak aur toot jaayega!
3. **How does it work?** Tailwind CSS mein `md:` (`768px+`) aur `lg:` (`1024px+`) rules automatically apply hote hain.
4. **Where is it used in our project?** Section 5: Mobile `1` column → Tablet `2` columns → Desktop `4` columns.
5. **Real-life example:** Wardrobe ka folding table — bade room mein open karke bada rakho, chhote room mein fold karke compact rakho!

### Empty State
1. **What is it?** Screen ka woh friendly design jo tab dikhta hai jab abhi koi data na ho.
2. **Why do we need it?** Naye student ko blank khali white page dekhkar lagta hai "Shayad website toot gayi!"
3. **How does it work?** Ek chhota icon + friendly line + clear action button (`+ Add your first task`) dikhate hain.
4. **Where is it used in our project?** Task Manager, Notes Manager, Calendar, aur Analytics.
5. **Real-life example:** Khaali notebook ka pehla page jahan likha ho: *"Start writing your first idea here!"*
