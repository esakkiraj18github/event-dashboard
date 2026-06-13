/**
 * Filters events by search text (name and location) and status and location.
 *
 * @param {Array} events - Full list of events
 * @param {string} searchQuery - Text typed by the user (searches name and location)
 * @param {string} statusFilter - 'all', 'upcoming', or 'completed'
 * @param {string} locationFilter - City name or empty string for all
 * @returns {Array} Filtered events
 */
export function filterEvents(events, searchQuery, statusFilter, locationFilter) {
  const normalizedSearch = searchQuery.trim().toLowerCase();
  const normalizedStatus = statusFilter.toLowerCase();

  return events.filter((event) => {
    const eventName = event.name.toLowerCase();
    const eventLocation = event.location.toLowerCase();

    const matchesSearch =
      normalizedSearch === '' ||
      eventName.includes(normalizedSearch) ||
      eventLocation.includes(normalizedSearch);

    const matchesStatus =
      normalizedStatus === 'all' || event.status === normalizedStatus;

    const matchesLocation =
      locationFilter === '' ||
      event.location.toLowerCase().includes(locationFilter.toLowerCase());

    return matchesSearch && matchesStatus && matchesLocation;
  });
}
