import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'

export default function ExpenseChart({ expenses }) {
  // We need to transform the raw expense list into chart-friendly data:
  // group all expenses by category and sum their amounts.
  // reduce() builds up a single object (acc) by looping through the array once.
  const grouped = expenses.reduce((acc, expense) => {
    acc[expense.category] = (acc[expense.category] || 0) + expense.amount
    return acc
  }, {})

  // recharts expects an array of objects like [{ category: 'Food', total: 42 }, ...],
  // so we convert our grouped object into that shape.
  const chartData = Object.entries(grouped).map(([category, total]) => ({
    category,
    total: Number(total.toFixed(2)),
  }))

  if (chartData.length === 0) return null

  return (
    <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm">
      <h2 className="font-medium text-gray-900 mb-4">Spending by category</h2>
      {/* ResponsiveContainer makes the chart resize with its parent —
          this is how the chart stays responsive on mobile vs desktop. */}
      <ResponsiveContainer width="100%" height={220}>
        <BarChart data={chartData}>
          <XAxis dataKey="category" tick={{ fontSize: 12 }} />
          <YAxis tick={{ fontSize: 12 }} />
          <Tooltip />
          <Bar dataKey="total" fill="#111827" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
