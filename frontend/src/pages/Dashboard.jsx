import StatsHeader from '../components/StatsHeader'
import MapView from '../components/MapView'
import IncidentFeed from '../components/IncidentFeed'
import FleetSummary from '../components/FleetSummary'
import ActivityTimeline from '../components/ActivityTimeline'
import { useApp } from '../context/AppContext'
import { AlertCircle, Loader2 } from 'lucide-react'

export default function Dashboard() {
  const { loading, error, incidents, ambulances, hospitals, activity, reload } = useApp()

  if (loading) {
    return (
      <div role="status" className="flex h-64 items-center justify-center gap-2 text-slate-400">
        <Loader2 className="animate-spin" size={18} aria-hidden="true" /> Loading the control room…
      </div>
    )
  }
  if (error) {
    return (
      <div role="alert" className="mx-auto mt-16 max-w-md rounded-md border border-crit/40 bg-crit-soft p-4 text-sm text-red-200">
        <div className="flex items-center gap-2 font-semibold"><AlertCircle size={16} aria-hidden="true" /> Could not load data</div>
        <p className="mt-1">{error}. Check the connection and try again.</p>
        <button onClick={reload} className="mt-3 rounded bg-crit px-3 py-1.5 font-medium text-white hover:bg-red-600">Retry</button>
      </div>
    )
  }

  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-4">
      <StatsHeader incidents={incidents} ambulances={ambulances} />
      <div className="grid gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2"><MapView incidents={incidents} ambulances={ambulances} hospitals={hospitals} height="h-[26rem]" /></div>
        <IncidentFeed incidents={incidents} limit={5} />
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <FleetSummary ambulances={ambulances} />
        <ActivityTimeline activity={activity} />
      </div>
    </div>
  )
}
