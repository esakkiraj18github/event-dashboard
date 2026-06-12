import { Routes, Route } from 'react-router-dom';
import { useTheme } from './hooks/useTheme.js';
import EventDashboard from './pages/EventDashboard.jsx';

function App() {
  const { isDark, toggleTheme } = useTheme();

  return (
    <Routes>
      <Route
        path="/"
        element={<EventDashboard isDark={isDark} onToggleTheme={toggleTheme} />}
      />
    </Routes>
  );
}

export default App;
