# Draw Tool Widget

A custom ArcGIS Experience Builder widget built by the **Tesla Government Inc. GIS Team** that lets viewers draw shapes and add text labels to a map.

---

## Features

- Draw points, lines, polygons, rectangles, and circles
- Place text labels directly on the map
- Change color, line or outline width, fill opacity, and text size from the toolbar
- Select and edit an existing annotation, delete the selection, or clear all annotations
- Undo and redo supported sketch edits

**Compatibility:** Built for ArcGIS Experience Builder 1.14.0.

---

## Folder Structure

```
draw-tool/
├── manifest.json          ← widget metadata and ExB version
├── config.json            ← default widget configuration
├── icon.svg               ← widget icon shown in the ExB widget panel
└── dist/
    ├── runtime/
    │   └── widget.js      ← compiled toolbar and map drawing logic
    └── setting/
        └── setting.js     ← compiled settings panel
```

---

## Installation

### Step 1 — Copy the widget folder

Copy the entire `draw-tool/` folder into the following location in your Experience Builder installation.

```
client/your-extensions/widgets/draw-tool/
```

### Step 2 — Restart Experience Builder

Restart Experience Builder so it detects the widget. See the [shared installation instructions](../README.md#installation).

### Step 3 — Add to your application

1. Open or create an application in Experience Builder.
2. In the widget panel, find **Draw Tool** in the **Custom** section and drag it onto the page.
3. Open the widget's **Settings** panel and select the map widget to annotate.
4. Set the starting styles for new annotations.
5. Save and publish.

---

## Settings Reference

| Setting | Description | Default |
|---------|-------------|---------|
| **Map** | Map widget that displays the annotations | *(required)* |
| **Color** | Starting color for new shapes and labels | Red (`#e63946`) |
| **Line / outline width** | Starting stroke width for lines and shape outlines | Medium (2 px) |
| **Fill opacity** | Starting opacity for filled shapes | Medium (35%) |
| **Text size** | Starting font size for labels | Medium (16 pt) |

Annotations are stored in a temporary graphics layer for the current app session.
