import { forward, toPoint } from 'mgrs'

// ─── Constants ────────────────────────────────────────────────────────────────

/** Cell width/height in metres per MGRS precision level */
export const CELL_SIZES: Readonly<Record<number, number>> = {
  0: 100_000, // 100 km
  1: 10_000,  // 10 km
  2: 1_000    // 1 km
}

/** Human-readable label for each precision level */
export const PRECISION_LABELS: Readonly<Record<number, string>> = {
  0: '100 km',
  1: '10 km',
  2: '1 km'
}

/**
 * Hard cap on cells per render pass.
 * Prevents runaway generation at high zoom over large extents.
 */
const MAX_CELLS = 5_000

// ─── Internal helpers ─────────────────────────────────────────────────────────

function pad5 (n: number): string {
  return Math.floor(n).toString().padStart(5, '0')
}

function cellCornerToLatLon (
  zone: string,
  band: string,
  grid: string,
  easting: number,
  northing: number
): [number, number] {
  const pt = toPoint(`${zone}${band}${grid}${pad5(easting)}${pad5(northing)}`)
  return [pt[0], pt[1]]
}

interface ParsedMgrs {
  zone: string; band: string; grid: string
  easting: number; northing: number
}

function parseFull5 (mgrs5: string): ParsedMgrs | null {
  const m = mgrs5.match(/^(\d{1,2})([C-X])([A-Z]{2})(\d{10})$/)
  if (!m) return null
  return {
    zone: m[1], band: m[2], grid: m[3],
    easting: parseInt(m[4].slice(0, 5), 10),
    northing: parseInt(m[4].slice(5), 10)
  }
}

// ─── Public API ───────────────────────────────────────────────────────────────

export interface GridCell {
  /** Closed polygon ring as [lon, lat] pairs (first === last) */
  rings: [number, number][]
  /** MGRS label at the requested precision, e.g. "16SGC57" */
  label: string
}

/**
 * Generate MGRS grid-cell polygons covering a WGS-84 bounding box.
 *
 * Strategy: sample the bbox densely enough to hit every cell, then for each
 * unique cell label build its 4 corners by snapping to the grid-square
 * origin. All projection math is delegated to the `mgrs` library so UTM
 * zone boundaries and edge cases are handled correctly.
 *
 * @param precision  0 = 100 km · 1 = 10 km · 2 = 1 km
 */
export function generateGrid (
  minLat: number,
  maxLat: number,
  minLon: number,
  maxLon: number,
  precision = 2
): GridCell[] {
  precision = Math.max(0, Math.min(2, precision))

  const cellSize = CELL_SIZES[precision]
  const degPerCell = cellSize / 111_320     // approximate cell width in °
  const step = degPerCell * 0.4             // 40 % of cell width → every cell hit ≥ once

  const cells = new Map<string, GridCell>()

  outerLoop:
  for (let lat = minLat; lat <= maxLat + degPerCell; lat += step) {
    const clampedLat = Math.min(lat, 83.5)  // MGRS is defined to 84 °N

    for (let lon = minLon; lon <= maxLon + degPerCell; lon += step) {
      if (cells.size >= MAX_CELLS) break outerLoop

      try {
        const label = forward([lon, clampedLat], precision)
        if (cells.has(label)) continue

        const parsed = parseFull5(forward([lon, clampedLat], 5))
        if (!parsed) continue

        const { zone, band, grid, easting, northing } = parsed
        const eBase = Math.floor(easting / cellSize) * cellSize
        const nBase = Math.floor(northing / cellSize) * cellSize
        // Clamp to 99 999 — the maximum valid easting/northing in an MGRS square
        const eMax = Math.min(eBase + cellSize, 99_999)
        const nMax = Math.min(nBase + cellSize, 99_999)

        const rings: [number, number][] = [
          cellCornerToLatLon(zone, band, grid, eBase, nBase), // SW
          cellCornerToLatLon(zone, band, grid, eMax, nBase),  // SE
          cellCornerToLatLon(zone, band, grid, eMax, nMax),   // NE
          cellCornerToLatLon(zone, band, grid, eBase, nMax),  // NW
          cellCornerToLatLon(zone, band, grid, eBase, nBase)  // close ring
        ]

        cells.set(label, { rings, label })
      } catch {
        // Skip any point where the MGRS library throws (poles, dateline, etc.)
      }
    }
  }

  return [...cells.values()]
}