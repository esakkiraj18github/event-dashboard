import { Activity, Download, Eye, FilePlus2, RefreshCw } from 'lucide-react';
import PageHeader from '../components/layout/PageHeader.jsx';
import { formatActivityTime } from '../utils/formatActivityTime.js';

const ACTIVITY_CONFIG = {
  created: {
    label: 'Event Created',
    icon: FilePlus2,
    color: 'bg-indigo-100 text-indigo-600 dark:bg-indigo-900/40 dark:text-indigo-300',
    border: 'border-indigo-200 dark:border-indigo-800/50',
  },
  viewed: {
    label: 'Event Viewed',
    icon: Eye,
    color: 'bg-sky-100 text-sky-600 dark:bg-sky-900/40 dark:text-sky-300',
    border: 'border-sky-200 dark:border-sky-800/50',
  },
  exported: {
    label: 'Export Generated',
    icon: Download,
    color: 'bg-emerald-100 text-emerald-600 dark:bg-emerald-900/40 dark:text-emerald-300',
    border: 'border-emerald-200 dark:border-emerald-800/50',
  },
  status_updated: {
    label: 'Status Updated',
    icon: RefreshCw,
    color: 'bg-violet-100 text-violet-600 dark:bg-violet-900/40 dark:text-violet-300',
    border: 'border-violet-200 dark:border-violet-800/50',
  },
};

function ActivityView({ activities }) {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Activity"
        description="A chronological log of event actions across your workspace."
      />

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {Object.entries(ACTIVITY_CONFIG).map(([type, config]) => {
          const count = activities.filter((a) => a.type === type).length;
          const Icon = config.icon;
          return (
            <div
              key={type}
              className="rounded-xl border border-slate-200 bg-white p-4 shadow-soft dark:border-slate-800 dark:bg-slate-900"
            >
              <div className={`mb-2 inline-flex rounded-lg p-2 ${config.color}`}>
                <Icon className="h-4 w-4" />
              </div>
              <p className="text-2xl font-bold text-slate-900 dark:text-white">{count}</p>
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">{config.label}</p>
            </div>
          );
        })}
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white shadow-soft dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center gap-2 border-b border-slate-200 px-5 py-4 dark:border-slate-800 sm:px-6">
          <Activity className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
          <h2 className="text-base font-semibold text-slate-900 dark:text-white">Activity Timeline</h2>
        </div>

        <ul className="divide-y divide-slate-100 dark:divide-slate-800">
          {activities.map((activity) => {
            const config = ACTIVITY_CONFIG[activity.type] ?? ACTIVITY_CONFIG.viewed;
            const Icon = config.icon;

            return (
              <li
                key={activity.id}
                className="flex items-start gap-4 px-5 py-4 transition hover:bg-slate-50 dark:hover:bg-slate-800/50 sm:px-6"
              >
                <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${config.color}`}>
                  <Icon className="h-4 w-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                    {config.label}
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-slate-800 dark:text-slate-200">
                    {activity.message}
                  </p>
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
    </div>
  );
}

export default ActivityView;
