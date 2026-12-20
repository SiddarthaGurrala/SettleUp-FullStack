import { NavLink, useNavigate } from 'react-router-dom'
import { CircleHelp, LayoutDashboard, LogOut, Settings, Users, WalletCards, X, HandCoins } from 'lucide-react'
import toast from 'react-hot-toast'
import { useAppDispatch, useAppSelector } from '../hooks/useRedux'
import { signOut } from '../redux/authSlice'

const links = [
  { to: '/', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/groups', label: 'My groups', icon: Users },
  { to: '/expenses', label: 'Expenses', icon: WalletCards },
  { to: '/settlements', label: 'Settlements', icon: HandCoins },
  { to: '/settings', label: 'Settings', icon: Settings },
]

interface SidebarProps {
  open: boolean
  onClose: () => void
}

export default function Sidebar({ open, onClose }: SidebarProps) {
  const dispatch = useAppDispatch()
  const pendingCount = useAppSelector((state) => state.settlements.items.filter((item) => item.status === 'pending').length)
  const navigate = useNavigate()
  const logout = () => {
    dispatch(signOut())
    navigate('/login')
  }

  return (
    <>
      {open && <button className="mobile-scrim" aria-label="Close navigation" onClick={onClose} />}
      <aside className={`sidebar ${open ? 'sidebar-open' : ''}`}>
        <div className="brand-row">
          <div className="brand-mark">s<span>.</span></div>
          <span className="brand-word">settle<span>up</span></span>
          <button className="icon-button sidebar-close" aria-label="Close navigation" onClick={onClose}><X size={18} /></button>
        </div>
        <div className="workspace-label">WORKSPACE</div>
        <nav className="side-nav">
          {links.map(({ to, label, icon: Icon, end }) => (
            <NavLink key={to} to={to} end={end} onClick={onClose} className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              <Icon size={18} strokeWidth={1.8} /><span>{label}</span>
              {label === 'Settlements' && pendingCount > 0 && <span className="nav-count">{pendingCount}</span>}
            </NavLink>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="help-card">          <div className="help-icon"><CircleHelp size={17} /></div><strong>Need a hand?</strong><span>Our team is here to help.</span><button type="button" onClick={() => toast('The help centre will be available soon.')}>Visit help centre <span>↗</span></button></div>
          <button className="nav-link logout-link" onClick={logout}><LogOut size={18} strokeWidth={1.8} /><span>Log out</span></button>
          <div className="sidebar-footnote">Made for sharing good things <span>♥</span></div>
        </div>
      </aside>
    </>
  )
}