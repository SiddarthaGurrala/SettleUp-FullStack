import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Plus, UsersRound } from 'lucide-react'
import { useOutletContext } from 'react-router-dom'
import toast from 'react-hot-toast'
import ExpenseTable from '../components/ExpenseTable'
import type { DashboardOutletContext } from '../layouts/DashboardLayout'
import { useAppSelector } from '../hooks/useRedux'
import { formatCurrency } from '../utils/formatCurrency'

export default function GroupDetails() {
  const { groupId } = useParams()
  const { openExpense } = useOutletContext<DashboardOutletContext>()
  const group = useAppSelector((state) => state.groups.items.find((item) => item.id === groupId))
  const expenses = useAppSelector((state) => state.expenses.items.filter((item) => item.groupId === groupId))
  if (!group) return <div className="content-page"><Link to="/groups" className="text-link"><ArrowLeft size={15} /> Back to groups</Link><div className="empty-state page-empty"><strong>We couldn’t find that group.</strong><span>It may have been removed or the link has expired.</span><Link to="/groups" className="button button-primary">View my groups</Link></div></div>
  const total = expenses.reduce((sum, expense) => sum + expense.amount, 0)

  return <div className="content-page"><Link to="/groups" className="back-link"><ArrowLeft size={16} /> All groups</Link><div className="page-heading group-detail-heading"><div className="group-title-wrap"><div className={`group-symbol large ${group.color}`}>{group.icon}</div><div><div className="eyebrow">YOUR GROUP</div><h1>{group.name}</h1><p>{group.subtitle}</p></div></div><button className="button button-primary" onClick={openExpense}><Plus size={17} /> Add expense</button></div><div className="detail-summary-grid"><div className="detail-summary-card"><span>Total shared</span><strong>{formatCurrency(total)}</strong><small>Across {expenses.length} expenses</small></div><div className="detail-summary-card"><span>People in the group</span><strong>{group.members.length}</strong><small>Everyone’s in the loop</small></div><div className="detail-summary-card"><span>Since</span><strong>June 2025</strong><small>A little history together</small></div></div><div className="group-members-panel panel"><div className="panel-heading"><div><h2>Your people</h2><p>Good company, no awkward math</p></div><span className="members-count"><UsersRound size={15} /> {group.members.length} members</span></div><div className="member-list">{group.members.map((member, index) => <div className="member-item" key={`${member}-${index}`}><i className={`mini-avatar av-${index % 4}`}>{member[0]}</i><span>{member === 'You' ? 'You' : member}</span>{member === 'You' && <span className="you-tag">YOU</span>}</div>)}<button className="invite-button" onClick={() => toast('Invite links will be available soon.')}><Plus size={15} /> Invite someone</button></div></div><section className="panel page-table-panel"><div className="panel-heading"><div><h2>Group expenses</h2><p>The good times, accounted for</p></div><Link to="/expenses" className="text-link">All expenses <ArrowRight size={15} /></Link></div><div className="full-expense-table"><ExpenseTable expenses={expenses} /></div></section></div>
}