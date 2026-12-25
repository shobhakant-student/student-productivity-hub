function App() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
      <section className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
        <span className="inline-flex items-center gap-2 rounded-full bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-700">
          <span className="h-2 w-2 rounded-full bg-teal-600" aria-hidden="true" />
          Phase 3 Starter Ready
        </span>

        <h1 className="mt-5 text-3xl font-bold tracking-tight text-slate-900">
          Hello, Student Productivity Hub!
        </h1>

        <p className="mt-3 text-sm leading-relaxed text-slate-600">
          Your free React, Vite, and Tailwind CSS setup is working cleanly.
          Next up: we will build our app one calm, simple feature at a time!
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
          <span className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700">
            React
          </span>
          <span className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700">
            Vite
          </span>
          <span className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700">
            Tailwind CSS
          </span>
        </div>
      </section>
    </main>
  );
}

export default App;
