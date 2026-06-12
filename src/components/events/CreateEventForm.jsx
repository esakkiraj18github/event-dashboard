import { useState } from 'react';
import { Plus } from 'lucide-react';
import { STATUS_COMPLETED, STATUS_UPCOMING } from '../../constants/eventStatus.js';

export const INITIAL_FORM = {
  name: '',
  date: '',
  location: '',
  availableSeats: '',
  registrations: '',
  status: STATUS_UPCOMING,
};

export function validateCreateEventForm(form) {
  const errors = {};

  if (!form.name.trim()) errors.name = 'Event name is required';
  if (!form.date) errors.date = 'Event date is required';
  if (!form.location.trim()) errors.location = 'Location is required';

  const seats = Number(form.availableSeats);
  const registrations = Number(form.registrations);

  if (form.availableSeats === '' || Number.isNaN(seats)) {
    errors.availableSeats = 'Available seats is required';
  } else if (seats < 0) {
    errors.availableSeats = 'Seats cannot be negative';
  }

  if (form.registrations === '' || Number.isNaN(registrations)) {
    errors.registrations = 'Registrations is required';
  } else if (registrations < 0) {
    errors.registrations = 'Registrations cannot be negative';
  } else if (!Number.isNaN(seats) && registrations > seats) {
    errors.registrations = 'Registrations cannot exceed available seats';
  }

  return errors;
}

export const inputClassName =
  'w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 shadow-soft transition placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-600 dark:bg-slate-700 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-indigo-400 dark:focus:ring-indigo-400/20';

function FormField({ label, id, error, children }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">
        {label}
      </label>
      {children}
      {error && (
        <p className="mt-1.5 text-xs text-red-600 dark:text-red-400" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

function CreateEventForm({ onSubmit, onCancel, showCancel = true, submitLabel = 'Create Event' }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});

  const handleChange = (field) => (event) => {
    const value = event.target.value;
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const resetForm = () => {
    setForm(INITIAL_FORM);
    setErrors({});
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validateCreateEventForm(form);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    onSubmit({
      name: form.name.trim(),
      date: form.date,
      location: form.location.trim(),
      availableSeats: Number(form.availableSeats),
      registrations: Number(form.registrations),
      status: form.status,
    });
    resetForm();
  };

  const handleCancel = () => {
    resetForm();
    onCancel?.();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      <FormField label="Event Name" id="event-name" error={errors.name}>
        <input
          id="event-name"
          type="text"
          value={form.name}
          onChange={handleChange('name')}
          placeholder="e.g. React Summit 2027"
          className={inputClassName}
        />
      </FormField>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <FormField label="Event Date" id="event-date" error={errors.date}>
          <input
            id="event-date"
            type="date"
            value={form.date}
            onChange={handleChange('date')}
            className={inputClassName}
          />
        </FormField>

        <FormField label="Status" id="event-status" error={errors.status}>
          <select
            id="event-status"
            value={form.status}
            onChange={handleChange('status')}
            className={inputClassName}
          >
            <option value={STATUS_UPCOMING}>Upcoming</option>
            <option value={STATUS_COMPLETED}>Completed</option>
          </select>
        </FormField>
      </div>

      <FormField label="Location" id="event-location" error={errors.location}>
        <input
          id="event-location"
          type="text"
          value={form.location}
          onChange={handleChange('location')}
          placeholder="e.g. Convention Center, Mumbai"
          className={inputClassName}
        />
      </FormField>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <FormField label="Available Seats" id="event-seats" error={errors.availableSeats}>
          <input
            id="event-seats"
            type="number"
            min="0"
            value={form.availableSeats}
            onChange={handleChange('availableSeats')}
            placeholder="0"
            className={inputClassName}
          />
        </FormField>

        <FormField label="Registrations" id="event-registrations" error={errors.registrations}>
          <input
            id="event-registrations"
            type="number"
            min="0"
            value={form.registrations}
            onChange={handleChange('registrations')}
            placeholder="0"
            className={inputClassName}
          />
        </FormField>
      </div>

      <div className="flex flex-col-reverse gap-3 border-t border-slate-200 pt-5 dark:border-slate-700 sm:flex-row sm:justify-end">
        {showCancel && (
          <button
            type="button"
            onClick={handleCancel}
            className="rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50 dark:border-slate-600 dark:bg-slate-700 dark:text-slate-200 dark:hover:bg-slate-600"
          >
            Cancel
          </button>
        )}
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-soft transition hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 dark:focus:ring-offset-slate-900"
        >
          <Plus className="h-4 w-4" />
          {submitLabel}
        </button>
      </div>
    </form>
  );
}

export default CreateEventForm;
