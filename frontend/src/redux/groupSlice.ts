import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { Group } from '../types'

const seedGroups: Group[] = [
  { id: 'g1', name: 'Weekend in Goa', subtitle: 'A little sunshine, a lot of memories', members: ['You', 'Aarav', 'Meera', 'Riya'], color: 'mint', icon: '✳' },
  { id: 'g2', name: 'Flat 4B', subtitle: 'The usual household things', members: ['You', 'Meera', 'Kabir'], color: 'lavender', icon: '⌂' },
  { id: 'g3', name: 'Design team', subtitle: 'Lunches, coffees & more', members: ['You', 'Riya', 'Aarav', 'Kabir', 'Meera'], color: 'peach', icon: '✧' },
]

const groupSlice = createSlice({
  name: 'groups',
  initialState: { items: seedGroups },
  reducers: {
    addGroup(state, action: PayloadAction<Group>) {
      state.items.unshift(action.payload)
    },
  },
})

export const { addGroup } = groupSlice.actions
export default groupSlice.reducer