import {
  Activity,
  BarChart3,
  CalendarDays,
  Download,
  LayoutDashboard,
  PlusCircle,
  X,
} from 'lucide-react';
import {
  VIEW_ACTIVITY,
  VIEW_CREATE,
  VIEW_DASHBOARD,
  VIEW_EVENTS,
  VIEW_INSIGHTS,
} from '../../constants/views.js';
import ThemeToggle from '../ui/ThemeToggle.jsx';

const NAV_ITEMS = [
  { id: VIEW_DASHBOARD, label: 'Dashboard', icon: LayoutDashboard },
  { id: VIEW_CREATE, label: 'Create Event', icon: PlusCircle },
  { id: VIEW_EVENTS, label: 'Events', icon: CalendarDays },
  { id: VIEW_INSIGHTS, label: 'Insights', icon: BarChart3 },
  { id: VIEW_ACTIVITY, label: 'Activity', icon: Activity },
  { id: 'export', label: 'Export', icon: Download, isAction: true },
];

function Sidebar({ activeView, onNavigate, onExport, isDark, onToggleTheme, isOpen, onClose }) {
  const handleItemClick = (item) => {
    if (item.isAction) {
      onExport();
    } else {
      onNavigate(item.id);
    }
    onClose?.();
  };

  const sidebarContent = (
    <>
      <div className="flex h-16 items-center justify-between border-b border-slate-200 px-5 dark:border-slate-800">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white shadow-soft">
            <CalendarDays className="h-5 w-5" />
          </span>
          <div>
            <p className="text-sm font-bold tracking-tight text-slate-900 dark:text-white">EventSphere</p>
            <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">Control Hub</p>
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 lg:hidden dark:text-slate-400 dark:hover:bg-slate-800"
          aria-label="Close sidebar"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4" aria-label="Main navigation">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = !item.isAction && activeView === item.id;

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleItemClick(item)}
              className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                isActive
                  ? 'bg-indigo-600 text-white shadow-soft'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white'
              }`}
            >
              <Icon className="h-4 w-4 shrink-0" />
              {item.label}
            </button>
          );
        })}
      </nav>

      <div className="border-t border-slate-200 p-4 dark:border-slate-800">
        <div className="flex items-center justify-between rounded-xl bg-slate-50 px-3 py-2.5 dark:bg-slate-800/80">
          <span className="text-xs font-medium text-slate-500 dark:text-slate-400">Theme</span>
          <ThemeToggle isDark={isDark} onToggle={onToggleTheme} />
        </div>
      </div>
    </>
  );

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-900/50 backdrop-blur-sm lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-slate-200 bg-white transition-transform duration-300 dark:border-slate-800 dark:bg-slate-900 lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {sidebarContent}
      </aside>
    </>
  );
}

export default Sidebar;
