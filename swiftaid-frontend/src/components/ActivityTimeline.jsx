import { timeAgo, useNow } from '../hooks/useNow'

const DOT = {
  alert: 'bg-crit', review: 'bg-warn', report: 'bg-info', unit: 'bg-accent', dispatch: 'bg-accent', done: 'bg-ok',
}

export default function ActivityTimeline({ activity }) {
  const now = useNow()
  return (
    <section aria-label="Activity" className="rounded-md border border-line bg-ink-800">
      <h2 className="border-b border-line px-3 py-2 text-sm font-semibold text-slate-100">Activity</h2>
      {activity.length === 0 ? (
        <p className="p-4 text-sm text-slate-400">Nothing has happened yet in this session.</p>
      ) : (
        <ol className="px-3 py-2">
          {[...activity].sort((a, b) => b.at - a.at).map((a) => (
            <li key={a.id} className="flex gap-3 py-1.5">
              <span className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${DOT[a.kind] || 'bg-slate-500'}`} aria-hidden="true" />
              <div>
                <div className="text-sm text-slate-200">{a.text}</div>
                <div className="text-xs text-slate-500">{timeAgo(a.at, now)}</div>
              </div>
            </li>
          ))}
        </ol>
      )}
    </section>
  )
}
