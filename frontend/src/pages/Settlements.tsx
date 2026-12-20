import { useMemo } from 'react'
import { ArrowDownLeft, ArrowUpRight, CheckCircle2 } from 'lucide-react'
import toast from 'react-hot-toast'
import SettlementCard from '../components/SettlementCard'
import { useAppDispatch, useAppSelector } from '../hooks/useRedux'
import { settle } from '../redux/settlementSlice'
import { formatCurrency } from '../utils/formatCurrency'

export default function Settlements() {
  const dispatch = useAppDispatch()
  const settlements = useAppSelector((state) => state.settlements.items)
  const { pending, settled, incoming, outgoing } = useMemo(() => {
    const pending = settlements.filter((item) => item.status === 'pending')
    const settled = settlements.filter((item) => item.status === 'settled')
    return { pending, settled, incoming: pending.filter((item) => item.direction === 'you-are-owed').reduce((sum, item) => sum + item.amount, 0), outgoing: pending.filter((item) => item.direction === 'you-owe').reduce((sum, item) => sum + item.amount, 0) }
  }, [settlements])
  const settleUp = (id: string) => {
    dispatch(settle(id))
    toast.success('Marked as settled. Nice and simple!')
  }

  return <div className="content-page"><div className="page-heading"><div><div className="eyebrow">CLOSE THE LOOP, KEEP THE GOOD VIBES</div><h1>Settlements</h1><p>A clear picture of what’s coming in and what’s going out.</p></div></div><div className="settlement-overview"><div className="settlement-overview-card green"><div className="settlement-overview-icon"><ArrowDownLeft size={18} /></div><span>Coming your way</span><strong>{formatCurrency(incoming)}</strong><small>{pending.filter((item) => item.direction === 'you-are-owed').length} people owe you</small></div><div className="settlement-overview-card red"><div className="settlement-overview-icon"><ArrowUpRight size={18} /></div><span>On your side</span><strong>{formatCurrency(outgoing)}</strong><small>You owe {pending.filter((item) => item.direction === 'you-owe').length} people</small></div><div className="settlement-overview-card slate"><div className="settlement-overview-icon"><CheckCircle2 size={18} /></div><span>All settled</span><strong>{settled.length}</strong><small>Lovely and square</small></div></div><section className="panel settlements-panel"><div className="panel-heading"><div><h2>Needs a little attention</h2><p>{pending.length ? 'A quick tap keeps things feeling easy.' : 'You’re all caught up. Go enjoy your day.'}</p></div><span className="pending-count">{pending.length} pending</span></div>{pending.length ? <div className="settlement-list full-settlement-list">{pending.map((item) => <SettlementCard settlement={item} key={item.id} onSettle={settleUp} />)}</div> : <div className="all-settled large"><div><CheckCircle2 size={26} /></div><strong>Everything is all square.</strong><span>No pending settlements right now.</span></div>}</section>{settled.length > 0 && <section className="panel settlements-panel history-panel"><div className="panel-heading"><div><h2>Settled, with a smile</h2><p>Your recent settled-up moments</p></div></div><div className="settlement-list full-settlement-list">{settled.map((item) => <SettlementCard settlement={item} key={item.id} onSettle={settleUp} />)}</div></section>}</div>
}