/**
 * Calculates occupancy percentage for an event.
 * Uses registrations / availableSeats, capped at 100%.
 * When availableSeats is 0, returns 100% if there are registrations.
 *
 * @param {number} registrations
 * @param {number} availableSeats
 * @returns {number} 0–100
 */
export function getOccupancyPercentage(registrations, availableSeats) {
  if (availableSeats <= 0) {
    return registrations > 0 ? 100 : 0;
  }
  return Math.min(100, Math.round((registrations / availableSeats) * 100));
}

/**
 * Returns a color tier for occupancy indicators.
 * @param {number} percent
 * @returns {'green' | 'yellow' | 'red'}
 */
export function getOccupancyTier(percent) {
  if (percent >= 90) return 'red';
  if (percent >= 70) return 'yellow';
  return 'green';
}

const TIER_STYLES = {
  green: {
    bar: 'bg-emerald-500',
    text: 'text-emerald-600 dark:text-emerald-400',
    badge: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300',
  },
  yellow: {
    bar: 'bg-amber-500',
    text: 'text-amber-600 dark:text-amber-400',
    badge: 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300',
  },
  red: {
    bar: 'bg-red-500',
    text: 'text-red-600 dark:text-red-400',
    badge: 'bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300',
  },
};

export function getOccupancyStyles(tier) {
  return TIER_STYLES[tier] ?? TIER_STYLES.green;
}
