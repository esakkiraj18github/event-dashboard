import { Armchair, Star, TrendingUp } from 'lucide-react';

function InsightCard({ label, value, icon: Icon, accentClass, subtitle, isText }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-soft transition duration-300 hover:-translate-y-0.5 hover:border-indigo-200/60 hover:shadow-card-hover dark:border-slate-800 dark:bg-slate-900 dark:hover:border-indigo-500/30">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{label}</p>
          <p
            className={`mt-2 font-bold tracking-tight text-slate-900 dark:text-white ${
              isText ? 'text-base leading-snug line-clamp-2' : 'text-2xl'
            }`}
            title={value}
          >
            {value}
          </p>
          {subtitle && (
            <p className="mt-1 text-xs font-medium text-slate-500 dark:text-slate-400">{subtitle}</p>
          )}
        </div>
        <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${accentClass}`}>
          <Icon className="h-5 w-5" />
        </div>
      </div>
    </div>
  );
}

function DashboardInsights({ insights, compact = false }) {
  const cards = [
    {
      label: 'Most Popular Event',
      value: insights.mostPopularEvent,
      icon: Star,
      accentClass: 'bg-amber-100 text-amber-600 dark:bg-amber-900/40 dark:text-amber-300',
      isText: true,
    },
    {
      label: 'Total Available Seats',
      value: insights.totalAvailableSeats.toLocaleString(),
      icon: Armchair,
      accentClass: 'bg-sky-100 text-sky-600 dark:bg-sky-900/40 dark:text-sky-300',
    },
    {
      label: 'Highest Registration Event',
      value: insights.highestRegistrationEvent,
      icon: TrendingUp,
      accentClass: 'bg-rose-100 text-rose-600 dark:bg-rose-900/40 dark:text-rose-300',
      isText: true,
      subtitle: `${insights.highestRegistrationCount.toLocaleString()} registrations`,
    },
  ];

  return (
    <section>
      {!compact && (
        <div className="mb-4">
          <h2 className="text-base font-semibold text-slate-900 dark:text-white">Dashboard Insights</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Key metrics derived from your event portfolio
          </p>
        </div>
      )}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {cards.map((card) => (
          <InsightCard key={card.label} {...card} />
        ))}
      </div>
    </section>
  );
}

export default DashboardInsights;
