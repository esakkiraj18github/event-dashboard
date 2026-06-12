import { CalendarCheck, CalendarClock, CalendarDays, Users } from 'lucide-react';
import StatCard from '../ui/StatCard.jsx';

function DashboardStats({ stats }) {
  const cards = [
    {
      label: 'Total Events',
      value: stats.total.toLocaleString(),
      icon: CalendarDays,
      accentClass: 'bg-indigo-100 text-indigo-600 dark:bg-indigo-900/40 dark:text-indigo-300',
      delayClass: 'stagger-1',
    },
    {
      label: 'Upcoming Events',
      value: stats.upcoming.toLocaleString(),
      icon: CalendarClock,
      accentClass: 'bg-emerald-100 text-emerald-600 dark:bg-emerald-900/40 dark:text-emerald-300',
      delayClass: 'stagger-2',
    },
    {
      label: 'Completed Events',
      value: stats.completed.toLocaleString(),
      icon: CalendarCheck,
      accentClass: 'bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-300',
      delayClass: 'stagger-3',
    },
    {
      label: 'Total Registrations',
      value: stats.totalRegistrations.toLocaleString(),
      icon: Users,
      accentClass: 'bg-violet-100 text-violet-600 dark:bg-violet-900/40 dark:text-violet-300',
      delayClass: 'stagger-4',
    },
  ];

  return (
    <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {cards.map((card) => (
        <StatCard key={card.label} {...card} />
      ))}
    </section>
  );
}

export default DashboardStats;
