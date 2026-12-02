import { Navigate, Routes, Route } from 'react-router'

import { useAuth } from './context/useAuth'
import ProtectedRoute from './components/auth/ProtectedRoute.jsx'
import AppLayout from './components/layout/AppLayout.jsx'
import LoadingSpinner from './components/ui/LoadingSpinner.jsx'
import StatCard from './components/ui/StatCard.jsx'
import Board from './components/tasks/Board.jsx'
import Register from './pages/Register.jsx'
import Login from './pages/login.jsx'

function HomeRedirect() {
  const { isAuthenticated, isLoading } = useAuth()

  if (isLoading) {
    return <LoadingSpinner message="Checking authentication..." />
  }

  return (
    <Navigate
      to={isAuthenticated ? '/dashboard' : '/login'}
      replace
    />
  )
}

function Dashboard() {
  return (
    <>
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total Projects"
          value="12"
          description="Across your workspace"
        />

        <StatCard
          title="Active Tasks"
          value="6"
          description="Tasks currently underway"
        />

        <StatCard
          title="Completed"
          value="24"
          description="Tasks finished so far"
        />

        <StatCard
          title="Overdue"
          value="3"
          description="Tasks needing attention"
        />
      </section>

      <div className="mt-8">
        <Board />
      </div>
    </>
  )
}

function PlaceholderPage({ title }) {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-8">
      <h2 className="text-2xl font-bold text-slate-900">{title}</h2>
      <p className="mt-2 text-slate-500">
        This section is being prepared.
      </p>
    </section>
  )
}

function App() {
  return (
    <Routes>
      {/* Default route */}
      <Route path="/" element={<HomeRedirect />} />

      {/* Public routes */}
      <Route path="/register" element={<Register />} />
      <Route path="/login" element={<Login />} />

      {/* Protected routes */}
      <Route element={<ProtectedRoute />}>
        <Route element={<AppLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route
            path="/projects"
            element={<PlaceholderPage title="Projects" />}
          />
          <Route
            path="/tasks"
            element={<PlaceholderPage title="My Tasks" />}
          />
          <Route path="/team" element={<PlaceholderPage title="Team" />} />
          <Route
            path="/settings"
            element={<PlaceholderPage title="Settings" />}
          />
        </Route>
      </Route>
    </Routes>
  )
}

export default App
