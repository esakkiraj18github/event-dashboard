import CreateEventForm from '../components/events/CreateEventForm.jsx';
import PageHeader from '../components/layout/PageHeader.jsx';

function CreateEventView({ onCreate, onCancel }) {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Create Event"
        description="Add a new event with validated details. Registrations cannot exceed available seats."
      />

      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-soft dark:border-slate-800 dark:bg-slate-900 sm:p-6 lg:max-w-2xl">
        <CreateEventForm onSubmit={onCreate} onCancel={onCancel} />
      </div>
    </div>
  );
}

export default CreateEventView;
