import { NAV_ITEMS } from './navItems.js';

// Sticky bottom navigation bar for phones & tablets (< 1024px)
function MobileNav({ activePage, onNavigate }) {
  return (
    <nav
      aria-label="Mobile navigation"
      className="fixed inset-x-0 bottom-0 z-30 border-t border-slate-200 bg-white lg:hidden"
    >
      <div className="grid grid-cols-6">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activePage === item.id;

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`flex cursor-pointer flex-col items-center justify-center gap-1 py-2.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-indigo-500 ${
                isActive ? 'text-indigo-700' : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              <span
                className={`flex h-7 w-10 items-center justify-center rounded-full transition-colors ${
                  isActive ? 'bg-indigo-50' : ''
                }`}
              >
                <Icon className="h-4.5 w-4.5" aria-hidden="true" />
              </span>
              <span>{item.shortLabel}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}

export default MobileNav;
