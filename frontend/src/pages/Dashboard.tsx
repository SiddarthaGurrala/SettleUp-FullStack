import { useMemo } from 'react'
import { Link, useOutletContext } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, Plus, UsersRound } from 'lucide-react'
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts'
import BalanceChart from '../components/BalanceChart'
import ExpenseTable from '../components/ExpenseTable'
import SettlementCard from '../components/SettlementCard'
import StatsCards from '../components/StatsCards'
import type { DashboardOutletContext } from '../layouts/DashboardLayout'
import { useAppDispatch, useAppSelector } from '../hooks/useRedux'
import { settle } from '../redux/settlementSlice'
import { formatCurrency } from '../utils/formatCurrency'

const categoryColors = ['#10b981', '#f4aa74', '#9c8ce8', '#70b7d9', '#ef8392', '#b9c9bf']

export default function Dashboard() {
  const dispatch = useAppDispatch()
  const { openExpense } = useOutletContext<DashboardOutletContext>()
  const user = useAppSelector((state) => state.auth.user)
  const expenses = useAppSelector((state) => state.expenses.items)
  const groups = useAppSelector((state) => state.groups.items)
  const settlements = useAppSelector((state) => state.settlements.items)
  const totals = useMemo(() => {
    const total = expenses.reduce((sum, expense) => sum + expense.amount, 0)
    const expenseOwed = expenses.reduce((sum, expense) => sum + Math.max(expense.paidByYou - expense.yourShare, 0), 0)
    const expenseOwing = expenses.reduce((sum, expense) => sum + Math.max(expense.yourShare - expense.paidByYou, 0), 0)
    const settledIncoming = settlements.filter((item) => item.status === 'settled' && item.direction === 'you-are-owed').reduce((sum, item) => sum + item.amount, 0)
    const settledOutgoing = settlements.filter((item) => item.status === 'settled' && item.direction === 'you-owe').reduce((sum, item) => sum + item.amount, 0)
    const owed = Math.max(expenseOwed - settledIncoming, 0)
    const owing = Math.max(expenseOwing - settledOutgoing, 0)
    return { total, owed, owing, balance: owed - owing }
  }, [expenses, settlements])
  const categories = useMemo(() => {
    const totalsByCategory = expenses.reduce<Record<string, number>>((totals, expense) => {
      totals[expense.category] = (totals[expense.category] ?? 0) + expense.amount
      return totals
    }, {})
    return Object.entries(totalsByCategory).map(([name, value], index) => ({ name, value, color: categoryColors[index % categoryColors.length] })).sort((a, b) => b.value - a.value)
  }, [expenses])
  const firstName = user?.name.split(' ')[0] ?? 'there'
  const currentHour = new Date().getHours()
  const greeting = currentHour < 12 ? 'Good morning' : currentHour < 17 ? 'Good afternoon' : 'Good evening'
  const pending = settlements.filter((item) => item.status === 'pending')

  return (
    <div className="dashboard-page">
      <div className="welcome-row"><div><div className="eyebrow">{new Intl.DateTimeFormat('en', { weekday: 'long', month: 'long', day: 'numeric' }).format(new Date())}</div><h1>{greeting}, {firstName}<span className="wave">✳</span></h1><p>Here’s the lovely little picture of your shared spending.</p></div><div className="welcome-actions"><Link className="button button-outline" to="/groups"><UsersRound size={16} /> Create a group</Link><button className="button button-primary" onClick={openExpense}><Plus size={17} /> Add expense</button></div></div>
      <StatsCards {...totals} />
      <div className="dashboard-middle"><BalanceChart expenses={expenses} /><section className="panel category-panel"><div className="panel-heading"><div><h2>Where it goes</h2><p>Your shared spend, by category</p></div><Link className="icon-button" to="/expenses" aria-label="View all expenses"><ArrowUpRight size={17} /></Link></div><div className="donut-wrap"><ResponsiveContainer width="100%" height="100%"><PieChart><Pie data={categories} dataKey="value" nameKey="name" innerRadius="68%" outerRadius="91%" paddingAngle={3} stroke="none">{categories.map((category) => <Cell key={category.name} fill={category.color} />)}</Pie><Tooltip formatter={(value) => formatCurrency(Number(value))} contentStyle={{ border: '1px solid #edf1ef', borderRadius: 12, fontSize: 12 }} /></PieChart></ResponsiveContainer><div className="donut-center"><strong>{formatCurrency(totals.total, true)}</strong><span>total spend</span></div></div><div className="category-legend">{categories.slice(0, 4).map((category) => <div key={category.name}><span><i style={{ backgroundColor: category.color }} />{category.name}</span><strong>{formatCurrency(category.value)}</strong></div>)}</div></section></div>
      <section className="panel groups-strip"><div className="panel-heading"><div><h2>Your groups</h2><p>{groups.length} little corners of your life</p></div><Link to="/groups" className="text-link">All groups <ArrowRight size={15} /></Link></div><div className="group-mini-grid">{groups.slice(0, 3).map((group) => <Link className="group-mini" to={`/groups/${group.id}`} key={group.id}><div className={`group-symbol ${group.color}`}>{group.icon}</div><div className="group-mini-info"><strong>{group.name}</strong><span>{group.members.length} members</span></div><div className="mini-avatars">{group.members.slice(0, 3).map((member, index) => <i className={`mini-avatar av-${index}`} key={member}>{member[0]}</i>)}</div><ArrowRight className="group-chevron" size={16} /></Link>)}</div></section>
      <div className="dashboard-lower"><section className="panel recent-panel"><div className="panel-heading"><div><h2>Recent expenses</h2><p>All the little things, in one place</p></div><Link to="/expenses" className="text-link">See all <ArrowRight size={15} /></Link></div><ExpenseTable expenses={expenses} compact /></section><section className="panel pending-panel"><div className="panel-heading"><div><h2>Ready to settle</h2><p>A quick nudge keeps it simple</p></div><Link to="/settlements" className="text-link">All <ArrowRight size={15} /></Link></div>{pending.length ? <div className="settlement-list">{pending.slice(0, 3).map((item) => <SettlementCard settlement={item} compact key={item.id} onSettle={(id) => dispatch(settle(id))} />)}</div> : <div className="all-settled"><div>✓</div><strong>All square, all smiles.</strong><span>Nothing pending right now.</span></div>}<Link className="button button-settle-cta" to="/settlements">Settle up <ArrowRight size={15} /></Link></section></div>
      <footer className="dashboard-footer"><span>Good things are better shared.</span><span>Made with care <b>♥</b> for your people</span></footer>
    </div>
  )
}