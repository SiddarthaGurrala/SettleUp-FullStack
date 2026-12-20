export interface User {
  id: string
  name: string
  email: string
}

export interface Expense {
  id: string
  title: string
  groupId: string
  groupName: string
  category: 'Food & drink' | 'Home' | 'Travel' | 'Transport' | 'Shopping' | 'Other'
  date: string
  amount: number
  paidBy: string
  paidByYou: number
  yourShare: number
  color: string
}

export interface Group {
  id: string
  name: string
  subtitle: string
  members: string[]
  color: string
  icon: string
}

export interface Settlement {
  id: string
  person: string
  direction: 'you-owe' | 'you-are-owed'
  amount: number
  groupName: string
  dueDate: string
  status: 'pending' | 'settled'
}