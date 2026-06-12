import { CalendarX2, SearchX, Sparkles } from 'lucide-react';

function EmptyState({ hasFilters }) {
  const Icon = hasFilters ? SearchX : CalendarX2;

  return (
    <div className="animate-fade-in flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-gradient-to-b from-white to-slate-50/80 px-6 py-16 text-center dark:border-slate-600 dark:from-slate-800/80 dark:to-slate-900/50">
      <div className="relative mb-5">
        <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-slate-100 text-slate-500 shadow-soft dark:bg-slate-700 dark:text-slate-300">
          <Icon className="h-9 w-9" />
        </div>
        <span className="absolute -right-1 -top-1 flex h-7 w-7 items-center justify-center rounded-full bg-indigo-100 text-indigo-600 dark:bg-indigo-900/50 dark:text-indigo-300">
          <Sparkles className="h-3.5 w-3.5" />
        </span>
      </div>
      <h3 className="text-xl font-semibold text-slate-900 dark:text-white">
        {hasFilters ? 'No matching events' : 'No events available'}
      </h3>
      <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-500 dark:text-slate-400">
        {hasFilters
          ? 'Try adjusting your search, filter, or sort options to find what you are looking for.'
          : 'There are no events to display right now. Create a new event or check back later.'}
      </p>
    </div>
  );
}

export default EmptyState;
