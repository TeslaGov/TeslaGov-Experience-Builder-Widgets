# Custom Timeline Widget

A custom ArcGIS Experience Builder widget built by the **Tesla Government Inc. GIS Team** that lets viewers explore a feature layer by date. Viewers can drag the timeline handles or play through the stops to filter the layer.

---

## Features

- Space timeline stops by day, week, month, or year
- Play from oldest to newest or reverse playback to start from the newest end
- Start at the oldest stop, newest stop, or a custom date
- Toggle filtering and playback looping from the widget
- Choose from three filtering modes

  | Mode | Features shown |
  |------|----------------|
  | Moving Window | Features in the interval set by the two handles |
  | Single Stop | Features in the selected stop's day, week, month, or year |
  | Cumulative | Features from the oldest stop through the selected stop |

**Compatibility:** Built for ArcGIS Experience Builder 1.14.0.

---

## Folder Structure

```
custom-timeline/
├── manifest.json          ← widget metadata and ExB version
├── config.json            ← default widget configuration
├── icon.svg               ← widget icon shown in the ExB widget panel
└── dist/
    ├── runtime/
    │   └── widget.js      ← compiled timeline UI and filtering logic
    └── setting/
        └── setting.js     ← compiled settings panel
```

---

## Installation

### Step 1 — Copy the widget folder

Obtain the compiled `custom-timeline/` package separately. This repository currently contains the README only. Copy the entire package into the following location in your Experience Builder installation.

```
client/your-extensions/widgets/custom-timeline/
```

### Step 2 — Restart Experience Builder

Restart Experience Builder so it detects the widget. See the [shared installation instructions](../README.md#installation).

### Step 3 — Add to your application

1. Open or create an application in Experience Builder.
2. In the widget panel, find **Custom Timeline** in the **Custom** section and drag it onto the page.
3. Open the widget's **Settings** panel. Under **Data**, select a feature layer and its date field.
4. Optionally, select the map widget that displays the same layer to apply filters directly to the map during scrubbing and playback.
5. Configure stop spacing, filtering, and playback, then save and publish.

---

## Settings Reference

| Setting | Description | Default |
|---------|-------------|---------|
| **Map (optional)** | Map widget that displays the feature layer and can receive filters directly | None |
| **Data** | Feature layer to filter | *(required)* |
| **Date field** | Date field used to build stops and filter features | *(required)* |
| **Reverse (newest first)** | Order stops from newest to oldest | Off |
| **Stop granularity** | Spacing between stops | Week |
| **Start position** | Stop selected when the timeline opens | Oldest |
| **Custom start date** | Starting date when **Start position** is set to **Custom date** | None |
| **Filter by default** | Apply the timeline filter when the widget opens | On |
| **Filter mode** | Choose Moving Window, Single Stop, or Cumulative | Moving Window |
| **Horizontal (px)** | Horizontal padding inside the widget | 20 px |
| **Vertical (px)** | Vertical padding inside the widget | 14 px |
| **Speed** | Playback interval per stop | Medium (1 second) |
| **Loop by default** | Repeat playback when it reaches the end | Off |
