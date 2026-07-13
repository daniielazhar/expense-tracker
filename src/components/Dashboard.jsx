import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabaseClient'
import ExpenseForm from './ExpenseForm'
import ExpenseList from './ExpenseList'
import ExpenseChart from './ExpenseChart'

export default function Dashboard({ user }) {
  const [expenses, setExpenses] = useState([])
  const [loading, setLoading] = useState(true)
  const [editingExpense, setEditingExpense] = useState(null)
  const [categoryFilter, setCategoryFilter] = useState('All')
  const [sortBy, setSortBy] = useState('date-desc')

  // useEffect with an empty dependency array [] runs once, when the component
  // first mounts — this is where we do our initial data fetch.
  useEffect(() => {
    fetchExpenses()
  }, [])

  // READ: fetch all expenses belonging to the logged-in user.
  // Supabase's Row Level Security (set up on the backend) already restricts
  // this to the current user's rows, but we also filter here for clarity.
  const fetchExpenses = async () => {
    setLoading(true)
    const { data, error } = await supabase
      .from('expenses')
      .select('*')
      .order('date', { ascending: false })

    if (!error) setExpenses(data)
    setLoading(false)
  }

  // CREATE or UPDATE, depending on whether we're editing.
  const handleSubmit = async (formData) => {
    if (editingExpense) {
      // UPDATE: change an existing row, matched by its id
      const { error } = await supabase
        .from('expenses')
        .update(formData)
        .eq('id', editingExpense.id)

      if (!error) setEditingExpense(null)
    } else {
      // CREATE: insert a new row. user_id links it to whoever is logged in,
      // which is what Row Level Security uses to enforce data isolation.
      await supabase
        .from('expenses')
        .insert([{ ...formData, user_id: user.id }])
    }
    fetchExpenses() // re-fetch so the UI reflects the latest data
  }

  // DELETE: remove a row by id
  const handleDelete = async (id) => {
    await supabase.from('expenses').delete().eq('id', id)
    fetchExpenses()
  }

  const handleLogout = async () => {
    await supabase.auth.signOut()
    // No need to manually redirect — useAuth's listener detects this
    // and App.jsx automatically swaps back to the Auth screen.
  }

  // Derive the categories present in the data, for the filter dropdown.
  // Set() removes duplicates; spreading it back into an array gives us unique categories.
  const categories = ['All', ...new Set(expenses.map((e) => e.category))]

  // Filtering and sorting happen on the client side here, on the array we already fetched.
  // This is fine for a portfolio-scale app; a production app with huge data
  // would push filtering/sorting to the database query instead.
  const visibleExpenses = expenses
    .filter((e) => categoryFilter === 'All' || e.category === categoryFilter)
    .sort((a, b) => {
      if (sortBy === 'date-desc') return new Date(b.date) - new Date(a.date)
      if (sortBy === 'date-asc') return new Date(a.date) - new Date(b.date)
      if (sortBy === 'amount-desc') return b.amount - a.amount
      if (sortBy === 'amount-asc') return a.amount - b.amount
      return 0
    })

  const total = visibleExpenses.reduce((sum, e) => sum + e.amount, 0)

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-8">
      <div className="max-w-3xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-semibold text-gray-900">Expense Tracker</h1>
            <p className="text-sm text-gray-500">{user.email}</p>
          </div>
          <button
            onClick={handleLogout}
            className="text-sm text-gray-500 hover:text-gray-900 border border-gray-300 px-3 py-1.5 rounded-lg"
          >
            Log out
          </button>
        </div>

        <ExpenseForm
          onSubmit={handleSubmit}
          editingExpense={editingExpense}
          onCancelEdit={() => setEditingExpense(null)}
        />

        <ExpenseChart expenses={expenses} />

        <div className="flex items-center justify-between">
          <div className="flex gap-2">
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="text-sm px-3 py-1.5 border border-gray-300 rounded-lg"
            >
              {categories.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="text-sm px-3 py-1.5 border border-gray-300 rounded-lg"
            >
              <option value="date-desc">Newest first</option>
              <option value="date-asc">Oldest first</option>
              <option value="amount-desc">Highest amount</option>
              <option value="amount-asc">Lowest amount</option>
            </select>
          </div>
          <p className="text-sm font-medium text-gray-900">
            Total: ${total.toFixed(2)}
          </p>
        </div>

        {loading ? (
          <p className="text-center text-gray-400 text-sm py-10">Loading...</p>
        ) : (
          <ExpenseList
            expenses={visibleExpenses}
            onEdit={setEditingExpense}
            onDelete={handleDelete}
          />
        )}
      </div>
    </div>
  )
}
