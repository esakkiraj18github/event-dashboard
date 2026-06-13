import DashboardControls from '../components/events/DashboardControls.jsx';
import EventList from '../components/events/EventList.jsx';
import PageHeader from '../components/layout/PageHeader.jsx';

function EventsView({
  filteredEvents,
  loading,
  error,
  searchQuery,
  statusFilter,
  locationFilter,
  locations,
  sortField,
  sortDirection,
  onSearchChange,
  onFilterChange,
  onLocationChange,
  onSortFieldChange,
  onSortDirectionToggle,
  onRetry,
  onViewDetails,
  onExport,
}) {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Events"
        description="Browse, search, filter and manage all events in your portfolio."
      />

      <DashboardControls
        searchQuery={searchQuery}
        statusFilter={statusFilter}
        locationFilter={locationFilter}
        locations={locations}
        sortField={sortField}
        sortDirection={sortDirection}
        onSearchChange={onSearchChange}
        onFilterChange={onFilterChange}
        onLocationChange={onLocationChange}
        onSortFieldChange={onSortFieldChange}
        onSortDirectionToggle={onSortDirectionToggle}
        resultCount={filteredEvents.length}
        loading={loading}
        filteredEvents={filteredEvents}
        onExport={onExport}
      />

      <EventList
        events={filteredEvents}
        loading={loading}
        error={error}
        onRetry={onRetry}
        searchQuery={searchQuery}
        statusFilter={statusFilter}
        onViewDetails={onViewDetails}
      />
    </div>
  );
}

export default EventsView;
