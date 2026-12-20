import { useState } from 'react'
import { Bell, Check, ChevronRight, CircleHelp, LockKeyhole, UserRound } from 'lucide-react'
import type { FormEvent } from 'react'
import toast from 'react-hot-toast'
import { useAppDispatch, useAppSelector } from '../hooks/useRedux'
import { signIn } from '../redux/authSlice'

export default function Settings() {
  const user = useAppSelector((state) => state.auth.user)
  const dispatch = useAppDispatch()
  const [name, setName] = useState(user?.name ?? '')
  const [email, setEmail] = useState(user?.email ?? '')
  const [emailUpdates, setEmailUpdates] = useState(true)
  const [reminders, setReminders] = useState(true)

  const save = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (name.trim().length < 2 || !email.includes('@')) {
      toast.error('Enter a name and a valid email address.')
      return
    }
    dispatch(signIn({ user: { id: user?.id ?? crypto.randomUUID(), name: name.trim(), email: email.trim() }, remember: localStorage.getItem('settleup_user') !== null }))
    toast.success('Your details have been saved.')
  }

  return <div className="content-page settings-page"><div className="page-heading"><div><div className="eyebrow">MAKE IT FEEL LIKE YOURS</div><h1>Settings</h1><p>Your account, your preferences. Nothing complicated.</p></div></div><div className="settings-layout"><nav className="settings-nav"><a className="selected" href="#profile"><UserRound size={17} /> Personal details</a><a href="#notifications"><Bell size={17} /> Notifications</a><a href="#privacy"><LockKeyhole size={17} /> Privacy & security</a><a href="#help"><CircleHelp size={17} /> Help & support</a></nav><div className="settings-content"><section className="panel settings-section" id="profile"><div className="panel-heading"><div><h2>Personal details</h2><p>The details your friends see in shared groups.</p></div><div className="settings-profile-avatar">{(user?.name ?? 'S').split(' ').map((part) => part[0]).slice(0, 2).join('').toUpperCase()}</div></div><form onSubmit={save} className="settings-form"><label className="field-label">Full name<input className="text-input" value={name} onChange={(event) => setName(event.target.value)} /></label><label className="field-label">Email address<input className="text-input" type="email" value={email} onChange={(event) => setEmail(event.target.value)} /></label><div className="settings-actions"><span>Your information is stored securely.</span><button type="submit" className="button button-primary"><Check size={16} /> Save changes</button></div></form></section><section className="panel settings-section" id="notifications"><div className="panel-heading"><div><h2>Notifications</h2><p>Only the helpful things, never the noise.</p></div></div><div className="setting-toggle-row"><div><strong>Expense updates</strong><span>Know when someone adds to a group.</span></div><button role="switch" aria-checked={emailUpdates} aria-label="Expense update notifications" className={`toggle ${emailUpdates ? 'on' : ''}`} onClick={() => setEmailUpdates(!emailUpdates)}><i /></button></div><div className="setting-toggle-row"><div><strong>Gentle reminders</strong><span>A friendly nudge when a settlement is due.</span></div><button role="switch" aria-checked={reminders} aria-label="Settlement reminders" className={`toggle ${reminders ? 'on' : ''}`} onClick={() => setReminders(!reminders)}><i /></button></div></section><section className="panel settings-section" id="privacy"><div className="panel-heading"><div><h2>Privacy & security</h2><p>Your shared spending stays between your group.</p></div></div><button className="settings-link" onClick={() => toast('Password management will be available when connected to your account provider.')}><div><LockKeyhole size={17} /><span><strong>Change password</strong><small>Keep your account safe and sound.</small></span></div><ChevronRight size={17} /></button></section></div></div></div>
}