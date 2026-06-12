import { Calendar, MapPin, Ticket, Users } from 'lucide-react';
import { STATUS_UPCOMING } from '../../constants/eventStatus.js';
import { formatDate } from '../../utils/formatDate.js';
import { getOccupancyPercentage, getOccupancyTier } from '../../utils/occupancy.js';
import Modal from '../ui/Modal.jsx';
import ProgressBar from '../ui/ProgressBar.jsx';

function DetailRow({ icon: Icon, label, value }) {
  return (
    <div className="flex items-start gap-3 rounded-xl bg-slate-50 px-4 py-3 dark:bg-slate-700/50">
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-indigo-100 text-indigo-600 dark:bg-indigo-900/40 dark:text-indigo-300">
        <Icon className="h-4 w-4" />
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
          {label}
        </p>
        <p className="mt-0.5 text-sm font-semibold text-slate-900 dark:text-white">{value}</p>
      </div>
    </div>
  );
}

function EventDetailsModal({ event, isOpen, onClose }) {
  if (!event) return null;

  const isUpcoming = event.status === STATUS_UPCOMING;
  const occupancyPercent = getOccupancyPercentage(event.registrations, event.availableSeats);
  const occupancyTier = getOccupancyTier(occupancyPercent);

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Event Details" size="lg">
      <div className="space-y-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">{event.name}</h3>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Full event information and occupancy metrics
            </p>
          </div>
          <span
            className={`inline-flex w-fit shrink-0 rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide ${
              isUpcoming
                ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300'
                : 'bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-300'
            }`}
          >
            {isUpcoming ? 'Upcoming' : 'Completed'}
          </span>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <DetailRow icon={Calendar} label="Date" value={formatDate(event.date)} />
          <DetailRow icon={MapPin} label="Location" value={event.location} />
          <DetailRow
            icon={Ticket}
            label="Available Seats"
            value={event.availableSeats.toLocaleString()}
          />
          <DetailRow
            icon={Users}
            label="Registrations"
            value={event.registrations.toLocaleString()}
          />
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-600 dark:bg-slate-800/50">
          <ProgressBar percent={occupancyPercent} tier={occupancyTier} />
          <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
            {occupancyPercent >= 90
              ? 'This event is at or near full capacity.'
              : occupancyPercent >= 70
                ? 'This event is filling up quickly.'
                : 'This event has healthy availability.'}
          </p>
        </div>

        <div className="flex justify-end border-t border-slate-200 pt-4 dark:border-slate-700">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 dark:focus:ring-offset-slate-800"
          >
            Close
          </button>
        </div>
      </div>
    </Modal>
  );
}

export default EventDetailsModal;
