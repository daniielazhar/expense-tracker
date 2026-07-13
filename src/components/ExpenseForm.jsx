import { useState, useEffect } from 'react'

const CATEGORIES = ['Food', 'Transport', 'Housing', 'Entertainment', 'Health', 'Other']

// This component is reused for both "add" and "edit".
// - onSubmit: function passed from the parent, called with the form data
// - editingExpense: if not null, we pre-fill the form with its values (edit mode)
// - onCancelEdit: lets the user back out of editing
export default function ExpenseForm({ onSubmit, editingExpense, onCancelEdit }) {
  const [title, setTitle] = useState('')
  const [amount, setAmount] = useState('')
  const [category, setCategory] = useState(CATEGORIES[0])
  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10))

  // Whenever editingExpense changes (user clicked "Edit" on a row),
  // pre-fill the form fields with that expense's current values.
  useEffect(() => {
    if (editingExpense) {
      setTitle(editingExpense.title)
      setAmount(String(editingExpense.amount))
      setCategory(editingExpense.category)
      setDate(editingExpense.date)
    }
  }, [editingExpense])

  const resetForm = () => {
    setTitle('')
    setAmount('')
    setCategory(CATEGORIES[0])
    setDate(new Date().toISOString().slice(0, 10))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // parseFloat converts the text input into a number,
    // since form inputs always give you strings.
    onSubmit({ title, amount: parseFloat(amount), category, date })
    resetForm()
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm space-y-4">
      <h2 className="font-medium text-gray-900">
        {editingExpense ? 'Edit expense' : 'Add an expense'}
      </h2>

      <div className="grid grid-cols-2 gap-3">
        <input
          type="text"
          placeholder="Title (e.g. Groceries)"
          required
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="col-span-2 px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-gray-900"
        />
        <input
          type="number"
          step="0.01"
          placeholder="Amount"
          required
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-gray-900"
        />
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-gray-900"
        >
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
        <input
          type="date"
          required
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="col-span-2 px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-gray-900"
        />
      </div>

      <div className="flex gap-2">
        <button
          type="submit"
          className="flex-1 bg-gray-900 text-white py-2 rounded-lg text-sm font-medium hover:bg-gray-800"
        >
          {editingExpense ? 'Save changes' : 'Add expense'}
        </button>
        {editingExpense && (
          <button
            type="button"
            onClick={() => { onCancelEdit(); resetForm(); }}
            className="px-4 py-2 border border-gray-300 rounded-lg text-sm hover:bg-gray-50"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  )
}
