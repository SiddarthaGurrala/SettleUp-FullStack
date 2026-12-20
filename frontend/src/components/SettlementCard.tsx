import { ArrowDownLeft, ArrowUpRight, Check, Clock3 } from 'lucide-react'
import type { Settlement } from '../types'
import { formatCurrency } from '../utils/formatCurrency'

interface SettlementCardProps {
  settlement: Settlement
  onSettle: (id: string) => void
  compact?: boolean
}

export default function SettlementCard({ settlement, onSettle, compact = false }: SettlementCardProps) {
  const incoming = settlement.direction === 'you-are-owed'
  return (
    <article className="settlement-row">
      <div className={`settlement-avatar ${incoming ? 'incoming' : 'outgoing'}`}>{settlement.person.split(' ').map((part) => part[0]).slice(0, 2).join('')}</div>
      <div className="settlement-info"><strong>{incoming ? settlement.person : `You → ${settlement.person.split(' ')[0]}`}</strong><span>{settlement.groupName} <i /> {settlement.status === 'settled' ? 'Settled' : 'Pending'}</span></div>
      <div className={`settlement-amount ${incoming ? 'incoming-text' : 'outgoing-text'}`}><span>{incoming ? <ArrowDownLeft size={13} /> : <ArrowUpRight size={13} />}{incoming ? 'owes you' : 'you owe'}</span><strong>{formatCurrency(settlement.amount)}</strong></div>
      {!compact && <button className={`button ${settlement.status === 'settled' ? 'button-settled' : 'button-outline'}`} disabled={settlement.status === 'settled'} onClick={() => onSettle(settlement.id)}>{settlement.status === 'settled' ? <><Check size={14} /> Settled</> : <><Clock3 size={14} /> Settle up</>}</button>}
    </article>
  )
}