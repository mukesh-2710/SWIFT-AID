// All data below is fictional and simulated. No real incidents, units or hospitals.
// Field names and state names follow the SWIFTAID architecture document so a real API can replace mockApi.js later.

const minsAgo = (m) => Date.now() - m * 60 * 1000

export const HYDERABAD_CENTER = [17.4126, 78.4071]

// Incident states: UNCONFIRMED, CONFIRMED, ASSIGNED, EN_ROUTE, ON_SCENE, TRANSPORTING, COMPLETED, FALSE_ALARM
export const incidents = [
  {
    id: 'INC-2041', title: 'Multi-vehicle collision', location: 'ORR Exit 18, Gachibowli',
    lat: 17.4401, lng: 78.3489, severity: 'critical', source: 'camera', sourceRef: 'CAM-ORR-07',
    confidence: 0.91, status: 'UNCONFIRMED', createdAt: minsAgo(2), assignedUnit: null,
    note: 'Three vehicles, one overturned. Evidence clip attached.',
  },
  {
    id: 'INC-2040', title: 'Two-wheeler and auto collision', location: 'Jubilee Hills Check Post',
    lat: 17.4326, lng: 78.4071, severity: 'moderate', source: 'camera', sourceRef: 'CAM-JH-03',
    confidence: 0.72, status: 'UNCONFIRMED', createdAt: minsAgo(3), assignedUnit: null,
    note: 'Confidence is in the review band (0.55 to 0.85).',
  },
  {
    id: 'INC-2039', title: 'Pedestrian struck', location: 'Kukatpally Y Junction',
    lat: 17.4849, lng: 78.4138, severity: 'moderate', source: 'citizen', sourceRef: 'REP-7782',
    confidence: null, status: 'UNCONFIRMED', createdAt: minsAgo(5), assignedUnit: null,
    note: 'Reported by a bystander with one photo.',
  },
  {
    id: 'INC-2038', title: 'Stalled vehicle on carriageway', location: 'Nampally, near Gandhi Bhavan',
    lat: 17.3899, lng: 78.4686, severity: 'minor', source: 'camera', sourceRef: 'CAM-NMP-11',
    confidence: 0.58, status: 'UNCONFIRMED', createdAt: minsAgo(8), assignedUnit: null,
    note: 'Low confidence. Likely a breakdown, not a collision.',
  },
  {
    id: 'INC-2037', title: 'Rear-end collision', location: 'Uppal Ring Road',
    lat: 17.4058, lng: 78.5591, severity: 'moderate', source: 'camera', sourceRef: 'CAM-UPL-02',
    confidence: 0.88, status: 'EN_ROUTE', createdAt: minsAgo(11), assignedUnit: 'AMB-HYD-04',
    note: 'Confirmed by dispatcher. Unit en route.',
  },
  {
    id: 'INC-2036', title: 'Motorcycle skid', location: 'Begumpet Flyover',
    lat: 17.4447, lng: 78.4664, severity: 'minor', source: 'citizen', sourceRef: 'REP-7769',
    confidence: null, status: 'COMPLETED', createdAt: minsAgo(52), assignedUnit: 'AMB-HYD-02',
    note: 'Patient handed to hospital.',
  },
]

export const ambulances = [
  { id: 'AMB-HYD-01', driver: 'R. Kumar', capability: 'ALS', status: 'AVAILABLE', lat: 17.4435, lng: 78.3772, speedKmh: 0, area: 'Hitech City', task: null },
  { id: 'AMB-HYD-02', driver: 'S. Reddy', capability: 'BLS', status: 'AVAILABLE', lat: 17.4399, lng: 78.4983, speedKmh: 0, area: 'Secunderabad', task: null },
  { id: 'AMB-HYD-03', driver: 'M. Fatima', capability: 'ALS', status: 'AVAILABLE', lat: 17.3850, lng: 78.4660, speedKmh: 0, area: 'Nampally', task: null },
  { id: 'AMB-HYD-04', driver: 'A. Naidu', capability: 'BLS', status: 'EN_ROUTE', lat: 17.3965, lng: 78.5201, speedKmh: 46, area: 'Uppal', task: 'INC-2037' },
  { id: 'AMB-HYD-05', driver: 'P. Sharma', capability: 'ALS', status: 'AVAILABLE', lat: 17.4969, lng: 78.3488, speedKmh: 0, area: 'Miyapur', task: null },
  { id: 'AMB-HYD-06', driver: 'K. Prasad', capability: 'BLS', status: 'OFFLINE', lat: 17.3457, lng: 78.5522, speedKmh: 0, area: 'LB Nagar', task: null },
]

export const hospitals = [
  { id: 'HOSP-HYD-01', name: 'Demo Trauma Centre, Gachibowli', lat: 17.4426, lng: 78.3502, traumaLevel: 'L1', icuBedsAvailable: 6, bedDataSimulated: true },
  { id: 'HOSP-HYD-02', name: 'Demo General Hospital, Nampally', lat: 17.3921, lng: 78.4670, traumaLevel: 'L2', icuBedsAvailable: 3, bedDataSimulated: true },
  { id: 'HOSP-HYD-03', name: 'Demo Medical Institute, Begumpet', lat: 17.4421, lng: 78.4612, traumaLevel: 'L1', icuBedsAvailable: 0, bedDataSimulated: true },
  { id: 'HOSP-HYD-04', name: 'Demo Community Hospital, Uppal', lat: 17.4009, lng: 78.5568, traumaLevel: 'L3', icuBedsAvailable: 2, bedDataSimulated: true },
]

export const activity = [
  { id: 'ACT-9', at: minsAgo(1), text: 'INC-2041 raised by CAM-ORR-07 at confidence 0.91', kind: 'alert' },
  { id: 'ACT-8', at: minsAgo(3), text: 'INC-2040 placed in the review queue (confidence 0.72)', kind: 'review' },
  { id: 'ACT-7', at: minsAgo(5), text: 'Citizen report REP-7782 received from Kukatpally', kind: 'report' },
  { id: 'ACT-6', at: minsAgo(9), text: 'AMB-HYD-04 acknowledged INC-2037 and started moving', kind: 'unit' },
  { id: 'ACT-5', at: minsAgo(11), text: 'Dispatcher confirmed INC-2037 and assigned AMB-HYD-04', kind: 'dispatch' },
  { id: 'ACT-4', at: minsAgo(52), text: 'INC-2036 completed. Patient handed over.', kind: 'done' },
]

// Official figure used for context on the dashboard. Source: MoRTH, "Road Accidents in India 2025" (published Dec 2026).
export const nationalContext = {
  year: 2025,
  accidents: 503945,
  deaths: 184769,
  source: 'MoRTH, Road Accidents in India 2025',
}
