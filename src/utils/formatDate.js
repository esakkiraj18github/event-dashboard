/**
 * Formats an ISO date string for display.
 * @param {string} dateString - e.g. "2026-07-18"
 * @returns {string} e.g. "Jul 18, 2026"
 */
export function formatDate(dateString) {
  const date = new Date(`${dateString}T00:00:00`);

  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(date);
}
