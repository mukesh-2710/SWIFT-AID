import { nationalContext } from '../data/seed'

function Stat({ value, label, tone }) {
  return (
    <div className="flex-1 px-4 py-3">
      <div className={`text-2xl font-semibold ${tone}`}>{value}</div>
      <div className="text-xs text-slate-400">{label}</div>
    </div>
  )
}

export default function StatsHeader({ incidents, ambulances }) {
  const open = incidents.filter((i) => !['COMPLETED', 'FALSE_ALARM'].includes(i.status))
  const critical = open.filter((i) => i.severity === 'critical').length
  const review = incidents.filter((i) => i.status === 'UNCONFIRMED').length
  const available = ambulances.filter((a) => a.status === 'AVAILABLE').length
  const busy = ambulances.filter((a) => ['EN_ROUTE', 'ON_SCENE', 'TRANSPORTING', 'ASSIGNED'].includes(a.status)).length

  return (
    <section aria-label="Key figures" className="rounded-md border border-line bg-ink-800">
      <div className="flex flex-wrap divide-x divide-line">
        <Stat value={critical} label="Critical open" tone="text-red-300" />
        <Stat value={review} label="Waiting for review" tone="text-amber-300" />
        <Stat value={open.length} label="Open incidents" tone="text-slate-100" />
        <Stat value={available} label="Units available" tone="text-green-300" />
        <Stat value={busy} label="Units on a task" tone="text-blue-300" />
      </div>
      <div className="border-t border-line px-4 py-1.5 text-xs text-slate-500">
        National context: {nationalContext.deaths.toLocaleString('en-IN')} road deaths in {nationalContext.year} ({nationalContext.source}). Dashboard figures above are simulated.
      </div>
    </section>
  )
}
