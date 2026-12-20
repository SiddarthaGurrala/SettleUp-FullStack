import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { X, ReceiptText } from 'lucide-react'
import toast from 'react-hot-toast'
import { useAppDispatch, useAppSelector } from '../hooks/useRedux'
import { addExpense } from '../redux/expenseSlice'
import { addSettlement } from '../redux/settlementSlice'
import { expenseSchema } from '../utils/validation'
import { toDateInputValue } from '../utils/formatCurrency'
import type { z } from 'zod'

type ExpenseFormValues = z.input<typeof expenseSchema>

interface ExpenseFormProps {
  onClose: () => void
}

export default function ExpenseForm({ onClose }: ExpenseFormProps) {
  const dispatch = useAppDispatch()
  const groups = useAppSelector((state) => state.groups.items)
  const form = useForm<ExpenseFormValues>({
    resolver: zodResolver(expenseSchema),
    defaultValues: { title: '', groupId: groups[0]?.id ?? '', category: 'Food & drink', amount: 0, paidByYou: 0, yourShare: 0 },
  })

  const submit = form.handleSubmit((values) => {
    const group = groups.find((item) => item.id === values.groupId)
    if (!group) {
      toast.error('Create a group before adding an expense.')
      return
    }
    const paidByYou = Number(values.paidByYou)
    const yourShare = Number(values.yourShare)
    dispatch(addExpense({
      id: crypto.randomUUID(),
      title: values.title,
      groupId: group.id,
      groupName: group.name,
      category: values.category,
      date: toDateInputValue(),
      amount: Number(values.amount),
      paidBy: paidByYou > 0 ? 'You' : group.members[1] ?? 'A group member',
      paidByYou,
      yourShare,
      color: 'mint',
    }))
    const difference = paidByYou - yourShare
    if (difference !== 0) {
      dispatch(addSettlement({
        id: crypto.randomUUID(),
        person: group.members.find((member) => member !== 'You') ?? 'A group member',
        direction: difference > 0 ? 'you-are-owed' : 'you-owe',
        amount: Math.abs(difference),
        groupName: group.name,
        dueDate: toDateInputValue(),
        status: 'pending',
      }))
    }
    toast.success('Expense added to your group')
    onClose()
  })

  return (
    <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }}>
      <section className="modal-card" role="dialog" aria-modal="true" aria-labelledby="expense-modal-title">
        <div className="modal-heading"><div><div className="eyebrow">KEEP EVERYONE IN THE LOOP</div><h2 id="expense-modal-title">Add an expense</h2></div><button className="icon-button" onClick={onClose} aria-label="Close dialog"><X size={19} /></button></div>
        <form onSubmit={submit} className="form-stack">
          <label className="field-label">What was it for?<input className="text-input" placeholder="e.g. Dinner at the new place" {...form.register('title')} />{form.formState.errors.title && <span className="field-error">{form.formState.errors.title.message}</span>}</label>
          <div className="form-grid">
            <label className="field-label">Group<select className="text-input" {...form.register('groupId')}><option value="">Select a group</option>{groups.map((group) => <option key={group.id} value={group.id}>{group.name}</option>)}</select>{form.formState.errors.groupId && <span className="field-error">{form.formState.errors.groupId.message}</span>}</label>
            <label className="field-label">Category<select className="text-input" {...form.register('category')}><option>Food &amp; drink</option><option>Home</option><option>Travel</option><option>Transport</option><option>Shopping</option><option>Other</option></select></label>
          </div>
          <label className="field-label">Total amount<div className="currency-input"><span>₹</span><input inputMode="decimal" type="number" min="1" placeholder="0" {...form.register('amount')} /></div>{form.formState.errors.amount && <span className="field-error">{form.formState.errors.amount.message}</span>}</label>
          <div className="form-grid">
            <label className="field-label">You paid<input className="text-input" type="number" min="0" placeholder="0" {...form.register('paidByYou')} />{form.formState.errors.paidByYou && <span className="field-error">{form.formState.errors.paidByYou.message}</span>}</label>
            <label className="field-label">Your share<input className="text-input" type="number" min="0" placeholder="0" {...form.register('yourShare')} />{form.formState.errors.yourShare && <span className="field-error">{form.formState.errors.yourShare.message}</span>}</label>
          </div>
          <div className="form-hint"><ReceiptText size={15} /> Your share is used to calculate your group balance.</div>
          <div className="modal-footer"><button type="button" className="button button-quiet" onClick={onClose}>Cancel</button><button type="submit" className="button button-primary" disabled={form.formState.isSubmitting}>Add expense</button></div>
        </form>
      </section>
    </div>
  )
}