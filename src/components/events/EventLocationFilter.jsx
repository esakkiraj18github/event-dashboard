import { MapPin } from 'lucide-react';

function EventLocationFilter({ locations, value, onChange }) {
  if (locations.length === 0) {
    return null;
  }

  return (
    <div className="relative inline-flex items-center">
      <MapPin className="pointer-events-none absolute left-3 h-4 w-4 text-slate-500 dark:text-slate-400" />
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-label="Filter events by location"
        className="rounded-xl border border-slate-200 bg-white pl-10 pr-3 py-2.5 text-sm font-medium text-slate-700 shadow-soft transition hover:border-indigo-200 hover:bg-indigo-50 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:placeholder:text-slate-400 dark:hover:border-indigo-500/40 dark:hover:bg-indigo-900/20 dark:focus:border-indigo-400 dark:focus:ring-indigo-400/20 appearance-none"
      >
        <option value="" className="dark:bg-slate-800 dark:text-white">
          All Locations
        </option>
        {locations.map((location) => (
          <option key={location} value={location} className="dark:bg-slate-800 dark:text-white">
            {location}
          </option>
        ))}
      </select>
    </div>
  );
}

export default EventLocationFilter;
