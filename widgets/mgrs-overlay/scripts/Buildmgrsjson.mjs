/**
 * buildMgrsJson.mjs
 *
 * One-time build script — generates the two static JSON data files
 * consumed by the MGRS Grid Overlay widget at runtime.
 *
 * Run (no compile step required, from the widget root):
 *   node scripts/buildMgrsJson.mjs
 *
 * Outputs:
 *   mgrs-layers/mgrs-p0.json  (~1 200 cells — GZD zones, ~6°×8° rectangles)
 *   mgrs-layers/mgrs-p1.json  (~62 000 cells — 100 km grid)
 *
 * Precision 2 (10 km) and Precision 3 (1 km) are generated dynamically by
 * the widget at runtime using gridGenerator.ts — no JSON files needed.
 *
 * Each file is a JSON array of:
 *   { label: string, rings: [lon,lat][], cx: number, cy: number }
 *
 * Prerequisites (run once in the widget root):
 *   npm install mgrs
 */

import fs        from 'fs'
import path      from 'path'
import { fileURLToPath } from 'url'
import mgrsPkg   from 'mgrs'

const { forward, toPoint } = mgrsPkg

// ─── ESM-safe __dirname ───────────────────────────────────────────────────────

const __filename = fileURLToPath(import.meta.url)
const __dirname  = path.dirname(__filename)

// ─── Constants ────────────────────────────────────────────────────────────────

/** Approximate metres-per-degree at the equator */
const M_PER_DEG = 111_320

/** Safety cap for the 100 km pass — well above the real count (~62 000) */
const MAX_CELLS_100K = 200_000

// ─── GZD helpers ─────────────────────────────────────────────────────────────

/**
 * Latitude band definitions for MGRS UTM zones.
 * Band X is 12° wide (72°–84°N); all others are 8° wide.
 * Bands I and O are omitted per the MGRS standard.
 */
const LAT_BANDS = [
  ['C', -80, -72], ['D', -72, -64], ['E', -64, -56], ['F', -56, -48],
  ['G', -48, -40], ['H', -40, -32], ['J', -32, -24], ['K', -24, -16],
  ['L', -16,  -8], ['M',  -8,   0], ['N',   0,   8], ['P',   8,  16],
  ['Q',  16,  24], ['R',  24,  32], ['S',  32,  40], ['T',  40,  48],
  ['U',  48,  56], ['V',  56,  64], ['W',  64,  72], ['X',  72,  84],
]

/**
 * Generate GZD (Grid Zone Designator) cells.
 *
 * Each GZD is a near-rectangular 6°×8° zone (Band X is 12° tall).
 * Includes the Norway (Band V) and Svalbard (Band X) special cases.
 */
function generateGzdCells () {
  const cells = []

  for (const [band, latMin, latMax] of LAT_BANDS) {
    for (let zone = 1; zone <= 60; zone++) {
      let lonMin = -180 + (zone - 1) * 6
      let lonMax = lonMin + 6

      // Norway exception — Band V
      if (band === 'V') {
        if (zone === 31) { lonMax = 3 }
        else if (zone === 32) { lonMin = 3; lonMax = 12 }
      }

      // Svalbard exceptions — Band X
      if (band === 'X') {
        if (zone === 32 || zone === 34 || zone === 36) continue  // zones don't exist
        if (zone === 31) { lonMax = 9 }
        else if (zone === 33) { lonMin = 9;  lonMax = 21 }
        else if (zone === 35) { lonMin = 21; lonMax = 33 }
        else if (zone === 37) { lonMin = 33; lonMax = 42 }
      }

      const rings = [
        [lonMin, latMin], [lonMax, latMin],
        [lonMax, latMax], [lonMin, latMax],
        [lonMin, latMin],   // close ring
      ]
      const cx = (lonMin + lonMax) / 2
      const cy = (latMin + latMax) / 2

      cells.push({ label: `${zone}${band}`, rings, cx, cy })
    }
  }

  return cells
}

// ─── 100 km grid helpers ──────────────────────────────────────────────────────

function pad5 (n) {
  return Math.floor(n).toString().padStart(5, '0')
}

function cornerToLatLon (zone, band, grid, e, n) {
  const pt = toPoint(`${zone}${band}${grid}${pad5(e)}${pad5(n)}`)
  return [pt[0], pt[1]] // [lon, lat]
}

function parseFull5 (mgrsStr) {
  const m = mgrsStr.match(/^(\d{1,2})([C-X])([A-Z]{2})(\d{10})$/)
  if (!m) return null
  return {
    zone    : m[1],
    band    : m[2],
    grid    : m[3],
    easting : parseInt(m[4].slice(0, 5), 10),
    northing: parseInt(m[4].slice(5),    10)
  }
}

/**
 * Generate 100 km MGRS grid cells for the full MGRS-defined range.
 */
function generate100kCells () {
  const CELL_SIZE   = 100_000
  const degPerCell  = CELL_SIZE / M_PER_DEG
  const step        = degPerCell * 0.4

  const map = new Map()

  outer:
  for (let lat = -80; lat <= 84 + degPerCell; lat += step) {
    const clampedLat = Math.min(lat, 83.5)

    for (let lon = -180; lon <= 180 + degPerCell; lon += step) {
      if (map.size >= MAX_CELLS_100K) break outer

      try {
        const label = forward([lon, clampedLat], 0)
        if (map.has(label)) continue

        const parsed = parseFull5(forward([lon, clampedLat], 5))
        if (!parsed) continue

        const { zone, band, grid, easting, northing } = parsed
        const eBase = Math.floor(easting  / CELL_SIZE) * CELL_SIZE
        const nBase = Math.floor(northing / CELL_SIZE) * CELL_SIZE
        const eMax  = Math.min(eBase + CELL_SIZE, 99_999)
        const nMax  = Math.min(nBase + CELL_SIZE, 99_999)

        const SW = cornerToLatLon(zone, band, grid, eBase, nBase)
        const SE = cornerToLatLon(zone, band, grid, eMax,  nBase)
        const NE = cornerToLatLon(zone, band, grid, eMax,  nMax)
        const NW = cornerToLatLon(zone, band, grid, eBase, nMax)

        const pts   = [SW, SE, NE, NW]
        const cx    = pts.reduce((s, [lo])   => s + lo, 0) / 4
        const cy    = pts.reduce((s, [, la]) => s + la, 0) / 4

        map.set(label, { label, rings: [SW, SE, NE, NW, SW], cx, cy })
      } catch {
        // poles, dateline edges, invalid zones — skip silently
      }
    }
  }

  return [...map.values()]
}

// ─── Progress bar ─────────────────────────────────────────────────────────────

function progressBar (current, total, width = 30) {
  const filled = Math.round((current / total) * width)
  const bar    = '█'.repeat(filled) + '░'.repeat(width - filled)
  const pct    = ((current / total) * 100).toFixed(1)
  process.stdout.write(`\r  [${bar}] ${pct}%  (${current.toLocaleString()} cells)`)
}

// ─── Main ─────────────────────────────────────────────────────────────────────

async function main () {
  // Output to the widget's mgrs-layers/ folder (served at runtime)
  const outDir = path.resolve(__dirname, '..', 'mgrs-layers')
  fs.mkdirSync(outDir, { recursive: true })

  console.log('\nMGRS JSON builder\n')
  console.log('Precision 2 (10 km) and Precision 3 (1 km) are generated dynamically')
  console.log('by the widget — no JSON files needed for those levels.\n')

  const passes = [
    { tag: 'GZD',    file: 'mgrs-p0.json', generate: generateGzdCells },
    { tag: '100 km', file: 'mgrs-p1.json', generate: generate100kCells },
  ]

  for (const { tag, file, generate } of passes) {
    console.log(`Precision: ${tag}`)
    const t0    = Date.now()
    const cells = generate()

    progressBar(cells.length, cells.length)
    process.stdout.write('\n')

    const outPath = path.join(outDir, file)
    fs.writeFileSync(outPath, JSON.stringify(cells), 'utf8')

    const kb  = (fs.statSync(outPath).size / 1_024).toFixed(0)
    const sec = ((Date.now() - t0) / 1_000).toFixed(1)
    console.log(`  ✓ ${cells.length.toLocaleString()} cells · ${kb} KB · ${sec}s`)
    console.log(`  → ${outPath}\n`)
  }

  console.log('Done.')
}

main().catch((err) => { console.error('\nFailed:', err.message); process.exit(1) })
