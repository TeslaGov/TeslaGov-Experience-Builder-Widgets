# Tesla Government Inc. — Custom ArcGIS Experience Builder Widgets

This repository contains custom widgets and installation guides from the **Tesla Government Inc. GIS Team** for ArcGIS Experience Builder (ExB) applications.

## Widgets

| Widget | Description | Package folder |
|--------|-------------|----------------|
| [Custom Timeline](Custom%20Timeline/README.md) | Scrub or play through dates to filter a feature layer | `custom-timeline/` |
| [Draw Tool](Draw%20Tool/README.md) | Draw shapes and add text labels to a map | `draw-tool/` |
| [MGRS Overlay](MGRS%20Overlay/README.md) | Display a labeled Military Grid Reference System grid on a map | `mgrs-overlay/` |

---

## Installation

These widgets are installed as **custom widgets** in ArcGIS Experience Builder (Developer Edition). Follow the steps below to add any widget from this repository to your own ExB application.

### Prerequisites

- [ArcGIS Experience Builder Developer Edition](https://developers.arcgis.com/experience-builder/) installed and running locally, or a self-hosted ExB instance where you have access to the server's file system
- Git installed on your machine
- Node.js (required by Experience Builder Developer Edition)

> **Note:** Custom widgets work only in **ArcGIS Experience Builder Developer Edition** or self-hosted deployments. ArcGIS Online (cloud-hosted) Experience Builder does not currently support third-party custom widget installation via the file system.

---

### Step 1 — Clone this repository

```bash
git clone https://github.com/TeslaGov/TeslaGov-Experience-Builder-Widgets.git
```

---

### Step 2 — Copy the widget folder into Experience Builder

Locate your ArcGIS Experience Builder installation directory. Inside it, navigate to:

```
client/your-extensions/widgets/
```

Copy the inner package folder listed in the widget table into that directory. The package folder contains `manifest.json`. For example, copy `Draw Tool/draw-tool/` so the installed manifest is at `client/your-extensions/widgets/draw-tool/manifest.json`.

```
ArcGIS Experience Builder/
└── client/
    └── your-extensions/
        └── widgets/
            └── <widget-folder>/    ← paste the widget folder here
```

> Keep the entire widget folder intact — do not omit any subfolders or supporting files.

---

### Step 3 — Start (or restart) Experience Builder

If Experience Builder is already running, stop it and restart it so it picks up the new widget:

```bash
# From your Experience Builder root directory
npm start
```

Once running, open your browser and navigate to `http://localhost:3001` (or your configured port).

---

### Step 4 — Add the widget to an application

1. Open or create an application in Experience Builder.
2. In the widget panel, scroll down to the **Custom** section — any widgets you installed will appear there.
3. Drag the widget onto your page layout.
4. Open the widget's **Settings** panel to configure it.
5. Save and publish your application.

---

### Hosting the Widget (Self-Hosted / Custom Deployments)

If you are running a self-hosted ArcGIS Experience Builder instance:

1. Copy the widget folder(s) to the `client/your-extensions/widgets/` directory on your server.
2. Build the Experience Builder client if required:
   ```bash
   cd client
   npm run build
   ```
3. Serve the built output from your web server of choice (Nginx, Apache, IIS, etc.).
4. The widget will be available to all applications built and published from that Experience Builder instance.

---

## About

These widgets are developed and maintained by the **Tesla Government Inc. GIS Team**.

For questions, issues, or contributions, contact the GIS Team or open an issue in this repository.

Licensed under the [Apache License 2.0](http://www.apache.org/licenses/LICENSE-2.0).
