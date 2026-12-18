# SWIFTAID frontend (Phase 1)

A frontend-only prototype of an emergency-response coordination dashboard for Hyderabad.
All incidents, ambulances, hospitals and figures are fictional. **No real dispatch happens.**
A "Simulation mode" banner is shown on every screen.

## Run it (Windows PowerShell)

```powershell
cd swiftaid-frontend
npm install
npm run dev
```

Open http://localhost:5173. Build check: `npm run build`.

## What works in Phase 1

- Role selector (Dispatcher, Driver, Admin). It is not real authentication.
- Control-room dashboard: key figures, Leaflet map of Hyderabad, incident feed, fleet list, activity timeline.
- Loading and error states. Add `?fail=1` to the URL to see the error state.
- Routes for later phases show a placeholder: /incidents, /fleet, /reports, /analytics, /driver, /report.

## Structure

```
src/
  components/   AppShell, StatsHeader, MapView, IncidentFeed, FleetSummary, ActivityTimeline, Badges
  pages/        Dashboard, Login, Placeholder, NotFound
  data/         seed.js (fictional demo data)
  services/     mockApi.js (replace with real API calls later)
  context/      AppContext.jsx (data and role state)
  hooks/        useNow.js
```

State names (UNCONFIRMED, ASSIGNED, EN_ROUTE and so on) and the 0.55 to 0.85 review band follow the SWIFTAID architecture document, so a real backend can replace `mockApi.js` without changing the screens.

## Data and map credits

Map tiles and data: OpenStreetMap contributors (ODbL). The attribution must stay visible on the map.
National figure: MoRTH, *Road Accidents in India 2025*.

## Backend integration

Future work. Do not point this app at a real emergency service.
