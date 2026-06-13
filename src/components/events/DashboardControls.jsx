import { Download } from 'lucide-react';
import EventSearch from './EventSearch.jsx';
import EventSort from './EventSort.jsx';
import EventStatusFilter from './EventStatusFilter.jsx';
import EventLocationFilter from './EventLocationFilter.jsx';

function DashboardControls({
  searchQuery,
  statusFilter,
  locationFilter,
  locations,
  sortField,
  sortDirection,
  onSearchChange,
  onFilterChange,
  onLocationChange,
  onSortFieldChange,
  onSortDirectionToggle,
  resultCount,
  loading,
  onExport,
}) {
  return (
    <section className="space-y-3">
      <div className="rounded-2xl border border-slate-200 bg-white p-3 shadow-soft dark:border-slate-800 dark:bg-slate-900 sm:p-4">
        <div className="flex flex-col gap-3 xl:flex-row xl:items-center">
          <div className="min-w-0 flex-1 xl:max-w-sm">
            <EventSearch value={searchQuery} onChange={onSearchChange} />
          </div>

          <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center xl:justify-end">
            <EventStatusFilter value={statusFilter} onChange={onFilterChange} />
            <EventLocationFilter
              locations={locations}
              value={locationFilter}
              onChange={onLocationChange}
            />
            <EventSort
              sortField={sortField}
              sortDirection={sortDirection}
              onSortFieldChange={onSortFieldChange}
              onSortDirectionToggle={onSortDirectionToggle}
            />
            <button
              type="button"
              onClick={onExport}
              disabled={loading || resultCount === 0}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 shadow-soft transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-600 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-indigo-500/40 dark:hover:bg-indigo-900/20 dark:hover:text-indigo-400 sm:w-auto"
            >
              <Download className="h-4 w-4" />
              Export CSV
            </button>
          </div>
        </div>
      </div>

      <p className="text-sm text-slate-500 dark:text-slate-400">
        {loading ? (
          'Loading events...'
        ) : (
          <>
            Showing{' '}
            <span className="font-semibold text-slate-700 dark:text-slate-200">{resultCount}</span>{' '}
            {resultCount === 1 ? 'event' : 'events'}
          </>
        )}
      </p>
    </section>
  );
}

export default DashboardControls;
