# Katarama Luxury Bus Management — Frontend Prototype

A responsive React + TypeScript + Vite frontend prototype for Katarama Luxury Bus.

## Run locally
1. Install Node.js (18+ recommended).
2. Extract this folder.
3. Open a terminal in this folder and run:
   ```bash
   npm install
   npm run dev
   ```
4. Open the local URL shown by Vite.

## Current prototype features
- Conductor dashboard and navigation
- Route and stop overview
- Passenger list
- New ticket form with seat selection
- Manually entered ticket fare and discount
- Pre-recorded announcement library UI
- Service schedule, luggage, GPS and emergency placeholder pages
- Responsive mobile layout

## Integration status
This is frontend-only and currently uses local mock data. It does not send real SMS, process payments, track a real bus, or persist data to Supabase.

### Planned integration boundaries
- Supabase: authentication, database, realtime, storage and role-based access.
- eHUB SMS: send ticket confirmations, passenger alerts and journey messages through a secure server-side function.
- GPS/maps: connect a real location source and mapping provider.
- Audio: store licensed/recorded announcement files and cache them on the bus device.

Never put Supabase service-role keys or eHUB API secrets in browser code. Use environment variables only for public client configuration; keep privileged credentials server-side.
