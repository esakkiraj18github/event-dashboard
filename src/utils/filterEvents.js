/**
 * Filters events by search text (name) and status.
 *
 * @param {Array} events - Full list of events
 * @param {string} searchQuery - Text typed by the user
 * @param {string} statusFilter - 'all', 'upcoming', or 'completed'
 * @returns {Array} Filtered events
 */
export function filterEvents(events, searchQuery, statusFilter) {
  const normalizedSearch = searchQuery.trim().toLowerCase();
  const normalizedStatus = statusFilter.toLowerCase();

  return events.filter((event) => {
    const matchesName =
      normalizedSearch === '' ||
      event.name.toLowerCase().includes(normalizedSearch);

    const matchesStatus =
      normalizedStatus === 'all' || event.status === normalizedStatus;

    return matchesName && matchesStatus;
  });
}
