import { STATUS_ALL } from '../../constants/eventStatus.js';
import EmptyState from '../ui/EmptyState.jsx';
import ErrorMessage from '../ui/ErrorMessage.jsx';
import EventCardSkeleton from '../ui/EventCardSkeleton.jsx';
import EventCard from './EventCard.jsx';

const SKELETON_COUNT = 6;

function EventList({
  events,
  loading,
  error,
  onRetry,
  searchQuery,
  statusFilter,
  onViewDetails,
}) {
  if (loading) {
    return (
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: SKELETON_COUNT }, (_, index) => (
          <EventCardSkeleton key={index} />
        ))}
      </div>
    );
  }

  if (error) {
    return <ErrorMessage message={error} onRetry={onRetry} />;
  }

  if (events.length === 0) {
    const hasFilters =
      searchQuery.trim() !== '' || statusFilter !== STATUS_ALL;

    return <EmptyState hasFilters={hasFilters} />;
  }

  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
      {events.map((event, index) => (
        <EventCard
          key={event.id}
          event={event}
          animationDelay={`stagger-${Math.min(index % 4, 3) + 1}`}
          onViewDetails={onViewDetails}
        />
      ))}
    </div>
  );
}

export default EventList;
