import { formatDate } from './formatDate.js';

function escapeCsvValue(value) {
  const stringValue = String(value ?? '');
  if (stringValue.includes(',') || stringValue.includes('"') || stringValue.includes('\n')) {
    return `"${stringValue.replace(/"/g, '""')}"`;
  }
  return stringValue;
}

/**
 * Generates a CSV string from an array of events.
 *
 * @param {Array} events
 * @returns {string}
 */
export function eventsToCsv(events) {
  const headers = ['Event Name', 'Date', 'Location', 'Seats', 'Registrations', 'Status'];
  const rows = events.map((event) => [
    event.name,
    formatDate(event.date),
    event.location,
    event.availableSeats,
    event.registrations,
    event.status === 'upcoming' ? 'Upcoming' : 'Completed',
  ]);

  return [headers, ...rows].map((row) => row.map(escapeCsvValue).join(',')).join('\n');
}

/**
 * Triggers a browser download of events as a CSV file.
 *
 * @param {Array} events
 * @param {string} [filename]
 */
export function downloadEventsCsv(events, filename = 'events-export.csv') {
  const csv = eventsToCsv(events);
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');

  link.href = url;
  link.download = filename;
  link.style.display = 'none';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
