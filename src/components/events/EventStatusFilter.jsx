import { FILTER_OPTIONS } from '../../constants/eventStatus.js';

function EventStatusFilter({ value, onChange }) {
  return (
    <div
      className="inline-flex w-full flex-wrap gap-1.5 rounded-xl border border-slate-200 bg-white p-1 shadow-soft dark:border-slate-700 dark:bg-slate-800 sm:w-auto"
      role="group"
      aria-label="Filter events by status"
    >
      {FILTER_OPTIONS.map((option) => {
        const isActive = value === option.value;

        return (
          <button
            key={option.value}
            type="button"
            onClick={() => onChange(option.value)}
            aria-pressed={isActive}
            className={`flex-1 rounded-lg px-3 py-2 text-sm font-medium transition sm:flex-none ${
              isActive
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-700 dark:hover:text-white'
            }`}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}

export default EventStatusFilter;
