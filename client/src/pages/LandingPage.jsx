import {
  ArrowRight,
  BarChart3,
  BookOpen,
  Calendar,
  CheckCircle2,
  CheckSquare,
  Flame,
  GraduationCap,
} from 'lucide-react';
import Badge from '../components/ui/Badge.jsx';
import Button from '../components/ui/Button.jsx';
import Card from '../components/ui/Card.jsx';

const FEATURES = [
  {
    icon: CheckSquare,
    title: 'Task Manager',
    description:
      'Keep homework, assignments, and revisions organized with priorities, subjects, and clear due dates.',
    color: 'bg-indigo-50 text-indigo-600',
  },
  {
    icon: BookOpen,
    title: 'Notes Manager',
    description:
      'Write clean study notes by subject, pin formula sheets to the top, and search them in seconds.',
    color: 'bg-teal-50 text-teal-600',
  },
  {
    icon: Calendar,
    title: 'Calendar',
    description:
      'See exams, assignment deadlines, and study sessions together on one calm monthly grid.',
    color: 'bg-amber-50 text-amber-700',
  },
  {
    icon: BarChart3,
    title: 'Analytics',
    description:
      'Track completion rates, weekly progress, subject balance, and your daily study streak.',
    color: 'bg-green-50 text-green-700',
  },
];

const STEPS = [
  {
    number: '01',
    title: 'Add Your Subjects',
    description: 'Group tasks, notes, and exams cleanly under Maths, Science, Coding, or any class.',
  },
  {
    number: '02',
    title: 'Plan Each Day',
    description: 'Capture today’s priorities, take quick notes, and place upcoming exams on your calendar.',
  },
  {
    number: '03',
    title: 'Track Real Progress',
    description: 'Tick off completed tasks and watch your weekly completion chart and streak grow.',
  },
];

const PREVIEW_STATS = [
  { label: 'Due Today', value: '3' },
  { label: 'Done / Week', value: '12' },
  { label: 'Total Notes', value: '8' },
  { label: 'Study Streak', value: '5 days' },
];

const PREVIEW_TASKS = [
  { title: 'Solve Algebra Ex 4.2', subject: 'Maths', badgeColor: 'rose', priority: 'High', done: false },
  { title: 'Draw plant cell diagram', subject: 'Science', badgeColor: 'amber', priority: 'Med', done: true },
  { title: 'Draft English essay outline', subject: 'English', badgeColor: 'green', priority: 'Low', done: false },
];

function LandingPage({ onGetStarted, onLogin }) {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Public top navbar */}
      <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 md:px-6 lg:px-8">
          <a
            href="#top"
            className="flex items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded-lg"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-600 text-white">
              <GraduationCap className="h-5 w-5" aria-hidden="true" />
            </span>
            <span className="text-sm font-bold text-slate-900">StudentHub</span>
          </a>

          <nav aria-label="Landing navigation" className="hidden items-center gap-6 text-sm font-medium text-slate-600 md:flex">
            <a href="#features" className="transition-colors hover:text-slate-900">
              Features
            </a>
            <a href="#how-it-works" className="transition-colors hover:text-slate-900">
              How it Works
            </a>
          </nav>

          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" onClick={onLogin}>
              Log In
            </Button>
            <Button size="sm" onClick={onGetStarted}>
              <span className="hidden sm:inline">Get Started</span>
              <span className="sm:hidden">Open App</span>
            </Button>
          </div>
        </div>
      </header>

      <main id="top">
        {/* Hero section */}
        <section className="mx-auto max-w-6xl px-4 pb-16 pt-12 text-center md:px-6 md:pt-16 lg:px-8">
          <Badge color="indigo" className="mb-5 px-3 py-1">
            Free &amp; Open-Source Study Workspace
          </Badge>

          <h1 className="mx-auto max-w-3xl text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl md:text-5xl">
            Organize Your Entire Study Life in One Calm Place.
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-slate-600 md:text-base">
            Stop losing homework in chats and exam dates across random notebooks.
            Manage tasks, notes, calendar deadlines, and study progress together —
            completely free and distraction-free.
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Button onClick={onGetStarted}>
              <span>Get Started — Free</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            <a
              href="#features"
              className="inline-flex items-center justify-center rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
            >
              See Features
            </a>
          </div>

          {/* Clean Dashboard Preview Mockup */}
          <div
            aria-label="Preview of the Student Productivity Hub dashboard"
            className="mx-auto mt-12 max-w-4xl rounded-2xl border border-slate-200 bg-white p-4 text-left shadow-sm md:p-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
              <div>
                <p className="text-sm font-semibold text-slate-900">
                  Good morning, Aarav!
                </p>
                <p className="text-xs text-slate-500">
                  Sample dashboard preview • Your daily study desk
                </p>
              </div>
              <Badge color="teal">
                <Flame className="h-3.5 w-3.5" aria-hidden="true" />
                5-day streak
              </Badge>
            </div>

            {/* Preview stat tiles */}
            <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-4">
              {PREVIEW_STATS.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-3"
                >
                  <p className="text-xs text-slate-500">{stat.label}</p>
                  <p className="mt-1 text-xl font-bold text-slate-900">{stat.value}</p>
                </div>
              ))}
            </div>

            {/* Preview task rows */}
            <div className="mt-4 rounded-xl border border-slate-200 bg-white p-3.5">
              <p className="mb-2.5 text-xs font-semibold uppercase tracking-wide text-slate-500">
                Today&apos;s Priority Tasks
              </p>
              <ul className="space-y-2">
                {PREVIEW_TASKS.map((task) => (
                  <li
                    key={task.title}
                    className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-slate-50 px-3 py-2 text-sm"
                  >
                    <div className="flex items-center gap-2.5">
                      <CheckCircle2
                        aria-hidden="true"
                        className={`h-4 w-4 shrink-0 ${
                          task.done ? 'text-green-600' : 'text-slate-300'
                        }`}
                      />
                      <span
                        className={
                          task.done
                            ? 'text-slate-500 line-through'
                            : 'font-medium text-slate-800'
                        }
                      >
                        {task.title}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Badge color="slate">{task.subject}</Badge>
                      <Badge color={task.badgeColor}>{task.priority}</Badge>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Features showcase */}
        <section id="features" className="border-t border-slate-200 bg-white py-16">
          <div className="mx-auto max-w-6xl px-4 md:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-2xl font-bold tracking-tight text-slate-900 md:text-3xl">
                Everything a Student Needs, Nothing Extra
              </h2>
              <p className="mt-2 text-sm text-slate-600 md:text-base">
                Four focused tools designed to stay calm, fast, and easy to use on both phones and laptops.
              </p>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {FEATURES.map((feature) => {
                const Icon = feature.icon;
                return (
                  <Card key={feature.title} className="h-full">
                    <div
                      className={`mb-4 flex h-10 w-10 items-center justify-center rounded-xl ${feature.color}`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="text-base font-semibold text-slate-900">
                      {feature.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                      {feature.description}
                    </p>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* How it works */}
        <section id="how-it-works" className="border-t border-slate-200 bg-slate-50 py-16">
          <div className="mx-auto max-w-6xl px-4 md:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-2xl font-bold tracking-tight text-slate-900 md:text-3xl">
                How It Works in 3 Simple Steps
              </h2>
              <p className="mt-2 text-sm text-slate-600 md:text-base">
                Build a calm study routine in under two minutes.
              </p>
            </div>

            <div className="mt-10 grid gap-4 md:grid-cols-3">
              {STEPS.map((step) => (
                <Card key={step.number}>
                  <span className="text-xs font-bold tracking-wider text-indigo-600">
                    STEP {step.number}
                  </span>
                  <h3 className="mt-2 text-base font-semibold text-slate-900">
                    {step.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                    {step.description}
                  </p>
                </Card>
              ))}
            </div>

            <div className="mt-12 text-center">
              <Button onClick={onGetStarted}>
                <span>Explore Your Workspace</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white py-6">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 text-center text-xs text-slate-500 sm:flex-row md:px-6 lg:px-8">
          <p className="font-medium text-slate-700">Student Productivity Hub</p>
          <p>Free &amp; open-source learning project • Built step by step</p>
        </div>
      </footer>
    </div>
  );
}

export default LandingPage;
