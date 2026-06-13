/**
 * Extracts unique locations from events.
 * Used for populating location filter options.
 *
 * @param {Array} events - List of events
 * @returns {Array} Sorted array of unique locations
 */
export function getLocations(events) {
  const locations = new Set();

  events.forEach((event) => {
    if (event.location) {
      // Extract city from location (last part after comma)
      const city = event.location.split(',').pop().trim();
      locations.add(city);
    }
  });

  return Array.from(locations).sort();
}
