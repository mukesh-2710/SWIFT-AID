import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { api } from '../services/mockApi'

const AppCtx = createContext(null)

export const ROLES = {
  dispatcher: { label: 'Dispatcher', home: '/dashboard' },
  driver: { label: 'Driver', home: '/driver' },
  admin: { label: 'Admin', home: '/dashboard' },
}

function readRole() {
  try {
    const r = sessionStorage.getItem('swiftaid-role')
    return r && ROLES[r] ? r : null
  } catch {
    return null
  }
}

export function AppProvider({ children }) {
  const [role, setRoleState] = useState(readRole)
  const [state, setState] = useState({ loading: true, error: null, incidents: [], ambulances: [], hospitals: [], activity: [] })

  const load = useCallback(async () => {
    setState((s) => ({ ...s, loading: true, error: null }))
    try {
      const data = await api.getSnapshot()
      setState({ loading: false, error: null, ...data })
    } catch (e) {
      setState((s) => ({ ...s, loading: false, error: e.message || 'Could not load data' }))
    }
  }, [])

  useEffect(() => { load() }, [load])

  const setRole = useCallback((r) => {
    setRoleState(r)
    try {
      if (r) sessionStorage.setItem('swiftaid-role', r)
      else sessionStorage.removeItem('swiftaid-role')
    } catch { /* storage may be unavailable; role stays in memory */ }
  }, [])

  const value = useMemo(() => ({ ...state, role, setRole, reload: load }), [state, role, setRole, load])
  return <AppCtx.Provider value={value}>{children}</AppCtx.Provider>
}

export function useApp() {
  const ctx = useContext(AppCtx)
  if (!ctx) throw new Error('useApp must be used inside AppProvider')
  return ctx
}
