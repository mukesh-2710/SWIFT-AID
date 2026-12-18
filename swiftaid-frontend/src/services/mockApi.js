// Replaceable service layer. Every function mimics an async API call.
// To connect a real backend later, swap these implementations and keep the return shapes.
import { incidents, ambulances, hospitals, activity } from '../data/seed'

const wait = (ms) => new Promise((r) => setTimeout(r, ms))
const clone = (v) => JSON.parse(JSON.stringify(v))

export const api = {
  async getSnapshot() {
    await wait(500)
    // To demo the error state, open the app with ?fail=1 in the URL.
    if (typeof window !== 'undefined' && new URLSearchParams(window.location.search).get('fail') === '1') {
      throw new Error('Simulated network failure')
    }
    return clone({ incidents, ambulances, hospitals, activity })
  },
}
