function EventCardSkeleton() {
  return (
    <div className="animate-pulse rounded-xl border border-slate-200 bg-white p-5 shadow-soft dark:border-slate-700 dark:bg-slate-800">
      <div className="mb-4 flex items-center justify-between gap-3">
        <div className="h-5 w-2/3 rounded-md bg-slate-200 dark:bg-slate-700" />
        <div className="h-6 w-20 shrink-0 rounded-full bg-slate-200 dark:bg-slate-700" />
      </div>
      <div className="space-y-3">
        <div className="h-4 w-full rounded bg-slate-200 dark:bg-slate-700" />
        <div className="h-4 w-4/5 rounded bg-slate-200 dark:bg-slate-700" />
        <div className="mt-4 grid grid-cols-2 gap-3">
          <div className="h-16 rounded-lg bg-slate-100 dark:bg-slate-700/60" />
          <div className="h-16 rounded-lg bg-slate-100 dark:bg-slate-700/60" />
        </div>
        <div className="mt-4 space-y-2">
          <div className="h-3 w-1/3 rounded bg-slate-200 dark:bg-slate-700" />
          <div className="h-2 w-full rounded-full bg-slate-100 dark:bg-slate-700/60" />
        </div>
        <div className="mt-4 h-10 rounded-xl bg-slate-100 dark:bg-slate-700/60" />
      </div>
    </div>
  );
}

export default EventCardSkeleton;
