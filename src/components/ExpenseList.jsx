// This component just displays data — it doesn't manage any state itself.
// It receives everything it needs as "props" from the parent (Dashboard):
// - expenses: the array of expense objects to render
// - onEdit / onDelete: functions to call when those buttons are clicked
export default function ExpenseList({ expenses, onEdit, onDelete }) {
  if (expenses.length === 0) {
    return (
      <div className="text-center text-gray-400 text-sm py-10 bg-white rounded-xl border border-gray-100">
        No expenses yet. Add your first one above.
      </div>
    )
  }

  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm divide-y divide-gray-100">
      {/* .map() loops over the array and turns each expense into a row of UI.
          The "key" prop is required by React to efficiently track list items. */}
      {expenses.map((expense) => (
        <div key={expense.id} className="flex items-center justify-between px-5 py-3">
          <div>
            <p className="font-medium text-gray-900 text-sm">{expense.title}</p>
            <p className="text-xs text-gray-500">
              {expense.category} · {expense.date}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <span className="font-medium text-gray-900 text-sm">
              ${expense.amount.toFixed(2)}
            </span>
            <button
              onClick={() => onEdit(expense)}
              className="text-xs text-gray-500 hover:text-gray-900"
            >
              Edit
            </button>
            <button
              onClick={() => onDelete(expense.id)}
              className="text-xs text-red-500 hover:text-red-700"
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  )
}
