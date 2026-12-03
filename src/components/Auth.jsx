import { useState } from 'react'
import { supabase } from '../lib/supabaseClient'

export default function Auth() {
  // isSignUp toggles between "Login" and "Sign Up" mode using the same form
  const [isSignUp, setIsSignUp] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState(null)   // for friendly info messages, like "check your email"

  // This function runs when the form is submitted.
  // e.preventDefault() stops the browser's default "reload page" behavior.
  const handleSubmit = async (e) => {
    e.preventDefault()
    setError(null)
    setMessage(null)          // clear any old message each time the form is submitted
    setLoading(true)

    // We now read "data" as well as "error" from Supabase.
    const { data, error } = isSignUp
      ? await supabase.auth.signUp({ email, password })
      : await supabase.auth.signInWithPassword({ email, password })

    if (error) {
      setError(error.message)
    } else if (isSignUp && data.user?.identities?.length === 0) {
      // Supabase hides "email already registered" for privacy, but an empty
      // identities list gives it away, so we can tell the user.
      setError('This email is already registered. Please log in instead.')
    } else if (isSignUp && !data.session) {
      // The account was created but there's no session yet, which means Supabase
      // is waiting for the user to confirm their email.
      setMessage('Account created! Check your email to confirm it, then log in.')
    }
    setLoading(false)
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-sm bg-white p-8 rounded-xl shadow-sm border border-gray-100">
        <h1 className="text-2xl font-semibold text-gray-900 mb-1">
          {isSignUp ? 'Create an account' : 'Welcome back'}
        </h1>
        <p className="text-sm text-gray-500 mb-6">
          {isSignUp ? 'Start tracking your expenses' : 'Log in to your expense tracker'}
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
            <input
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900"
            />
          </div>

          {error && <p className="text-sm text-red-600">{error}</p>}
          {message && <p className="text-sm text-green-600">{message}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gray-900 text-white py-2 rounded-lg font-medium hover:bg-gray-800 disabled:opacity-50"
          >
            {loading ? 'Please wait...' : isSignUp ? 'Sign Up' : 'Log In'}
          </button>
        </form>

        <button
          onClick={() => setIsSignUp(!isSignUp)}
          className="text-sm text-gray-500 mt-4 hover:text-gray-900"
        >
          {isSignUp ? 'Already have an account? Log in' : "Don't have an account? Sign up"}
        </button>
      </div>
    </div>
  )
}
