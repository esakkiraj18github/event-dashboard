export const SORT_FIELD_NAME = 'name';
export const SORT_FIELD_DATE = 'date';
export const SORT_FIELD_REGISTRATIONS = 'registrations';

export const SORT_DIRECTION_ASC = 'asc';
export const SORT_DIRECTION_DESC = 'desc';

export const SORT_OPTIONS = [
  { value: SORT_FIELD_NAME, label: 'Event Name' },
  { value: SORT_FIELD_DATE, label: 'Event Date' },
  { value: SORT_FIELD_REGISTRATIONS, label: 'Registrations' },
];

/**
 * Sorts events by field and direction. Returns a new array.
 *
 * @param {Array} events
 * @param {string} field - 'name' | 'date' | 'registrations'
 * @param {string} direction - 'asc' | 'desc'
 * @returns {Array}
 */
export function sortEvents(events, field, direction) {
  const multiplier = direction === SORT_DIRECTION_ASC ? 1 : -1;

  return [...events].sort((a, b) => {
    let comparison = 0;

    if (field === SORT_FIELD_NAME) {
      comparison = a.name.localeCompare(b.name, undefined, { sensitivity: 'base' });
    } else if (field === SORT_FIELD_DATE) {
      comparison = new Date(`${a.date}T00:00:00`) - new Date(`${b.date}T00:00:00`);
    } else if (field === SORT_FIELD_REGISTRATIONS) {
      comparison = a.registrations - b.registrations;
    }

    return comparison * multiplier;
  });
}
