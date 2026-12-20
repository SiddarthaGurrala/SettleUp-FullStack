import { useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Sidebar from '../components/Sidebar'
import ExpenseForm from '../components/ExpenseForm'

export interface DashboardOutletContext {
  openExpense: () => void
  search: string
}

export default function DashboardLayout() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [expenseOpen, setExpenseOpen] = useState(false)
  const [search, setSearch] = useState('')
  const location = useLocation()

  return (
    <div className="app-shell">
      <Sidebar open={menuOpen} onClose={() => setMenuOpen(false)} />
      <div className="main-column">
        <Navbar onMenuClick={() => setMenuOpen(true)} onAddExpense={() => setExpenseOpen(true)} onSearch={setSearch} />
        <main className="main-content page-enter" key={location.pathname}>
          <Outlet context={{ openExpense: () => setExpenseOpen(true), search } satisfies DashboardOutletContext} />
        </main>
      </div>
      {expenseOpen && <ExpenseForm onClose={() => setExpenseOpen(false)} />}
    </div>
  )
}