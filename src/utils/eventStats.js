import { STATUS_COMPLETED, STATUS_UPCOMING } from '../constants/eventStatus.js';

/**
 * Computes dashboard summary statistics from the full events list.
 * @param {Array} events
 * @returns {{ total: number, upcoming: number, completed: number, totalRegistrations: number }}
 */
export function getEventStats(events) {
  return events.reduce(
    (stats, event) => {
      stats.total += 1;
      stats.totalRegistrations += event.registrations;

      if (event.status === STATUS_UPCOMING) {
        stats.upcoming += 1;
      } else if (event.status === STATUS_COMPLETED) {
        stats.completed += 1;
      }

      return stats;
    },
    { total: 0, upcoming: 0, completed: 0, totalRegistrations: 0 }
  );
}
