import { useEffect, useState } from 'react'

// Re-renders on an interval so relative times ("2 min ago") and the clock stay fresh.
export function useNow(intervalMs = 15000) {
  const [now, setNow] = useState(Date.now())
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), intervalMs)
    return () => clearInterval(id)
  }, [intervalMs])
  return now
}

export function timeAgo(ts, now = Date.now()) {
  const mins = Math.max(0, Math.round((now - ts) / 60000))
  if (mins < 1) return 'just now'
  if (mins < 60) return `${mins} min ago`
  const h = Math.floor(mins / 60)
  return `${h} h ${mins % 60} min ago`
}
