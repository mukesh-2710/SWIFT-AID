import { Camera, UserRound } from 'lucide-react'
import { SeverityBadge, StatusBadge } from './Badges'
import { timeAgo, useNow } from '../hooks/useNow'

const ORDER = { critical: 0, moderate: 1, minor: 2 }

function IncidentRow({ incident, now }) {
  const Source = incident.source === 'camera' ? Camera : UserRound
  return (
    <li className="border-b border-line px-3 py-2.5 last:border-b-0">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <SeverityBadge severity={incident.severity} />
          <span className="text-sm font-medium text-slate-100">{incident.title}</span>
        </div>
        <StatusBadge status={incident.status} />
      </div>
      <div className="mt-1 text-sm text-slate-400">{incident.location}</div>
      <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-0.5 text-xs text-slate-500">
        <span className="flex items-center gap-1">
          <Source size={12} aria-hidden="true" />
          {incident.source === 'camera' ? `Camera ${incident.sourceRef}` : `Citizen ${incident.sourceRef}`}
        </span>
        {incident.confidence != null && <span>Model score {incident.confidence.toFixed(2)}</span>}
        <span>{timeAgo(incident.createdAt, now)}</span>
        <span>{incident.id}</span>
      </div>
    </li>
  )
}

export default function IncidentFeed({ incidents, limit }) {
  const now = useNow()
  const sorted = [...incidents]
    .filter((i) => !['COMPLETED', 'FALSE_ALARM'].includes(i.status))
    .sort((a, b) => ORDER[a.severity] - ORDER[b.severity] || b.createdAt - a.createdAt)
  const shown = limit ? sorted.slice(0, limit) : sorted

  return (
    <section aria-label="Incident feed" className="flex min-h-0 flex-col rounded-md border border-line bg-ink-800">
      <h2 className="border-b border-line px-3 py-2 text-sm font-semibold text-slate-100">Incident feed</h2>
      {shown.length === 0 ? (
        <p className="p-4 text-sm text-slate-400">No open incidents. New detections and citizen reports will appear here.</p>
      ) : (
        <ul className="overflow-y-auto">{shown.map((i) => <IncidentRow key={i.id} incident={i} now={now} />)}</ul>
      )}
    </section>
  )
}
