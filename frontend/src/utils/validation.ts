import { z } from 'zod'

export const loginSchema = z.object({
  email: z.email('Enter a valid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  remember: z.boolean(),
})

export const registerSchema = z.object({
  name: z.string().trim().min(2, 'Name must be at least 2 characters'),
  email: z.email('Enter a valid email address'),
  password: z.string().min(8, 'Use at least 8 characters'),
  confirmPassword: z.string(),
}).refine((values) => values.password === values.confirmPassword, {
  message: 'Passwords do not match',
  path: ['confirmPassword'],
})

export const expenseSchema = z.object({
  title: z.string().trim().min(2, 'Add a short description'),
  groupId: z.string().min(1, 'Choose a group'),
  category: z.enum(['Food & drink', 'Home', 'Travel', 'Transport', 'Shopping', 'Other']),
  amount: z.coerce.number().positive('Amount must be greater than zero'),
  paidByYou: z.coerce.number().min(0, 'Enter a valid amount'),
  yourShare: z.coerce.number().min(0, 'Enter a valid amount'),
}).refine((values) => values.paidByYou <= values.amount, {
  message: 'Your payment cannot exceed the total amount',
  path: ['paidByYou'],
}).refine((values) => values.yourShare <= values.amount, {
  message: 'Your share cannot exceed the total amount',
  path: ['yourShare'],
})