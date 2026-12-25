import Badge from '../components/ui/Badge.jsx';
import Button from '../components/ui/Button.jsx';
import Card from '../components/ui/Card.jsx';

// Temporary clean page card used while we build each screen one milestone at a time!
function PlaceholderPage({ page, onNavigate }) {
  const Icon = page.icon;

  return (
    <div className="space-y-6">
      <Card>
        <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
              <Icon className="h-6 w-6" aria-hidden="true" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-lg font-semibold text-slate-900">{page.label}</h2>
                <Badge color="indigo">Coming in {page.milestone}</Badge>
              </div>
              <p className="mt-1 max-w-2xl text-sm text-slate-600">{page.summary}</p>
            </div>
          </div>

          {page.id !== 'dashboard' && (
            <Button variant="secondary" size="sm" onClick={() => onNavigate('dashboard')}>
              Back to Dashboard
            </Button>
          )}
        </div>
      </Card>

      <div className="grid gap-4 md:grid-cols-2">
        <Card
          title="Planned in This Screen"
          subtitle={`Milestone ${page.milestone} checklist`}
        >
          <ul className="space-y-2.5 text-sm text-slate-700">
            {page.highlights.map((point) => (
              <li key={point} className="flex items-center gap-2.5">
                <span
                  aria-hidden="true"
                  className="h-2 w-2 rounded-full bg-teal-600"
                />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </Card>

        <Card
          title="Reusable UI Kit Preview"
          subtitle="Same Lego bricks reused across every page"
        >
          <div className="space-y-4">
            <div className="flex flex-wrap gap-2">
              <Badge color="indigo">Primary</Badge>
              <Badge color="teal">Streak</Badge>
              <Badge color="green">Low / Done</Badge>
              <Badge color="amber">Medium</Badge>
              <Badge color="rose">High / Exam</Badge>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button size="sm" onClick={() => onNavigate('tasks')}>
                Open Tasks
              </Button>
              <Button variant="secondary" size="sm" onClick={() => onNavigate('notes')}>
                Open Notes
              </Button>
              <Button variant="ghost" size="sm" onClick={() => onNavigate('calendar')}>
                Open Calendar
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}

export default PlaceholderPage;
