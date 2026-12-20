import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowRight, Plus, UsersRound, X } from 'lucide-react'
import toast from 'react-hot-toast'
import type { FormEvent } from 'react'
import { useAppDispatch, useAppSelector } from '../hooks/useRedux'
import { addGroup } from '../redux/groupSlice'
import { formatCurrency } from '../utils/formatCurrency'

export default function Groups() {
  const [createOpen, setCreateOpen] = useState(false)
  const [groupName, setGroupName] = useState('')
  const [groupNote, setGroupNote] = useState('')
  const groups = useAppSelector((state) => state.groups.items)
  const expenses = useAppSelector((state) => state.expenses.items)
  const dispatch = useAppDispatch()
  const navigate = useNavigate()

  const createGroup = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (groupName.trim().length < 2) {
      toast.error('Give your group a name to get started.')
      return
    }
    const id = crypto.randomUUID()
    dispatch(addGroup({ id, name: groupName.trim(), subtitle: groupNote.trim() || 'A little corner for sharing', members: ['You'], color: 'mint', icon: '✳' }))
    toast.success('Your new group is ready')
    setCreateOpen(false)
    navigate(`/groups/${id}`)
  }

  return <div className="content-page"><div className="page-heading"><div><div className="eyebrow">YOUR FAVOURITE PEOPLE, IN ONE PLACE</div><h1>My groups</h1><p>Every trip, household and dinner deserves its own little space.</p></div><button className="button button-primary" onClick={() => setCreateOpen(true)}><Plus size={17} /> Create a group</button></div><div className="groups-grid">{groups.map((group) => {
    const groupExpenses = expenses.filter((expense) => expense.groupId === group.id)
    const spend = groupExpenses.reduce((sum, expense) => sum + expense.amount, 0)
    return <Link className="group-card" to={`/groups/${group.id}`} key={group.id}><div className="group-card-top"><div className={`group-symbol large ${group.color}`}>{group.icon}</div><button className="icon-button" aria-label={`Open ${group.name}`}><ArrowRight size={17} /></button></div><h2>{group.name}</h2><p>{group.subtitle}</p><div className="group-card-members"><div className="mini-avatars">{group.members.slice(0, 4).map((member, index) => <i className={`mini-avatar av-${index}`} key={member}>{member[0]}</i>)}</div><span>{group.members.length} members</span></div><div className="group-card-foot"><span>{groupExpenses.length} expenses</span><strong>{formatCurrency(spend)}</strong></div></Link>
  })}<button className="group-create-card" onClick={() => setCreateOpen(true)}><div className="create-circle"><Plus size={21} /></div><strong>Start a new group</strong><span>Trips, home, dinner — you name it.</span></button></div>
    {!groups.length && <div className="empty-groups"><UsersRound size={24} /><strong>Your people belong here.</strong><span>Create your first group and share a little less math.</span></div>}
    {createOpen && <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setCreateOpen(false) }}><section className="modal-card" role="dialog" aria-modal="true" aria-labelledby="create-group-title"><div className="modal-heading"><div><div className="eyebrow">BRING YOUR PEOPLE TOGETHER</div><h2 id="create-group-title">Create a group</h2></div><button className="icon-button" onClick={() => setCreateOpen(false)} aria-label="Close dialog"><X size={19} /></button></div><form className="form-stack" onSubmit={createGroup}><label className="field-label">Group name<input className="text-input" value={groupName} onChange={(event) => setGroupName(event.target.value)} placeholder="e.g. Our new flat" autoFocus /></label><label className="field-label">A little note <span className="optional">(optional)</span><input className="text-input" value={groupNote} onChange={(event) => setGroupNote(event.target.value)} placeholder="What brings your group together?" /></label><div className="form-hint"><UsersRound size={15} /> Invite friends after your group is created.</div><div className="modal-footer"><button type="button" className="button button-quiet" onClick={() => setCreateOpen(false)}>Cancel</button><button type="submit" className="button button-primary">Create group <ArrowRight size={16} /></button></div></form></section></div>}
  </div>
}