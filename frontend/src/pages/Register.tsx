import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { ArrowRight, Eye, EyeOff, LockKeyhole, Mail, UserRound } from 'lucide-react'
import toast from 'react-hot-toast'
import { useAppDispatch } from '../hooks/useRedux'
import { signIn } from '../redux/authSlice'
import { useAuth } from '../hooks/useAuth'
import { registerSchema } from '../utils/validation'
import type { z } from 'zod'

type RegisterValues = z.infer<typeof registerSchema>

export default function Register() {
  const [showPassword, setShowPassword] = useState(false)
  const { user } = useAuth()
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const form = useForm<RegisterValues>({ resolver: zodResolver(registerSchema), defaultValues: { name: '', email: '', password: '', confirmPassword: '' } })

  if (user) return <Navigate to="/" replace />

  const onSubmit = form.handleSubmit((values) => {
    dispatch(signIn({ user: { id: crypto.randomUUID(), name: values.name.trim(), email: values.email }, remember: true }))
    toast.success('Your account is ready. Let’s get started!')
    navigate('/', { replace: true })
  })

  return (
    <main className="auth-page">
      <section className="auth-art">
        <Link to="/login" className="brand-lockup"><div className="brand-mark">s<span>.</span></div><span className="brand-word">settle<span>up</span></span></Link>
        <div className="auth-art-copy"><div className="eyebrow light-eyebrow">A LITTLE LESS “WHO OWES WHO?”</div><h1>Make room<br />for <span>the good stuff.</span></h1><p>Bring your people together, share the everyday, and leave the calculations to us.</p></div>
        <div className="auth-illustration" aria-hidden="true"><div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="orbit-center">s<span>.</span></div><div className="orbit-pill pill-one">↗ ₹2,450</div><div className="orbit-pill pill-two">✓ all settled</div><div className="orbit-avatar orb-a">A</div><div className="orbit-avatar orb-b">M</div><div className="orbit-avatar orb-c">R</div></div>
        <div className="auth-art-foot"><span>Simple splits, happy friendships.</span><span>✳ &nbsp;Thoughtfully made for you</span></div>
      </section>
      <section className="auth-form-side">
        <div className="auth-mobile-brand"><Link to="/login" className="brand-lockup"><div className="brand-mark">s<span>.</span></div><span className="brand-word">settle<span>up</span></span></Link></div>
        <div className="auth-form-wrap">
          <div className="auth-heading"><div className="eyebrow">YOUR NEXT CHAPTER</div><h2>Create your account</h2><p>A better way to share the little things.</p></div>
          <form onSubmit={onSubmit} className="form-stack">
            <label className="field-label">Full name<div className="input-with-icon"><UserRound size={17} /><input autoComplete="name" placeholder="How should we call you?" {...form.register('name')} /></div>{form.formState.errors.name && <span className="field-error">{form.formState.errors.name.message}</span>}</label>
            <label className="field-label">Email address<div className="input-with-icon"><Mail size={17} /><input type="email" autoComplete="email" placeholder="you@example.com" {...form.register('email')} /></div>{form.formState.errors.email && <span className="field-error">{form.formState.errors.email.message}</span>}</label>
            <label className="field-label">Password<div className="input-with-icon"><LockKeyhole size={17} /><input type={showPassword ? 'text' : 'password'} autoComplete="new-password" placeholder="At least 8 characters" {...form.register('password')} /><button type="button" className="password-toggle" onClick={() => setShowPassword(!showPassword)} aria-label={showPassword ? 'Hide password' : 'Show password'}>{showPassword ? <EyeOff size={17} /> : <Eye size={17} />}</button></div>{form.formState.errors.password && <span className="field-error">{form.formState.errors.password.message}</span>}</label>
            <label className="field-label">Confirm password<div className="input-with-icon"><LockKeyhole size={17} /><input type="password" autoComplete="new-password" placeholder="One more time, just to be sure" {...form.register('confirmPassword')} /></div>{form.formState.errors.confirmPassword && <span className="field-error">{form.formState.errors.confirmPassword.message}</span>}</label>
            <button type="submit" className="button button-primary auth-submit" disabled={form.formState.isSubmitting}>Create account <ArrowRight size={17} /></button>
          </form>
          <p className="auth-legal">By joining, you agree to our <button onClick={() => toast('Terms of service will be available soon.')}>Terms</button> and <button onClick={() => toast('Privacy policy will be available soon.')}>Privacy Policy</button>.</p>
          <p className="auth-switch">Already have an account? <Link to="/login">Sign in <ArrowRight size={14} /></Link></p>
        </div>
        <div className="auth-trust">✳ &nbsp;Built for the moments that matter.</div>
      </section>
    </main>
  )
}