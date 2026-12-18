import { Link } from 'react-router-dom'
import SimulationBanner from '../components/SimulationBanner'

export default function Placeholder({ title, phase, standalone = false }) {
  const body = (
    <div className="mx-auto max-w-md py-16 text-center">
      <h1 className="text-xl font-semibold text-white">{title}</h1>
      <p className="mt-2 text-slate-400">This screen is built in phase {phase} of the frontend plan.</p>
      <Link to={standalone ? '/login' : '/dashboard'} className="mt-4 inline-block rounded bg-accent px-3 py-1.5 text-sm font-medium text-white hover:bg-blue-500">
        {standalone ? 'Back to role selection' : 'Back to dashboard'}
      </Link>
    </div>
  )
  return standalone ? <div className="min-h-full"><SimulationBanner />{body}</div> : body
}
