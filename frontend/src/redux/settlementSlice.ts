import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { Settlement } from '../types'
import { toDateInputValue } from '../utils/formatCurrency'

const daysFromNow = (days: number) => {
  const date = new Date()
  date.setDate(date.getDate() + days)
  return toDateInputValue(date)
}

const settlementSlice = createSlice({
  name: 'settlements',
  initialState: { items: [
    { id: 's1', person: 'Aarav Sharma', direction: 'you-owe', amount: 3150, groupName: 'Weekend in Goa', dueDate: daysFromNow(2), status: 'pending' },
    { id: 's2', person: 'Meera Iyer', direction: 'you-owe', amount: 460, groupName: 'Flat 4B', dueDate: daysFromNow(4), status: 'pending' },
    { id: 's3', person: 'Riya Kapoor', direction: 'you-owe', amount: 240, groupName: 'Design team', dueDate: daysFromNow(6), status: 'pending' },
    { id: 's4', person: 'Kabir Shah', direction: 'you-owe', amount: 336, groupName: 'Design team', dueDate: daysFromNow(7), status: 'pending' },
    { id: 's5', person: 'Aarav Sharma', direction: 'you-are-owed', amount: 3210, groupName: 'Weekend in Goa', dueDate: daysFromNow(2), status: 'pending' },
    { id: 's6', person: 'Meera Iyer', direction: 'you-are-owed', amount: 1640, groupName: 'Flat 4B', dueDate: daysFromNow(4), status: 'pending' },
    { id: 's7', person: 'Riya Kapoor', direction: 'you-are-owed', amount: 735, groupName: 'Weekend in Goa', dueDate: daysFromNow(6), status: 'pending' },
    { id: 's8', person: 'Kabir Shah', direction: 'you-are-owed', amount: 5967, groupName: 'Flat 4B', dueDate: daysFromNow(7), status: 'pending' },
  ] as Settlement[] },
  reducers: {
    settle(state, action: PayloadAction<string>) {
      const item = state.items.find((settlement) => settlement.id === action.payload)
      if (item) item.status = 'settled'
    },
    addSettlement(state, action: PayloadAction<Settlement>) {
      state.items.unshift(action.payload)
    },
  },
})

export const { settle, addSettlement } = settlementSlice.actions
export default settlementSlice.reducer