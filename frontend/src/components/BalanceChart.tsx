import { useMemo, useState } from 'react'
import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import type { Expense } from '../types'
import { formatCurrency } from '../utils/formatCurrency'

interface BalanceChartProps {
  expenses: Expense[]
}

export default function BalanceChart({ expenses }: BalanceChartProps) {
  const [range, setRange] = useState('6 months')
  const data = useMemo(() => {
    const months = range === '3 months' ? 3 : 6
    const current = new Date()
    return Array.from({ length: months }, (_, index) => {
      const monthDate = new Date(current.getFullYear(), current.getMonth() - months + index + 1, 1)
      const label = new Intl.DateTimeFormat('en', { month: 'short' }).format(monthDate)
      const values = expenses.filter((expense) => {
        const expenseDate = new Date(`${expense.date}T00:00:00`)
        return expenseDate.getMonth() === monthDate.getMonth() && expenseDate.getFullYear() === monthDate.getFullYear()
      })
      return { month: label, expenses: values.reduce((sum, expense) => sum + expense.amount, 0) }
    })
  }, [expenses, range])

  return (
    <section className="panel chart-panel">
      <div className="panel-heading"><div><h2>Spending overview</h2><p>A little perspective on the bigger picture</p></div><select className="select-small" value={range} onChange={(event) => setRange(event.target.value)} aria-label="Chart time range"><option>6 months</option><option>3 months</option></select></div>
      <div className="chart-legend"><span><i /> Group expenses</span><strong>{formatCurrency(data.reduce((sum, item) => sum + item.expenses, 0))}<small> selected period</small></strong></div>
      <div className="chart-area"><ResponsiveContainer width="100%" height="100%"><LineChart data={data} margin={{ top: 8, right: 12, bottom: 0, left: -12 }}><CartesianGrid stroke="#eef2ef" vertical={false} strokeDasharray="3 4" /><XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#99a39f', fontSize: 11 }} dy={10} /><YAxis axisLine={false} tickLine={false} tick={{ fill: '#99a39f', fontSize: 11 }} tickFormatter={(value: number) => value === 0 ? '₹0' : `₹${value / 1000}k`} /><Tooltip formatter={(value) => [formatCurrency(Number(value)), 'Expenses']} contentStyle={{ border: '1px solid #edf1ef', borderRadius: 12, boxShadow: '0 8px 24px #0f172a10' }} /><Line type="monotone" dataKey="expenses" stroke="#10b981" strokeWidth={2.5} dot={{ r: 3, fill: '#fff', strokeWidth: 2, stroke: '#10b981' }} activeDot={{ r: 5, fill: '#10b981' }} /></LineChart></ResponsiveContainer></div>
    </section>
  )
}