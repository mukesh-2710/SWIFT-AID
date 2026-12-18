import { MapContainer, Marker, Popup, TileLayer } from 'react-leaflet'
import L from 'leaflet'
import { HYDERABAD_CENTER } from '../data/seed'

// Pins are drawn as small coloured SVG discs so no image files are needed.
function pin(color, glyph, pulse = false) {
  const html = `
    <div style="position:relative;width:26px;height:26px">
      ${pulse ? `<span class="pin-pulse" style="position:absolute;inset:0;border-radius:9999px;background:${color}"></span>` : ''}
      <span style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;border-radius:9999px;background:${color};border:2px solid #0b1424;color:#fff;font:700 12px system-ui">${glyph}</span>
    </div>`
  return L.divIcon({ html, className: 'swift-pin', iconSize: [26, 26], iconAnchor: [13, 13], popupAnchor: [0, -12] })
}

const SEV_COLOR = { critical: '#ef4444', moderate: '#f59e0b', minor: '#38bdf8' }
const AMB_COLOR = { AVAILABLE: '#22c55e', EN_ROUTE: '#f59e0b', ON_SCENE: '#ef4444', TRANSPORTING: '#38bdf8', OFFLINE: '#64748b' }

export function MapLegend() {
  const item = (c, t) => (
    <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full" style={{ background: c }} aria-hidden="true" />{t}</span>
  )
  return (
    <div className="flex flex-wrap gap-x-4 gap-y-1 border-t border-line bg-ink-800 px-3 py-2 text-xs text-slate-300">
      {item('#ef4444', 'Incident')}
      {item('#22c55e', 'Ambulance available')}
      {item('#f59e0b', 'Ambulance on task')}
      {item('#3b82f6', 'Hospital')}
    </div>
  )
}

export default function MapView({ incidents, ambulances, hospitals, height = 'h-80' }) {
  const open = incidents.filter((i) => !['COMPLETED', 'FALSE_ALARM'].includes(i.status))
  return (
    <section aria-label="Live map" className="overflow-hidden rounded-md border border-line bg-ink-800">
      <div className={`${height} w-full`}>
        <MapContainer center={HYDERABAD_CENTER} zoom={11} scrollWheelZoom className="h-full w-full">
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          {hospitals.map((h) => (
            <Marker key={h.id} position={[h.lat, h.lng]} icon={pin('#3b82f6', 'H')}>
              <Popup>
                <strong>{h.name}</strong><br />Trauma level {h.traumaLevel}<br />ICU beds {h.icuBedsAvailable} (simulated)
              </Popup>
            </Marker>
          ))}
          {open.map((i) => (
            <Marker key={i.id} position={[i.lat, i.lng]} icon={pin(SEV_COLOR[i.severity], '!', i.severity === 'critical')}>
              <Popup><strong>{i.title}</strong><br />{i.location}<br />{i.id}</Popup>
            </Marker>
          ))}
          {ambulances.filter((a) => a.status !== 'OFFLINE').map((a) => (
            <Marker key={a.id} position={[a.lat, a.lng]} icon={pin(AMB_COLOR[a.status] || '#22c55e', '+')}>
              <Popup><strong>{a.id}</strong><br />{a.driver} · {a.capability}<br />{a.status.replace('_', ' ').toLowerCase()}</Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>
      <MapLegend />
    </section>
  )
}
