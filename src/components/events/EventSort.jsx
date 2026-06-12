import { ArrowDownAZ, ArrowUpDown } from 'lucide-react';
import {
  SORT_DIRECTION_ASC,
  SORT_DIRECTION_DESC,
  SORT_OPTIONS,
} from '../../utils/sortEvents.js';

function EventSort({ sortField, sortDirection, onSortFieldChange, onSortDirectionToggle }) {
  return (
    <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row sm:items-center">
      <div className="relative w-full sm:w-auto">
        <ArrowUpDown
          className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
          aria-hidden="true"
        />
        <select
          value={sortField}
          onChange={(e) => onSortFieldChange(e.target.value)}
          aria-label="Sort events by"
          className="w-full appearance-none rounded-xl border border-slate-200 bg-white py-2 pl-9 pr-8 text-sm font-medium text-slate-700 shadow-soft transition focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:focus:border-indigo-400 dark:focus:ring-indigo-400/20 sm:min-w-[160px]"
        >
          {SORT_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      <button
        type="button"
        onClick={onSortDirectionToggle}
        aria-label={`Sort ${sortDirection === SORT_DIRECTION_ASC ? 'ascending' : 'descending'}. Click to toggle.`}
        className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 shadow-soft transition hover:border-indigo-200 hover:bg-slate-50 hover:text-indigo-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-indigo-500/40 dark:hover:bg-slate-700 dark:hover:text-indigo-400 sm:w-auto"
      >
        <ArrowDownAZ
          className={`h-4 w-4 transition-transform ${sortDirection === SORT_DIRECTION_DESC ? 'rotate-180' : ''}`}
        />
        {sortDirection === SORT_DIRECTION_ASC ? 'Ascending' : 'Descending'}
      </button>
    </div>
  );
}

export default EventSort;
