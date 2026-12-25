// Shared Stage-A sample data matching the structure of DATABASE_DESIGN.md!
// In Milestone M4.11, we will replace this file with real Express API + PostgreSQL calls.

function toLocalIsoDate(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function getRelativeDate(daysFromToday) {
  const date = new Date();
  date.setDate(date.getDate() + daysFromToday);
  return toLocalIsoDate(date);
}

export const TODAY_ISO = getRelativeDate(0);

export function formatDueDate(isoDate) {
  if (!isoDate) return 'No due date';
  if (isoDate === getRelativeDate(0)) return 'Today';
  if (isoDate === getRelativeDate(1)) return 'Tomorrow';
  if (isoDate === getRelativeDate(-1)) return 'Yesterday';

  const [year, month, day] = isoDate.split('-').map(Number);
  return new Date(year, month - 1, day).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
  });
}

export function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
}

export function getInitials(fullName) {
  return fullName
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || '')
    .join('');
}

export const INITIAL_PROFILE = {
  fullName: 'Shobhakant Pandey',
  email: 'student@example.com',
  courseOrClass: 'Self-Learner • Full-Stack Web Dev',
  dailyTaskGoal: 4,
  themePreference: 'light',
  studyStreakDays: 5,
};

export const INITIAL_SUBJECTS = [
  { id: 's-maths', name: 'Maths', colorHex: '#4F46E5' },
  { id: 's-science', name: 'Science', colorHex: '#0D9488' },
  { id: 's-coding', name: 'Coding', colorHex: '#2563EB' },
  { id: 's-english', name: 'English', colorHex: '#D97706' },
];

export const INITIAL_TASKS = [
  {
    id: 't-1',
    subjectId: 's-maths',
    title: 'Solve Algebra Exercise 4.2',
    description: 'Complete questions 1 to 10 in notebook.',
    priority: 'high',
    status: 'pending',
    dueDate: getRelativeDate(0),
    completedAt: null,
  },
  {
    id: 't-2',
    subjectId: 's-coding',
    title: 'Review React useState notes',
    description: 'Practice building one small counter and toggle.',
    priority: 'medium',
    status: 'completed',
    dueDate: getRelativeDate(0),
    completedAt: getRelativeDate(0),
  },
  {
    id: 't-3',
    subjectId: 's-science',
    title: 'Draw plant cell diagram',
    description: 'Label nucleus, cell wall, and mitochondria.',
    priority: 'medium',
    status: 'completed',
    dueDate: getRelativeDate(0),
    completedAt: getRelativeDate(0),
  },
  {
    id: 't-4',
    subjectId: 's-english',
    title: 'Draft essay outline on Time Management',
    description: 'Write intro hook + 3 main bullet points.',
    priority: 'low',
    status: 'pending',
    dueDate: getRelativeDate(1),
    completedAt: null,
  },
  {
    id: 't-5',
    subjectId: 's-maths',
    title: 'Revise Quadratic Formula sheet',
    description: 'Memorize discriminant rules for unit test.',
    priority: 'high',
    status: 'pending',
    dueDate: getRelativeDate(2),
    completedAt: null,
  },
  {
    id: 't-6',
    subjectId: 's-coding',
    title: 'Commit M4.4 Dashboard checkpoint to Git',
    description: 'Practice clean commit messages.',
    priority: 'low',
    status: 'completed',
    dueDate: getRelativeDate(-1),
    completedAt: getRelativeDate(-1),
  },
  {
    id: 't-7',
    subjectId: 's-science',
    title: 'Read Chemistry Chapter 2 summary',
    description: 'Highlight key definitions before lab.',
    priority: 'medium',
    status: 'completed',
    dueDate: getRelativeDate(-2),
    completedAt: getRelativeDate(-2),
  },
];

export const INITIAL_NOTES = [
  {
    id: 'n-1',
    subjectId: 's-maths',
    chapter: 'Ch 4: Quadratics',
    title: 'Quadratic Formula Sheet',
    content: 'x = (-b ± √(b² - 4ac)) / 2a. Discriminant D = b² - 4ac tells root nature.',
    isPinned: true,
    updatedAt: getRelativeDate(0),
  },
  {
    id: 'n-2',
    subjectId: 's-coding',
    chapter: 'React Basics',
    title: 'React Props vs State',
    content: 'Props come from parent (read-only). State is local memory that updates the screen.',
    isPinned: true,
    updatedAt: getRelativeDate(-1),
  },
  {
    id: 'n-3',
    subjectId: 's-science',
    chapter: 'Laws of Motion',
    title: 'Newton’s Three Laws',
    content: '1st: Inertia. 2nd: F = m × a. 3rd: Every action has an equal and opposite reaction.',
    isPinned: false,
    updatedAt: getRelativeDate(-2),
  },
  {
    id: 'n-4',
    subjectId: 's-english',
    chapter: 'Writing Skills',
    title: 'Essay Structure Template',
    content: 'Hook → Thesis → 3 Body Paragraphs (Claim + Example) → Short Conclusion.',
    isPinned: false,
    updatedAt: getRelativeDate(-3),
  },
];

export const INITIAL_EVENTS = [
  {
    id: 'e-1',
    subjectId: 's-maths',
    title: 'Maths Unit Test (Ch 3 & 4)',
    eventType: 'exam',
    date: getRelativeDate(3),
    timeLabel: '9:00 AM',
  },
  {
    id: 'e-2',
    subjectId: 's-coding',
    title: 'Mini Project Milestone Check',
    eventType: 'assignment',
    date: getRelativeDate(5),
    timeLabel: '6:00 PM',
  },
  {
    id: 'e-3',
    subjectId: 's-science',
    title: 'Biology Lab Preparation',
    eventType: 'study',
    date: getRelativeDate(7),
    timeLabel: '4:30 PM',
  },
  {
    id: 'e-4',
    subjectId: 's-english',
    title: 'Time Management Essay Due',
    eventType: 'assignment',
    date: getRelativeDate(9),
    timeLabel: '11:59 PM',
  },
];
