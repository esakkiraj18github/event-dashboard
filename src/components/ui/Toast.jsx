import { CheckCircle2, X } from 'lucide-react';

function Toast({ message, onClose }) {
  if (!message) return null;

  return (
    <div
      className="animate-toast-in fixed bottom-4 left-4 right-4 z-[110] mx-auto flex max-w-md items-start gap-3 rounded-xl border border-emerald-200 bg-white px-4 py-3 shadow-card dark:border-emerald-800/50 dark:bg-slate-800 sm:left-auto sm:right-6"
      role="status"
      aria-live="polite"
    >
      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
      <p className="flex-1 text-sm font-medium text-slate-800 dark:text-slate-100">{message}</p>
      <button
        type="button"
        onClick={onClose}
        aria-label="Dismiss notification"
        className="shrink-0 rounded-md p-1 text-slate-400 transition hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-slate-700 dark:hover:text-slate-200"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}

export default Toast;
