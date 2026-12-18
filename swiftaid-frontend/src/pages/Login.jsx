import { useNavigate, Link } from 'react-router-dom'
import { ClipboardCheck, Shield, Truck } from 'lucide-react'
import SimulationBanner from '../components/SimulationBanner'
import { ROLES, useApp } from '../context/AppContext'

const CARDS = [
  { key: 'dispatcher', Icon: ClipboardCheck, text: 'Review alerts, confirm incidents and assign units.' },
  { key: 'driver', Icon: Truck, text: 'See your assigned task and update its status.' },
  { key: 'admin', Icon: Shield, text: 'See every screen, including fleet and analytics.' },
]

export default function Login() {
  const { setRole } = useApp()
  const navigate = useNavigate()
  const choose = (key) => { setRole(key); navigate(ROLES[key].home) }

  return (
    <div className="flex min-h-full flex-col">
      <SimulationBanner />
      <div className="mx-auto flex w-full max-w-lg flex-1 flex-col justify-center px-5 py-10">
        <h1 className="text-3xl font-semibold tracking-tight text-white">Swift<span className="text-accent">Aid</span></h1>
        <p className="mt-2 text-slate-400">
          A coordination prototype for emergency response in Hyderabad. Choose a role to explore the demo. No sign-in is needed.
        </p>
        <div className="mt-6 flex flex-col gap-2">
          {CARDS.map(({ key, Icon, text }) => (
            <button
              key={key}
              onClick={() => choose(key)}
              className="flex items-center gap-3 rounded-md border border-line bg-ink-800 px-4 py-3 text-left hover:border-accent hover:bg-ink-700"
            >
              <Icon size={20} className="text-accent" aria-hidden="true" />
              <span>
                <span className="block font-medium text-slate-100">Continue as {ROLES[key].label.toLowerCase()}</span>
                <span className="block text-sm text-slate-400">{text}</span>
              </span>
            </button>
          ))}
        </div>
        <p className="mt-6 text-sm text-slate-400">
          Witnessed an accident in the demo? <Link to="/report" className="text-blue-300 underline">Open the citizen report page</Link>.
        </p>
      </div>
    </div>
  )
}
