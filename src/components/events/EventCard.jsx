import { Calendar, Eye, MapPin, Ticket, Users } from 'lucide-react';
import { STATUS_UPCOMING } from '../../constants/eventStatus.js';
import { formatDate } from '../../utils/formatDate.js';
import {
  getOccupancyPercentage,
  getOccupancyStyles,
  getOccupancyTier,
} from '../../utils/occupancy.js';
import ProgressBar from '../ui/ProgressBar.jsx';

function EventCard({ event, animationDelay = '', onViewDetails }) {
  const isUpcoming = event.status === STATUS_UPCOMING;
  const occupancyPercent = getOccupancyPercentage(event.registrations, event.availableSeats);
  const occupancyTier = getOccupancyTier(occupancyPercent);
  const occupancyStyles = getOccupancyStyles(occupancyTier);

  return (
    <article
      className={`group animate-fade-in-up opacity-0 flex flex-col h-full rounded-2xl border border-slate-200 bg-white p-5 shadow-soft transition duration-300 hover:-translate-y-1 hover:border-indigo-200/80 hover:shadow-card-hover dark:border-slate-800 dark:bg-slate-900 dark:hover:border-indigo-500/40 ${animationDelay}`}
    >
      <div className="min-h-[80px] flex items-start justify-between gap-3">
        <h3 className="text-base font-semibold leading-snug text-slate-900 transition group-hover:text-indigo-600 dark:text-white dark:group-hover:text-indigo-400 sm:text-lg">
          {event.name}
        </h3>
        <span
          className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide ${
            isUpcoming
              ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300'
              : 'bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-300'
          }`}
        >
          {isUpcoming ? 'Upcoming' : 'Completed'}
        </span>
      </div>

      <div className="mb-5 space-y-2 text-sm text-slate-600 dark:text-slate-400">
        <div className="flex items-center gap-2.5">
          <Calendar className="h-4 w-4 shrink-0 text-indigo-500 dark:text-indigo-400" />
          <span>{formatDate(event.date)}</span>
        </div>
        <div className="flex items-start gap-2.5">
          <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-indigo-500 dark:text-indigo-400" />
          <span className="line-clamp-2 leading-relaxed">{event.location}</span>
        </div>
      </div>

      <div className="mb-5 grid grid-cols-2 gap-3">
        <div className="rounded-xl bg-slate-50 px-3 py-3 transition group-hover:bg-slate-100/80 dark:bg-slate-800/80 dark:group-hover:bg-slate-800">
          <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
            <Users className="h-3.5 w-3.5" />
            Registrations
          </div>
          <p className="mt-1 text-lg font-bold text-slate-900 dark:text-white">
            {event.registrations.toLocaleString()}
          </p>
        </div>
        <div className="rounded-xl bg-slate-50 px-3 py-3 transition group-hover:bg-slate-100/80 dark:bg-slate-800/80 dark:group-hover:bg-slate-800">
          <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
            <Ticket className="h-3.5 w-3.5" />
            Seats
          </div>
          <p className="mt-1 text-lg font-bold text-slate-900 dark:text-white">
            {event.availableSeats.toLocaleString()}
          </p>
        </div>
      </div>

      <div className="mb-5">
        <div className="mb-2 flex items-center justify-between">
          <span className="text-xs font-medium text-slate-500 dark:text-slate-400">Fill rate</span>
          <span
            className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${occupancyStyles.badge}`}
          >
            {occupancyPercent}%
          </span>
        </div>
        <ProgressBar percent={occupancyPercent} tier={occupancyTier} showLabel={false} size="sm" />
      </div>

      <button
        type="button"
        onClick={() => onViewDetails(event)}
        className="mt-auto pt-2 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-indigo-500/40 dark:hover:bg-indigo-900/20 dark:hover:text-indigo-400"
      >
        <Eye className="h-4 w-4" />
        View Details
      </button>
    </article>
  );
}

export default EventCard;
