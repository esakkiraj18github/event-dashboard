import mockEvents from './mockEvents.js';

/** Simulated network delay in milliseconds */
const API_DELAY_MS = 700;

/**
 * Fetches all events from the mock API.
 * Uses a Promise and setTimeout to mimic real network behaviour.
 *
 * @param {Object} [options]
 * @param {boolean} [options.simulateError=false] - Set true to test the error state
 * @returns {Promise<Array>} Resolves with the events array
 */
export function getEvents({ simulateError = false } = {}) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (simulateError) {
        reject(new Error('Failed to load events. Please try again.'));
        return;
      }

      resolve([...mockEvents]);
    }, API_DELAY_MS);
  });
}
