import Sidebar from './Sidebar.jsx';
import TopBar from './TopBar.jsx';

function AppShell({
  children,
  activeView,
  onNavigate,
  onExport,
  isDark,
  onToggleTheme,
  sidebarOpen,
  onSidebarOpen,
  onSidebarClose,
}) {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <Sidebar
        activeView={activeView}
        onNavigate={onNavigate}
        onExport={onExport}
        isDark={isDark}
        onToggleTheme={onToggleTheme}
        isOpen={sidebarOpen}
        onClose={onSidebarClose}
      />

      <div className="flex min-h-screen flex-col lg:pl-64">
        <TopBar
          activeView={activeView}
          onMenuClick={onSidebarOpen}
        />
        <main className="flex-1 overflow-x-hidden px-4 py-5 sm:px-6 sm:py-6 lg:px-8 lg:py-8">
          <div className="mx-auto w-full max-w-7xl">{children}</div>
        </main>
      </div>
    </div>
  );
}

export default AppShell;
