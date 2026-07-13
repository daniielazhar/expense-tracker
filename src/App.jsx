import { useAuth } from './hooks/useAuth'
import Auth from './components/Auth'
import Dashboard from './components/Dashboard'

export default function App() {
  const { user, loading } = useAuth()

  // While we're checking if there's an existing session, show a simple loading state
  // instead of flashing the login screen then immediately swapping to the dashboard.
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-400">
        Loading...
      </div>
    )
  }

  // Conditional rendering: if there's no user, show Auth (login/signup).
  // If there is a user, show the Dashboard. This is the core pattern for
  // "protected routes" in a simple app like this.
  return user ? <Dashboard user={user} /> : <Auth />
}
