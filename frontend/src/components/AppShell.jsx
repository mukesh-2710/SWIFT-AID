import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { BarChart3, ClipboardList, Gauge, LogOut, Siren, Truck, FileText, Smartphone, Menu, X } from 'lucide-react'
import { useState } from 'react'
import SimulationBanner from './SimulationBanner'
import { ROLES, useApp } from '../context/AppContext'
import { useNow } from '../hooks/useNow'

const NAV = [
  { to: '/dashboard', label: 'Dashboard', Icon: Gauge, roles: ['dispatcher', 'admin'] },
  { to: '/incidents', label: 'Incidents', Icon: Siren, roles: ['dispatcher', 'admin'] },
  { to: '/fleet', label: 'Fleet', Icon: Truck, roles: ['dispatcher', 'admin'] },
  { to: '/reports', label: 'Reports', Icon: ClipboardList, roles: ['dispatcher', 'admin'] },
  { to: '/analytics', label: 'Analytics', Icon: BarChart3, roles: ['dispatcher', 'admin'] },
  { to: '/driver', label: 'Driver console', Icon: Smartphone, roles: ['driver', 'admin'] },
  { to: '/report', label: 'Citizen report', Icon: FileText, roles: ['dispatcher', 'admin', 'driver'] },
]

export default function AppShell() {
  const { role, setRole } = useApp()
  const navigate = useNavigate()
  const now = useNow(1000)
  const [open, setOpen] = useState(false)
  const items = NAV.filter((n) => n.roles.includes(role))

  const signOut = () => { setRole(null); navigate('/login') }

  const nav = (
    <nav aria-label="Main" className="flex flex-col gap-0.5 p-3">
      {items.map(({ to, label, Icon }) => (
        <NavLink
          key={to}
          to={to}
          onClick={() => setOpen(false)}
          className={({ isActive }) =>
            `flex items-center gap-2.5 rounded px-3 py-2 text-sm transition-colors ${
              isActive ? 'bg-accent-soft text-white' : 'text-slate-400 hover:bg-ink-700 hover:text-slate-100'
            }`
          }
        >
          <Icon size={16} aria-hidden="true" /> {label}
        </NavLink>
      ))}
    </nav>
  )

  return (
    <div className="flex h-full flex-col">
      <SimulationBanner />
      <div className="flex min-h-0 flex-1">
        <aside className="hidden w-52 shrink-0 border-r border-line bg-ink-900 md:block">
          <div className="px-5 pb-2 pt-5 text-lg font-semibold tracking-tight text-white">
            Swift<span className="text-accent">Aid</span>
          </div>
          <div className="px-5 pb-2 text-xs text-slate-500">Hyderabad control room</div>
          {nav}
        </aside>

        {open && (
          <div className="fixed inset-0 z-[2000] md:hidden" role="dialog" aria-modal="true" aria-label="Menu">
            <button className="absolute inset-0 bg-black/60" aria-label="Close menu" onClick={() => setOpen(false)} />
            <div className="relative h-full w-60 bg-ink-900">
              <button className="absolute right-2 top-2 p-2 text-slate-400" aria-label="Close menu" onClick={() => setOpen(false)}>
                <X size={18} />
              </button>
              <div className="px-5 pb-2 pt-5 text-lg font-semibold text-white">Swift<span className="text-accent">Aid</span></div>
              {nav}
            </div>
          </div>
        )}

        <div className="flex min-w-0 flex-1 flex-col">
          <header className="flex items-center gap-3 border-b border-line bg-ink-900 px-4 py-2.5">
            <button className="p-1 text-slate-300 md:hidden" aria-label="Open menu" onClick={() => setOpen(true)}>
              <Menu size={20} />
            </button>
            <span className="flex items-center gap-1.5 text-xs text-green-300">
              <span className="h-2 w-2 rounded-full bg-ok" aria-hidden="true" /> Simulated feed
            </span>
            <span className="text-sm text-slate-400">{new Date(now).toLocaleTimeString('en-IN', { hour12: false })}</span>
            <div className="ml-auto flex items-center gap-3">
              <span className="rounded bg-ink-700 px-2 py-1 text-xs text-slate-300">{ROLES[role].label}</span>
              <button onClick={signOut} className="flex items-center gap-1 text-xs text-slate-400 hover:text-white">
                <LogOut size={14} aria-hidden="true" /> Switch role
              </button>
            </div>
          </header>
          <main className="min-h-0 flex-1 overflow-y-auto p-4">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  )
}
