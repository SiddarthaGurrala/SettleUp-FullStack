import { useState } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { ArrowRight, Eye, EyeOff, LockKeyhole, Mail, ShieldCheck, UsersRound } from 'lucide-react'
import toast from 'react-hot-toast'
import { useAppDispatch } from '../hooks/useRedux'
import { signIn } from '../redux/authSlice'
import { useAuth } from '../hooks/useAuth'
import { loginSchema } from '../utils/validation'
import type { z } from 'zod'

type LoginValues = z.infer<typeof loginSchema>

export default function Login() {
  const [showPassword, setShowPassword] = useState(false)
  const { user } = useAuth()
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const location = useLocation()
  const form = useForm<LoginValues>({ resolver: zodResolver(loginSchema), defaultValues: { email: '', password: '', remember: false } })
  const destination = (location.state as { from?: { pathname?: string } } | null)?.from?.pathname ?? '/'

  if (user) return <Navigate to="/" replace />

  const onSubmit = form.handleSubmit((values) => {
    const name = values.email.split('@')[0].split(/[._-]/).map((part) => part.charAt(0).toUpperCase() + part.slice(1)).join(' ')
    dispatch(signIn({ user: { id: crypto.randomUUID(), name: name || 'SettleUp user', email: values.email }, remember: values.remember }))
    toast.success('Welcome back. You’re all caught up.')
    navigate(destination, { replace: true })
  })

  const demoLogin = () => {
    dispatch(signIn({ user: { id: 'demo-user', name: 'Siddharth Rao', email: 'siddharth@example.com' }, remember: true }))
    toast.success('Welcome to your demo workspace')
    navigate(destination, { replace: true })
  }

  return (
    <main className="auth-page">
      <section className="auth-art">
        <Link to="/login" className="brand-lockup"><div className="brand-mark">s<span>.</span></div><span className="brand-word">settle<span>up</span></span></Link>
        <div className="auth-art-copy"><div className="eyebrow light-eyebrow">MONEY, MINUS THE AWKWARD</div><h1>Good times.<br /><span>Clear tabs.</span></h1><p>All the shared moments, without the mental math. Get back to what really matters.</p></div>
        <div className="auth-illustration" aria-hidden="true"><div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="orbit-center">s<span>.</span></div><div className="orbit-pill pill-one">↗ ₹2,450</div><div className="orbit-pill pill-two">✓ all settled</div><div className="orbit-avatar orb-a">A</div><div className="orbit-avatar orb-b">M</div><div className="orbit-avatar orb-c">R</div></div>
        <div className="auth-art-foot"><span>Simple splits, happy friendships.</span><span>✳ &nbsp;Thoughtfully made for you</span></div>
      </section>
      <section className="auth-form-side">
        <div className="auth-mobile-brand"><Link to="/login" className="brand-lockup"><div className="brand-mark">s<span>.</span></div><span className="brand-word">settle<span>up</span></span></Link></div>
        <div className="auth-form-wrap">
          <div className="auth-heading"><div className="eyebrow">WELCOME BACK</div><h2>Sign in to SettleUp</h2><p>Your people, plans and balances are right where you left them.</p></div>
          <form onSubmit={onSubmit} className="form-stack">
            <label className="field-label">Email address<div className="input-with-icon"><Mail size={17} /><input type="email" autoComplete="email" placeholder="you@example.com" {...form.register('email')} /></div>{form.formState.errors.email && <span className="field-error">{form.formState.errors.email.message}</span>}</label>
            <label className="field-label">Password<div className="input-with-icon"><LockKeyhole size={17} /><input type={showPassword ? 'text' : 'password'} autoComplete="current-password" placeholder="Enter your password" {...form.register('password')} /><button type="button" className="password-toggle" onClick={() => setShowPassword(!showPassword)} aria-label={showPassword ? 'Hide password' : 'Show password'}>{showPassword ? <EyeOff size={17} /> : <Eye size={17} />}</button></div>{form.formState.errors.password && <span className="field-error">{form.formState.errors.password.message}</span>}</label>
            <div className="auth-options"><label className="checkbox-label"><input type="checkbox" {...form.register('remember')} /> Remember me</label><button type="button" className="text-button" onClick={() => toast('Password reset is available when your account is connected.')}>Forgot password?</button></div>
            <button type="submit" className="button button-primary auth-submit" disabled={form.formState.isSubmitting}>Sign in <ArrowRight size={17} /></button>
          </form>
          <div className="auth-divider"><span>or explore the demo</span></div>
          <button type="button" className="button demo-button" onClick={demoLogin}><UsersRound size={17} /> Continue with demo account</button>
          <p className="auth-switch">New around here? <Link to="/register">Create an account <ArrowRight size={14} /></Link></p>
        </div>
        <div className="auth-trust"><ShieldCheck size={16} /> Demo sessions stay in this browser.</div>
      </section>
    </main>
  )
}