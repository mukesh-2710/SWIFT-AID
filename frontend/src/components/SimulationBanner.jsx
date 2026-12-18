import { ShieldAlert } from 'lucide-react'

export default function SimulationBanner() {
  return (
    <div role="note" className="flex items-center justify-center gap-2 bg-warn px-3 py-1 text-xs font-semibold text-ink-950">
      <ShieldAlert size={14} aria-hidden="true" />
      Simulation mode. No real dispatch. All data is fictional.
    </div>
  )
}
