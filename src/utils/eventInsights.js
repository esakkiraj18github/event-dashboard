import { getOccupancyPercentage } from './occupancy.js';
import { STATUS_COMPLETED, STATUS_UPCOMING } from '../constants/eventStatus.js';

/**
 * Computes dashboard insight metrics from the full events list.
 */
export function getEventInsights(events) {
  if (!events.length) {
    return {
      mostPopularEvent: '—',
      totalAvailableSeats: 0,
      highestRegistrationEvent: '—',
      highestRegistrationCount: 0,
      averageOccupancy: 0,
      fullCapacityEvents: 0,
      healthyEvents: 0,
      upcomingCount: 0,
      completedCount: 0,
    };
  }

  let mostPopular = events[0];
  let highestReg = events[0];
  let totalSeats = 0;
  let occupancySum = 0;
  let fullCapacityEvents = 0;
  let healthyEvents = 0;
  let upcomingCount = 0;
  let completedCount = 0;

  for (const event of events) {
    totalSeats += event.availableSeats;

    const popularScore = event.registrations + event.availableSeats;
    const currentPopularScore = mostPopular.registrations + mostPopular.availableSeats;
    if (popularScore > currentPopularScore) {
      mostPopular = event;
    }

    if (event.registrations > highestReg.registrations) {
      highestReg = event;
    }

    const occupancy = getOccupancyPercentage(event.registrations, event.availableSeats);
    occupancySum += occupancy;
    if (occupancy >= 90) fullCapacityEvents += 1;
    if (occupancy < 70) healthyEvents += 1;

    if (event.status === STATUS_UPCOMING) upcomingCount += 1;
    if (event.status === STATUS_COMPLETED) completedCount += 1;
  }

  return {
    mostPopularEvent: mostPopular.name,
    totalAvailableSeats: totalSeats,
    highestRegistrationEvent: highestReg.name,
    highestRegistrationCount: highestReg.registrations,
    averageOccupancy: Math.round(occupancySum / events.length),
    fullCapacityEvents,
    healthyEvents,
    upcomingCount,
    completedCount,
  };
}
