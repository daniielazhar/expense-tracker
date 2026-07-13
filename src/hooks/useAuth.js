import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabaseClient'

// A custom hook is just a regular function that uses React hooks (useState/useEffect)
// and can be reused across multiple components. Here it tracks "who is logged in".
export function useAuth() {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // On first load, check if there's already a logged-in session
    // (e.g. user refreshed the page but was already logged in).
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null)
      setLoading(false)
    })

    // This subscribes to auth changes (login, logout, token refresh) in real time.
    // Whenever auth state changes anywhere in the app, this callback fires
    // and updates the 'user' state, which re-renders any component using this hook.
    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null)
    })

    // Cleanup: unsubscribe when the component using this hook unmounts,
    // to avoid memory leaks.
    return () => listener.subscription.unsubscribe()
  }, [])

  return { user, loading }
}
