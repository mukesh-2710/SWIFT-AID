import { StatusBadge } from './Badges'

export default function FleetSummary({ ambulances }) {
  return (
    <section aria-label="Fleet summary" className="rounded-md border border-line bg-ink-800">
      <h2 className="border-b border-line px-3 py-2 text-sm font-semibold text-slate-100">Fleet</h2>
      {ambulances.length === 0 ? (
        <p className="p-4 text-sm text-slate-400">No units registered.</p>
      ) : (
        <ul>
          {ambulances.map((a) => (
            <li key={a.id} className="flex items-center justify-between gap-2 border-b border-line px-3 py-2 last:border-b-0">
              <div>
                <div className="text-sm font-medium text-slate-100">{a.id}</div>
                <div className="text-xs text-slate-500">{a.driver} · {a.capability} · {a.area}</div>
              </div>
              <StatusBadge status={a.status} />
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
