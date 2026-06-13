import { useCallback, useEffect, useMemo, useState } from 'react';
import EventDetailsModal from '../components/events/EventDetailsModal.jsx';
import AppShell from '../components/layout/AppShell.jsx';
import Toast from '../components/ui/Toast.jsx';
import {
  VIEW_ACTIVITY,
  VIEW_CREATE,
  VIEW_DASHBOARD,
  VIEW_EVENTS,
  VIEW_INSIGHTS,
} from '../constants/views.js';
import { useEvents } from '../hooks/useEvents.js';
import { downloadEventsCsv } from '../utils/exportEvents.js';
import { getEventInsights } from '../utils/eventInsights.js';
import { getEventStats } from '../utils/eventStats.js';
import { getLocations } from '../utils/getLocations.js';
import ActivityView from '../views/ActivityView.jsx';
import CreateEventView from '../views/CreateEventView.jsx';
import DashboardView from '../views/DashboardView.jsx';
import EventsView from '../views/EventsView.jsx';
import InsightsView from '../views/InsightsView.jsx';

function EventDashboard({ isDark, onToggleTheme }) {
  const {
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
    refetch,
  } = useEvents();

  const [activeView, setActiveView] = useState(VIEW_DASHBOARD);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [toastMessage, setToastMessage] = useState('');

  const stats = useMemo(() => getEventStats(events), [events]);
  const insights = useMemo(() => getEventInsights(events), [events]);
  const locations = useMemo(() => getLocations(events), [events]);

  const sharedListProps = {
    filteredEvents,
    loading,
    error,
    searchQuery,
    statusFilter,
    locationFilter,
    locations,
    sortField,
    sortDirection,
    onSearchChange: setSearchQuery,
    onFilterChange: setStatusFilter,
    onLocationChange: setLocationFilter,
    onSortFieldChange: setSortField,
    onSortDirectionToggle: toggleSortDirection,
    onRetry: refetch,
    onViewDetails: (event) => {
      setSelectedEvent(event);
      logEventViewed(event);
    },
  };

  const handleExport = useCallback(() => {
    if (loading || filteredEvents.length === 0) {
      setToastMessage('No events available to export.');
      return;
    }

    const dateStamp = new Date().toISOString().slice(0, 10);
    downloadEventsCsv(filteredEvents, `events-export-${dateStamp}.csv`);
    logExportGenerated(filteredEvents.length);
    setToastMessage(`Exported ${filteredEvents.length} events to CSV.`);
  }, [filteredEvents, loading, logExportGenerated]);

  const handleCreateEvent = useCallback(
    (eventData) => {
      addEvent(eventData);
      setToastMessage(`"${eventData.name}" created successfully.`);
      setActiveView(VIEW_DASHBOARD);
    },
    [addEvent]
  );

  useEffect(() => {
    if (!toastMessage) return undefined;
    const timer = setTimeout(() => setToastMessage(''), 4000);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  const renderView = () => {
    switch (activeView) {
      case VIEW_CREATE:
        return (
          <CreateEventView
            onCreate={handleCreateEvent}
            onCancel={() => setActiveView(VIEW_DASHBOARD)}
          />
        );
      case VIEW_EVENTS:
        return <EventsView {...sharedListProps} onExport={handleExport} />;
      case VIEW_INSIGHTS:
        return <InsightsView insights={insights} events={events} loading={loading} />;
      case VIEW_ACTIVITY:
        return <ActivityView activities={activities} />;
      case VIEW_DASHBOARD:
      default:
        return (
          <DashboardView
            stats={stats}
            insights={insights}
            onExport={handleExport}
            {...sharedListProps}
          />
        );
    }
  };

  return (
    <AppShell
      activeView={activeView}
      onNavigate={setActiveView}
      onExport={handleExport}
      isDark={isDark}
      onToggleTheme={onToggleTheme}
      sidebarOpen={sidebarOpen}
      onSidebarOpen={() => setSidebarOpen(true)}
      onSidebarClose={() => setSidebarOpen(false)}
    >
      {renderView()}

      <EventDetailsModal
        event={selectedEvent}
        isOpen={Boolean(selectedEvent)}
        onClose={() => setSelectedEvent(null)}
      />

      <Toast message={toastMessage} onClose={() => setToastMessage('')} />
    </AppShell>
  );
}

export default EventDashboard;
