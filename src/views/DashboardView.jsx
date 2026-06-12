import DashboardControls from '../components/events/DashboardControls.jsx';
import DashboardInsights from '../components/events/DashboardInsights.jsx';
import DashboardStats from '../components/events/DashboardStats.jsx';
import EventList from '../components/events/EventList.jsx';
import WelcomeSection from '../components/layout/WelcomeSection.jsx';

function DashboardView({
  stats,
  insights,
  filteredEvents,
  loading,
  error,
  searchQuery,
  statusFilter,
  sortField,
  sortDirection,
  onSearchChange,
  onFilterChange,
  onSortFieldChange,
  onSortDirectionToggle,
  onRetry,
  onViewDetails,
  onExport,
}) {
  const showMetrics = !loading && !error && stats.total > 0;

  return (
    <div className="space-y-6">
      <WelcomeSection />

      {showMetrics && (
        <>
          <DashboardStats stats={stats} />
          <DashboardInsights insights={insights} compact />
        </>
      )}

      <DashboardControls
        searchQuery={searchQuery}
        statusFilter={statusFilter}
        sortField={sortField}
        sortDirection={sortDirection}
        onSearchChange={onSearchChange}
        onFilterChange={onFilterChange}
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

export default DashboardView;
