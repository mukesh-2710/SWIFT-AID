import { AlertTriangle, Info, Siren } from 'lucide-react'

const SEVERITY = {
  critical: { label: 'Critical', cls: 'bg-crit-soft text-red-300 border-crit/40', Icon: Siren },
  moderate: { label: 'Moderate', cls: 'bg-warn-soft text-amber-300 border-warn/40', Icon: AlertTriangle },
  minor: { label: 'Minor', cls: 'bg-info-soft text-sky-300 border-info/40', Icon: Info },
}

export function SeverityBadge({ severity }) {
  const s = SEVERITY[severity] || SEVERITY.minor
  return (
    <span className={`inline-flex items-center gap-1 rounded border px-1.5 py-0.5 text-xs font-medium ${s.cls}`}>
      <s.Icon size={12} aria-hidden="true" /> {s.label}
    </span>
  )
}

const STATUS = {
  UNCONFIRMED: { label: 'Needs review', cls: 'bg-warn-soft text-amber-300' },
  CONFIRMED: { label: 'Confirmed', cls: 'bg-accent-soft text-blue-300' },
  ASSIGNED: { label: 'Assigned', cls: 'bg-accent-soft text-blue-300' },
  EN_ROUTE: { label: 'En route', cls: 'bg-warn-soft text-amber-300' },
  ON_SCENE: { label: 'On scene', cls: 'bg-crit-soft text-red-300' },
  TRANSPORTING: { label: 'Transporting', cls: 'bg-info-soft text-sky-300' },
  COMPLETED: { label: 'Completed', cls: 'bg-ok-soft text-green-300' },
  FALSE_ALARM: { label: 'False alarm', cls: 'bg-ink-700 text-slate-400' },
  AVAILABLE: { label: 'Available', cls: 'bg-ok-soft text-green-300' },
  OFFLINE: { label: 'Offline', cls: 'bg-ink-700 text-slate-400' },
}

export function StatusBadge({ status }) {
  const s = STATUS[status] || { label: status, cls: 'bg-ink-700 text-slate-300' }
  return <span className={`inline-block rounded px-1.5 py-0.5 text-xs font-medium ${s.cls}`}>{s.label}</span>
}
