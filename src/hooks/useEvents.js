import { useCallback, useEffect, useMemo, useState } from 'react';
import { getEvents } from '../api/eventApi.js';
import { INITIAL_ACTIVITIES } from '../data/mockActivity.js';
import { STATUS_ALL } from '../constants/eventStatus.js';
import { filterEvents } from '../utils/filterEvents.js';
import {
  SORT_DIRECTION_ASC,
  SORT_FIELD_DATE,
  sortEvents,
} from '../utils/sortEvents.js';

let activityIdCounter = INITIAL_ACTIVITIES.length + 1;

function createActivity(type, message) {
  return {
    id: `act-${activityIdCounter++}`,
    type,
    message,
    timestamp: new Date().toISOString(),
  };
}

export function useEvents() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState(STATUS_ALL);
  const [locationFilter, setLocationFilter] = useState('');
  const [sortField, setSortField] = useState(SORT_FIELD_DATE);
  const [sortDirection, setSortDirection] = useState(SORT_DIRECTION_ASC);
  const [activities, setActivities] = useState(INITIAL_ACTIVITIES);

  const fetchEvents = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const data = await getEvents();
      setEvents(data);
    } catch (err) {
      setError(err.message || 'Something went wrong while loading events.');
      setEvents([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchEvents();
  }, [fetchEvents]);

  const filteredEvents = useMemo(() => {
    const filtered = filterEvents(events, searchQuery, statusFilter, locationFilter);
    return sortEvents(filtered, sortField, sortDirection);
  }, [events, searchQuery, statusFilter, locationFilter, sortField, sortDirection]);

  const addEvent = useCallback((eventData) => {
    setEvents((prev) => {
      const nextId = prev.reduce((max, event) => Math.max(max, event.id), 0) + 1;
      return [...prev, { ...eventData, id: nextId }];
    });

    setActivities((prev) => [
      createActivity('created', `${eventData.name} event created`),
      ...prev.slice(0, 19),
    ]);
  }, []);

  const logEventViewed = useCallback((event) => {
    setActivities((prev) => [
      createActivity('viewed', `${event.name} details viewed`),
      ...prev.slice(0, 19),
    ]);
  }, []);

  const logExportGenerated = useCallback((count) => {
    setActivities((prev) => [
      createActivity('exported', `CSV export generated (${count} events)`),
      ...prev.slice(0, 19),
    ]);
  }, []);

  const toggleSortDirection = useCallback(() => {
    setSortDirection((current) => (current === SORT_DIRECTION_ASC ? 'desc' : SORT_DIRECTION_ASC));
  }, []);

  return {
    events,
    filteredEvents,
    loading,
    error,
    searchQuery,
    statusFilter,
    locationFilter,
    sortField,
    sortDirection,
    activities,
    setSearchQuery,
    setStatusFilter,
    setLocationFilter,
    setSortField,
    toggleSortDirection,
    addEvent,
    logEventViewed,
    logExportGenerated,
    refetch: fetchEvents,
  };
}
