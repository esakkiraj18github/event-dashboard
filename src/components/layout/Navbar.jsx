import { CalendarDays } from 'lucide-react';
import { Link } from 'react-router-dom';
import ThemeToggle from '../ui/ThemeToggle.jsx';

function Navbar({ isDark, onToggleTheme }) {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/80 backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/80">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-lg font-semibold text-slate-900 transition hover:text-indigo-600 dark:text-white dark:hover:text-indigo-400"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-600 text-white shadow-soft">
            <CalendarDays className="h-5 w-5" />
          </span>
          <span className="hidden sm:inline">Event Dashboard</span>
        </Link>

        <div className="flex items-center gap-3">
          <Link
            to="/"
            className="rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
          >
            Dashboard
          </Link>
          <ThemeToggle isDark={isDark} onToggle={onToggleTheme} />
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
