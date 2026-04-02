# MGRS Overlay Widget Suite

This suite provides:
- **MGRS Overlay Widget**: Draws a labeled MGRS-style grid overlay on the map for a specified latitude/longitude bounding box.
- **MGRS Overlay Toggle Widget**: A dashboard-level toggle to control the overlay visibility on the map.

## Usage
1. Add the **MGRS Overlay Toggle** widget to your dashboard.
2. Add the **MGRS Overlay** widget and configure the bounding box and map widget.
3. Toggling the dashboard switch will show/hide the grid overlay on the map.

## Implementation Notes
- Uses a Redux store extension for cross-widget state.
- The overlay is drawn as map graphics using the ArcGIS JS API.
- For production, replace the grid logic with a full MGRS implementation if needed.

## Files
- `src/runtime/toggleWidget.tsx`: Dashboard toggle widget
- `src/runtime/widget.tsx`: Overlay widget
- `src/runtime/MapOverlay.tsx`: Map overlay logic
- `src/extensions/overlay-store.ts`: Redux store extension

## Setup
Register the Redux store extension in your Experience Builder app if not auto-registered.
