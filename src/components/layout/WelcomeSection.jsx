function WelcomeSection() {
  return (
    <section className="mb-6 rounded-2xl border border-slate-200 bg-gradient-to-br from-white via-white to-indigo-50/50 p-5 shadow-soft dark:border-slate-800 dark:from-slate-900 dark:via-slate-900 dark:to-indigo-950/30 sm:p-6">
      <p className="text-xs font-semibold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
        EventSphere
      </p>
      <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
        Event Control Hub
      </h1>
      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-400">
        Manage events, registrations and insights from one unified workspace.
      </p>
    </section>
  );
}

export default WelcomeSection;
