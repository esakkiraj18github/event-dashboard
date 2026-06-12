import { Activity, Eye, FilePlus2, RefreshCw } from 'lucide-react';
import { formatActivityTime } from '../../utils/formatActivityTime.js';

const ACTIVITY_ICONS = {
  created: FilePlus2,
  viewed: Eye,
  status_updated: RefreshCw,
};

const ACTIVITY_COLORS = {
  created: 'bg-indigo-100 text-indigo-600 dark:bg-indigo-900/40 dark:text-indigo-300',
  viewed: 'bg-sky-100 text-sky-600 dark:bg-sky-900/40 dark:text-sky-300',
  status_updated: 'bg-violet-100 text-violet-600 dark:bg-violet-900/40 dark:text-violet-300',
};

function RecentActivity({ activities }) {
  return (
    <section className="h-full animate-fade-in-up opacity-0 stagger-2">
      <div className="flex h-full flex-col rounded-xl border border-slate-200 bg-white shadow-soft dark:border-slate-700 dark:bg-slate-800">
        <div className="flex items-center gap-2 border-b border-slate-200 px-5 py-4 dark:border-slate-700 sm:px-6">
          <Activity className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
          <div>
            <h2 className="text-base font-semibold text-slate-900 dark:text-white">Recent Activity</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">Latest actions across your events</p>
          </div>
        </div>

        <ul className="max-h-[280px] flex-1 divide-y divide-slate-100 overflow-y-auto dark:divide-slate-700/80 xl:max-h-none">
          {activities.map((activity) => {
            const Icon = ACTIVITY_ICONS[activity.type] ?? Activity;
            const colorClass = ACTIVITY_COLORS[activity.type] ?? ACTIVITY_COLORS.viewed;

            return (
              <li
                key={activity.id}
                className="flex items-start gap-3 px-5 py-4 transition hover:bg-slate-50 dark:hover:bg-slate-700/30 sm:px-6"
              >
                <div
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${colorClass}`}
                >
                  <Icon className="h-4 w-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm text-slate-800 dark:text-slate-200">{activity.message}</p>
                  <time
                    dateTime={activity.timestamp}
                    className="mt-1 block text-xs text-slate-500 dark:text-slate-400"
                  >
                    {formatActivityTime(activity.timestamp)}
                  </time>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

export default RecentActivity;
