import { GraduationCap, Plus } from 'lucide-react';
import Button from '../ui/Button.jsx';

// Sticky top bar displaying the active page title, date, quick action, and avatar.
function TopBar({ title, initials = 'SP', onQuickAdd, onOpenProfile, onBackToLanding }) {
  const todayLabel = new Date().toLocaleDateString('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
  });

  return (
    <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-slate-200 bg-white/95 px-4 backdrop-blur md:px-6 lg:px-8">
      <div className="flex items-center gap-3">
        {/* Compact mobile logo doubles as a quick link back to the Landing Page */}
        <button
          type="button"
          onClick={onBackToLanding}
          aria-label="Back to landing page"
          title="Back to Landing Page"
          className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg bg-indigo-600 text-white transition-colors hover:bg-indigo-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 lg:hidden"
        >
          <GraduationCap className="h-4.5 w-4.5" aria-hidden="true" />
        </button>
        <div>
          <h1 className="text-lg font-bold leading-tight text-slate-900 md:text-xl">
            {title}
          </h1>
          <p className="text-xs text-slate-500">{todayLabel}</p>
        </div>
      </div>

      <div className="flex items-center gap-2.5 md:gap-3">
        <Button size="sm" onClick={onQuickAdd}>
          <Plus className="h-4 w-4" aria-hidden="true" />
          <span className="hidden sm:inline">Add Task</span>
          <span className="sm:hidden">Add</span>
        </Button>

        <button
          type="button"
          onClick={onOpenProfile}
          aria-label="Open profile"
          title="Open Profile"
          className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-indigo-50 text-xs font-semibold text-indigo-700 ring-1 ring-indigo-200 transition-colors hover:bg-indigo-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
        >
          {initials}
        </button>
      </div>
    </header>
  );
}

export default TopBar;
