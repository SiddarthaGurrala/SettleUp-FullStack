import { ArrowDownLeft, ArrowUpRight, Coffee, Home, Plane, ShoppingBag, TrainFront, Ellipsis } from 'lucide-react'
import type { Expense } from '../types'
import { formatCurrency, formatDate } from '../utils/formatCurrency'

const categoryIcon = (category: Expense['category']) => {
  if (category === 'Food & drink') return Coffee
  if (category === 'Home') return Home
  if (category === 'Travel') return Plane
  if (category === 'Transport') return TrainFront
  return ShoppingBag
}

interface ExpenseTableProps {
  expenses: Expense[]
  compact?: boolean
}

export default function ExpenseTable({ expenses, compact = false }: ExpenseTableProps) {
  if (!expenses.length) return <div className="empty-state"><div className="empty-icon"><ShoppingBag size={21} /></div><strong>No expenses just yet</strong><span>When someone adds an expense, it will show up here.</span></div>
  return (
    <div className="expense-list">{expenses.slice(0, compact ? 4 : undefined).map((expense) => {
      const Icon = categoryIcon(expense.category)
      const share = expense.yourShare - expense.paidByYou
      return <article className="expense-row" key={expense.id}>
        <div className={`expense-icon ${expense.color}`}><Icon size={18} strokeWidth={1.8} /></div>
        <div className="expense-main"><strong>{expense.title}</strong><span>{expense.groupName} <i /> {formatDate(expense.date)}</span></div>
        <div className="expense-payer"><span>{expense.paidBy === 'You' ? 'You paid' : `${expense.paidBy} paid`}</span><strong>{formatCurrency(expense.amount)}</strong></div>
        <div className={`expense-share ${share > 0 ? 'owe' : share < 0 ? 'owed' : ''}`}>{share > 0 ? <ArrowUpRight size={14} /> : share < 0 ? <ArrowDownLeft size={14} /> : null}<span>{share > 0 ? 'You owe' : share < 0 ? 'You are owed' : 'Settled'}</span><strong>{formatCurrency(Math.abs(share))}</strong></div>
        {!compact && <button className="icon-button row-more" aria-label={`More about ${expense.title}`}><Ellipsis size={18} /></button>}
      </article>
    })}</div>
  )
}