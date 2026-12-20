import { useMemo, useState } from 'react'
import { Plus, Search, SlidersHorizontal, WalletCards } from 'lucide-react'
import { useOutletContext } from 'react-router-dom'
import ExpenseTable from '../components/ExpenseTable'
import type { DashboardOutletContext } from '../layouts/DashboardLayout'
import { useAppSelector } from '../hooks/useRedux'
import { formatCurrency } from '../utils/formatCurrency'

export default function Expenses() {
  const [filter, setFilter] = useState('All expenses')
  const { openExpense, search } = useOutletContext<DashboardOutletContext>()
  const expenses = useAppSelector((state) => state.expenses.items)
  const searchValue = search.trim().toLowerCase()
  const filtered = useMemo(() => expenses.filter((expense) => {
    const matchesSearch = `${expense.title} ${expense.groupName} ${expense.category} ${expense.paidBy}`.toLowerCase().includes(searchValue)
    const matchesFilter = filter === 'All expenses' || (filter === 'You paid' && expense.paidBy === 'You') || (filter === 'You owe' && expense.yourShare > expense.paidByYou) || (filter === 'You are owed' && expense.paidByYou > expense.yourShare)
    return matchesSearch && matchesFilter
  }), [expenses, filter, searchValue])
  const total = filtered.reduce((sum, expense) => sum + expense.amount, 0)

  return <div className="content-page"><div className="page-heading"><div><div className="eyebrow">THE EVERYDAY, SHARED</div><h1>Expenses</h1><p>Keep track of all the little and not-so-little things.</p></div><button className="button button-primary" onClick={openExpense}><Plus size={17} /> Add expense</button></div><div className="expense-summary"><div className="expense-summary-icon"><WalletCards size={20} /></div><div><span>{filtered.length} expenses shown</span><strong>{formatCurrency(total)}</strong></div><span className="summary-caption">Shared spending</span></div><section className="panel page-table-panel"><div className="table-toolbar"><div className="filter-tabs">{['All expenses', 'You paid', 'You owe', 'You are owed'].map((option) => <button key={option} className={filter === option ? 'selected' : ''} onClick={() => setFilter(option)}>{option}</button>)}</div><div className="table-search"><Search size={16} /><span>{search || 'Search expenses'}</span><SlidersHorizontal size={16} /></div></div><div className="full-expense-table"><ExpenseTable expenses={filtered} /></div>{!filtered.length && searchValue && <p className="search-empty">No expenses match “{search}”. Try a different search.</p>}</section></div>
}