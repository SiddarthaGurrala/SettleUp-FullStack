import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { User } from '../types'

interface AuthState {
  user: User | null
}

interface SignInPayload {
  user: User
  remember: boolean
}

const storedUser = localStorage.getItem('settleup_user') ?? sessionStorage.getItem('settleup_user')
let initialUser: User | null = null
if (storedUser) {
  try {
    initialUser = JSON.parse(storedUser) as User
  } catch {
    localStorage.removeItem('settleup_user')
    sessionStorage.removeItem('settleup_user')
  }
}

const authSlice = createSlice({
  name: 'auth',
  initialState: { user: initialUser } as AuthState,
  reducers: {
    signIn(state, action: PayloadAction<SignInPayload>) {
      state.user = action.payload.user
      localStorage.removeItem('settleup_user')
      sessionStorage.removeItem('settleup_user')
      const storage = action.payload.remember ? localStorage : sessionStorage
      storage.setItem('settleup_user', JSON.stringify(action.payload.user))
    },
    signOut(state) {
      state.user = null
      localStorage.removeItem('settleup_user')
      sessionStorage.removeItem('settleup_user')
    },
  },
})

export const { signIn, signOut } = authSlice.actions
export default authSlice.reducer