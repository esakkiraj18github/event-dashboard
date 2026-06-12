import { Armchair, BarChart3, Star, TrendingUp } from 'lucide-react';
import EventStatusChart from '../components/events/EventStatusChart.jsx';
import PageHeader from '../components/layout/PageHeader.jsx';
import StatCard from '../components/ui/StatCard.jsx';

function InsightsView({ insights, events, loading }) {
  const cards = [
    {
      label: 'Most Popular Event',
      value: insights.mostPopularEvent,
      icon: Star,
      accentClass: 'bg-amber-100 text-amber-600 dark:bg-amber-900/40 dark:text-amber-300',
      isText: true,
    },
    {
      label: 'Highest Registration Event',
      value: insights.highestRegistrationEvent,
      icon: TrendingUp,
      accentClass: 'bg-rose-100 text-rose-600 dark:bg-rose-900/40 dark:text-rose-300',
      isText: true,
      subtitle: `${insights.highestRegistrationCount.toLocaleString()} registrations`,
    },
    {
      label: 'Average Occupancy',
      value: `${insights.averageOccupancy}%`,
      icon: BarChart3,
      accentClass: 'bg-indigo-100 text-indigo-600 dark:bg-indigo-900/40 dark:text-indigo-300',
    },
    {
      label: 'Total Available Seats',
      value: insights.totalAvailableSeats.toLocaleString(),
      icon: Armchair,
      accentClass: 'bg-sky-100 text-sky-600 dark:bg-sky-900/40 dark:text-sky-300',
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Insights"
        description="Deep analytics on popularity, registrations, occupancy and event distribution."
      />

      {!loading && events.length > 0 && (
        <>
          <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {cards.map((card, index) => (
              <div
                key={card.label}
                className={`rounded-2xl border border-slate-200 bg-white p-5 shadow-soft transition duration-300 hover:-translate-y-0.5 hover:shadow-card-hover dark:border-slate-800 dark:bg-slate-900 stagger-${(index % 4) + 1}`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{card.label}</p>
                    <p
                      className={`mt-2 font-bold tracking-tight text-slate-900 dark:text-white ${
                        card.isText ? 'text-base leading-snug line-clamp-2' : 'text-2xl'
                      }`}
                      title={card.value}
                    >
                      {card.value}
                    </p>
                    {card.subtitle && (
                      <p className="mt-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                        {card.subtitle}
                      </p>
                    )}
                  </div>
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${card.accentClass}`}
                  >
                    <card.icon className="h-5 w-5" />
                  </div>
                </div>
              </div>
            ))}
          </section>

          <section className="grid grid-cols-1 gap-4 lg:grid-cols-3">
            <StatCard
              icon={BarChart3}
              label="Near Full Capacity"
              value={insights.fullCapacityEvents.toLocaleString()}
              accentClass="bg-red-100 text-red-600 dark:bg-red-900/40 dark:text-red-300"
            />
            <StatCard
              icon={Armchair}
              label="Healthy Availability"
              value={insights.healthyEvents.toLocaleString()}
              accentClass="bg-emerald-100 text-emerald-600 dark:bg-emerald-900/40 dark:text-emerald-300"
            />
            <StatCard
              icon={TrendingUp}
              label="Upcoming vs Completed"
              value={`${insights.upcomingCount} / ${insights.completedCount}`}
              accentClass="bg-violet-100 text-violet-600 dark:bg-violet-900/40 dark:text-violet-300"
            />
          </section>

          <EventStatusChart events={events} compact />
        </>
      )}

      {!loading && events.length === 0 && (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center dark:border-slate-700 dark:bg-slate-900">
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Insights will appear once events are loaded.
          </p>
        </div>
      )}
    </div>
  );
}

export default InsightsView;
