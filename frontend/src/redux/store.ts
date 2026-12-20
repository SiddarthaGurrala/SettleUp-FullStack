import { configureStore } from '@reduxjs/toolkit'
import authReducer from './authSlice'
import expenseReducer from './expenseSlice'
import groupReducer from './groupSlice'
import settlementReducer from './settlementSlice'

export const store = configureStore({
  reducer: {
    auth: authReducer,
    expenses: expenseReducer,
    groups: groupReducer,
    settlements: settlementReducer,
  },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch