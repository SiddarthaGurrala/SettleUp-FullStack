import { useState } from 'react'
import { Bell, ChevronDown, Menu, Plus, Search, Sparkles } from 'lucide-react'
import toast from 'react-hot-toast'
import { useAuth } from '../hooks/useAuth'

interface NavbarProps {
  onMenuClick: () => void
  onAddExpense: () => void
  onSearch: (value: string) => void
}

export default function Navbar({ onMenuClick, onAddExpense, onSearch }: NavbarProps) {
  const { user } = useAuth()
  const [query, setQuery] = useState('')
  const initials = user?.name.split(/\s+/).map((part) => part[0]).slice(0, 2).join('').toUpperCase() ?? 'S'

  return (
    <header className="topbar">
      <button className="icon-button mobile-menu" onClick={onMenuClick} aria-label="Open navigation"><Menu size={20} /></button>
      <div className="search-wrap"><Search size={17} /><input value={query} onChange={(event) => { setQuery(event.target.value); onSearch(event.target.value) }} placeholder="Search expenses, groups..." aria-label="Search expenses and groups" /><kbd>⌘ K</kbd></div>
      <div className="topbar-actions">
        <div className="topbar-note"><Sparkles size={15} /> <span>Good things are better shared</span></div>
        <button className="icon-button notification-button" aria-label="Notifications" onClick={() => toast.success('You’re all caught up!')}><Bell size={18} /><i /></button>
        <button className="avatar avatar-user" aria-label={`${user?.name ?? 'Your'} profile`} title={user?.name}>{initials}<ChevronDown size={13} /></button>
        <button className="button button-primary topbar-add" onClick={onAddExpense}><Plus size={17} /> Add expense</button>
      </div>
    </header>
  )
}