import { ArrowDownLeft, ArrowUpRight, CircleDollarSign, Wallet } from 'lucide-react'
import { formatCurrency } from '../utils/formatCurrency'

interface StatsCardsProps {
  total: number
  owed: number
  owing: number
  balance: number
}

export default function StatsCards({ total, owed, owing, balance }: StatsCardsProps) {
  const items = [
    { title: 'Total expenses', value: total, icon: Wallet, tone: 'slate', note: 'Across all your groups' },
    { title: 'You are owed', value: owed, icon: ArrowDownLeft, tone: 'green', note: 'Coming your way' },
    { title: 'You owe', value: owing, icon: ArrowUpRight, tone: 'red', note: 'Your part to settle' },
    { title: 'Your net balance', value: balance, icon: CircleDollarSign, tone: 'navy', note: balance >= 0 ? 'You are in the green' : 'A little to catch up' },
  ]
  return <section className="stats-grid" aria-label="Your financial overview">{items.map(({ title, value, icon: Icon, tone, note }) => (
    <article className="stat-card" key={title}><div className="stat-top"><span>{title}</span><div className={`stat-icon ${tone}`}><Icon size={17} strokeWidth={2} /></div></div><strong className="stat-value">{formatCurrency(value)}</strong><span className="stat-note">{note}</span></article>
  ))}</section>
}