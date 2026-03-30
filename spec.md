# PlasticFree India

## Current State
The site has an existing Live Regional Pollution Monitor section with static/simulated data. The app uses an ocean-teal dark theme with glassmorphism, animations, and Recharts visualizations across 11 sections.

## Requested Changes (Diff)

### Add
- A "Live Location Tracker" section/widget that:
  1. Requests browser Geolocation API permission to get user's lat/lng
  2. Reverse geocodes coordinates using Nominatim (OpenStreetMap free API) to determine the user's Indian state
  3. Fetches real-time AQI data from WAQI API (https://api.waqi.info/feed/geo:{lat};{lng}/?token=demo)
  4. Displays: detected state name, AQI value with color-coded level (Good/Moderate/Unhealthy/Hazardous), plastic pollution rank/data for that state, and actionable health advice
  5. Shows a pulsing "Live" indicator while tracking is active
  6. Has a "Get My Location" button to trigger permission
- Static state-wise plastic pollution data map for all major Indian states (waste per capita, rank, plastic use level)

### Modify
- Integrate the new location tracker into the existing page, placed after the current Live Regional Pollution Monitor section
- Keep design consistent with ocean-teal glassmorphism theme

### Remove
- Nothing removed

## Implementation Plan
1. Add a `LiveLocationTracker` component in App.tsx or a separate file
2. Use `navigator.geolocation.getCurrentPosition` for coordinates
3. Call `https://nominatim.openstreetmap.org/reverse?format=json&lat=X&lon=Y` to get state name
4. Call `https://api.waqi.info/feed/geo:{lat};{lng}/?token=demo` for AQI
5. Map state name to static plastic pollution data object
6. Display results in a glassmorphism card with AQI gauge, state plastic data, and health tips
7. Add loading/error/permission-denied states
