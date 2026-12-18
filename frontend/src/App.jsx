import { Navigate, Route, Routes } from 'react-router-dom'
import AppShell from './components/AppShell'
import Dashboard from './pages/Dashboard'
import Login from './pages/Login'
import Placeholder from './pages/Placeholder'
import NotFound from './pages/NotFound'
import { ROLES, useApp } from './context/AppContext'

// Which roles may open which routes. Frontend-only; this is not real access control.
const ACCESS = {
  '/dashboard': ['dispatcher', 'admin'],
  '/incidents': ['dispatcher', 'admin'],
  '/fleet': ['dispatcher', 'admin'],
  '/reports': ['dispatcher', 'admin'],
  '/analytics': ['dispatcher', 'admin'],
  '/driver': ['driver', 'admin'],
}

function Guard({ path, children }) {
  const { role } = useApp()
  if (!role) return <Navigate to="/login" replace />
  if (!ACCESS[path].includes(role)) return <Navigate to={ROLES[role].home} replace />
  return children
}

function Shell() {
  const { role } = useApp()
  if (!role) return <Navigate to="/login" replace />
  return <AppShell />
}

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/report" element={<Placeholder title="Citizen report" phase={3} standalone />} />
      <Route element={<Shell />}>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/dashboard" element={<Guard path="/dashboard"><Dashboard /></Guard>} />
        <Route path="/incidents" element={<Guard path="/incidents"><Placeholder title="Incidents" phase={2} /></Guard>} />
        <Route path="/fleet" element={<Guard path="/fleet"><Placeholder title="Fleet" phase={2} /></Guard>} />
        <Route path="/reports" element={<Guard path="/reports"><Placeholder title="Reports" phase={3} /></Guard>} />
        <Route path="/analytics" element={<Guard path="/analytics"><Placeholder title="Analytics" phase={3} /></Guard>} />
        <Route path="/driver" element={<Guard path="/driver"><Placeholder title="Driver console" phase={3} /></Guard>} />
      </Route>
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}
