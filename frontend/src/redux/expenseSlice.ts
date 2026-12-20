import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { Expense } from '../types'
import { toDateInputValue } from '../utils/formatCurrency'

const monthDate = (offset: number, day: number) => {
  const now = new Date()
  return toDateInputValue(new Date(now.getFullYear(), now.getMonth() + offset, Math.min(day, 28)))
}

const seedExpenses: Expense[] = [
  { id: 'e1', title: 'Weekend groceries', groupId: 'g1', groupName: 'Weekend in Goa', category: 'Food & drink', date: monthDate(0, 18), amount: 4280, paidBy: 'You', paidByYou: 4280, yourShare: 1070, color: 'mint' },
  { id: 'e2', title: 'Villa booking', groupId: 'g1', groupName: 'Weekend in Goa', category: 'Travel', date: monthDate(-1, 16), amount: 12600, paidBy: 'Aarav', paidByYou: 0, yourShare: 3150, color: 'lavender' },
  { id: 'e3', title: 'Dinner at The Table', groupId: 'g2', groupName: 'Flat 4B', category: 'Food & drink', date: monthDate(0, 15), amount: 2460, paidBy: 'You', paidByYou: 2460, yourShare: 820, color: 'peach' },
  { id: 'e4', title: 'Monthly electricity', groupId: 'g2', groupName: 'Flat 4B', category: 'Home', date: monthDate(-2, 12), amount: 1840, paidBy: 'Meera', paidByYou: 0, yourShare: 460, color: 'blue' },
  { id: 'e5', title: 'Airport cab', groupId: 'g1', groupName: 'Weekend in Goa', category: 'Transport', date: monthDate(-3, 10), amount: 980, paidBy: 'You', paidByYou: 980, yourShare: 245, color: 'yellow' },
  { id: 'e6', title: 'Coffee & catch-up', groupId: 'g3', groupName: 'Design team', category: 'Food & drink', date: monthDate(-4, 8), amount: 720, paidBy: 'Riya', paidByYou: 0, yourShare: 240, color: 'pink' },
  { id: 'e7', title: 'New sofa for home', groupId: 'g2', groupName: 'Flat 4B', category: 'Home', date: monthDate(-5, 6), amount: 8950, paidBy: 'You', paidByYou: 8950, yourShare: 2983, color: 'blue' },
  { id: 'e8', title: 'Sunday brunch', groupId: 'g3', groupName: 'Design team', category: 'Food & drink', date: monthDate(-1, 11), amount: 1680, paidBy: 'Kabir', paidByYou: 0, yourShare: 336, color: 'pink' },
]

const expenseSlice = createSlice({
  name: 'expenses',
  initialState: { items: seedExpenses },
  reducers: {
    addExpense(state, action: PayloadAction<Expense>) {
      state.items.unshift(action.payload)
    },
  },
})

export const { addExpense } = expenseSlice.actions
export default expenseSlice.reducer