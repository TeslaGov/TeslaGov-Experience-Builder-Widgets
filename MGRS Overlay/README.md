# MGRS Overlay Widget

A custom ArcGIS Experience Builder widget built by the **Tesla Government Inc. GIS Team** that renders a labeled **Military Grid Reference System (MGRS)** grid overlay on any ExB map widget. The grid automatically switches precision levels as the user zooms in and out, and all visual properties are configurable from the settings panel.

---

## Features

- Toggle the MGRS grid on/off with a single switch
- Auto-scaling grid precision based on map zoom level:

  | Precision | Grid Level | Scale Range |
  |-----------|-----------|-------------|
  | 0 | GZD (Grid Zone Designator) | > 1 : 5,000,000 |
  | 1 | 100 km | 1 : 1,000,000 – 1 : 5,000,000 |
  | 2 | 10 km | 1 : 100,000 – 1 : 1,000,000 |
  | 3 | 1 km | < 1 : 100,000 |

- Configurable minimum and maximum grid precision
- Configurable grid line color, line width, label color, and label font size
- Toggle labels on/off
- Option to enable the overlay automatically when the app loads
- All setting changes apply instantly without a page reload

**Compatibility:** ArcGIS Experience Builder 1.14.0+

---

## Folder Structure

```
mgrs-overlay/
├── manifest.json          ← widget metadata and ExB version 
├── config.json            ← default widget configuration
├── icon.svg               ← widget icon shown in the ExB widget panel
├── dist/
│   ├── runtime/
│   │   └── widget.js      ← compiled widget UI and map rendering logic
│   └── setting/
│       └── setting.js     ← compiled settings panel
└── mgrs-layers/
    ├── mgrs-p0.json       ← pre-computed GZD grid geometry
    └── mgrs-p1.json       ← pre-computed 100 km grid geometry
```

> The `mgrs-layers/` JSON files are required — do not omit them. They contain the pre-computed geometry used to render the GZD and 100 km grid levels without runtime computation.

---

## Installation

### Step 1 — Copy the widget folder

Copy the `mgrs-overlay/` folder (this folder) into your Experience Builder installation at:

```
client/your-extensions/widgets/mgrs-overlay/
```

### Step 2 — Restart Experience Builder

Stop and restart ExB so it picks up the new widget:

```bash
npm start
```

### Step 3 — Add to your application

1. Open or create an application in Experience Builder.
2. In the widget panel, scroll to the **Custom** section and find **MGRS Overlay**.
3. Drag it onto your page layout.
4. Open the widget's **Settings** panel and select the map widget you want the grid to appear on.
5. Configure appearance and behavior options as needed.
6. Save and publish.

---

## Settings Reference

| Setting | Description | Default |
|---------|-------------|---------|
| **Map** | The map widget the grid is drawn on | *(required)* |
| **Enable on load** | Automatically activate the grid when the app opens | Off |
| **Minimum precision** | Coarsest grid level shown at small scales (0–3) | 0 |
| **Maximum precision** | Finest grid level shown at large scales (0–3) | 3 |
| **Grid line colour** | Color of the grid cell outlines | Red (`#dc3232`) |
| **Label colour** | Color of the MGRS coordinate labels | Red (`#dc3232`) |
| **Line width (px)** | Stroke width of grid lines (0.5 – 4 px) | 1 px |
| **Show labels** | Display MGRS coordinate text inside each grid cell | On |
| **Label size (pt)** | Font size of the coordinate labels (6 – 18 pt) | 8 pt |
