import { STATUS_COMPLETED, STATUS_UPCOMING } from '../../constants/eventStatus.js';

function EventStatusChart({ events, compact = false }) {
  const upcoming = events.filter((e) => e.status === STATUS_UPCOMING).length;
  const completed = events.filter((e) => e.status === STATUS_COMPLETED).length;
  const total = upcoming + completed || 1;

  const upcomingPercent = Math.round((upcoming / total) * 100);
  const completedPercent = 100 - upcomingPercent;

  return (
    <section
      className={`rounded-2xl border border-slate-200 bg-white shadow-soft dark:border-slate-800 dark:bg-slate-900 ${
        compact ? 'p-4' : 'p-5 sm:p-6'
      }`}
    >
      <div className={`flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between ${compact ? 'mb-3' : 'mb-5'}`}>
        <div>
          <h2 className="text-sm font-semibold text-slate-900 dark:text-white sm:text-base">
            Event Distribution
          </h2>
          {!compact && (
            <p className="text-xs text-slate-500 dark:text-slate-400 sm:text-sm">
              Upcoming vs completed events
            </p>
          )}
        </div>
        <div className="flex gap-3 text-xs sm:text-sm">
          <span className="inline-flex items-center gap-1.5 text-slate-600 dark:text-slate-300">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            Upcoming ({upcoming})
          </span>
          <span className="inline-flex items-center gap-1.5 text-slate-600 dark:text-slate-300">
            <span className="h-2 w-2 rounded-full bg-slate-400" />
            Completed ({completed})
          </span>
        </div>
      </div>

      <div className={compact ? 'space-y-2' : 'space-y-3'}>
        <div>
          <div className="mb-1 flex justify-between text-[11px] font-medium text-slate-500 dark:text-slate-400 sm:text-xs">
            <span>Upcoming</span>
            <span>{upcomingPercent}%</span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-700">
            <div
              className="h-full rounded-full bg-emerald-500 transition-all duration-700 ease-out"
              style={{ width: `${upcomingPercent}%` }}
            />
          </div>
        </div>
        <div>
          <div className="mb-1 flex justify-between text-[11px] font-medium text-slate-500 dark:text-slate-400 sm:text-xs">
            <span>Completed</span>
            <span>{completedPercent}%</span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-700">
            <div
              className="h-full rounded-full bg-slate-400 transition-all duration-700 ease-out"
              style={{ width: `${completedPercent}%` }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default EventStatusChart;
