import { forward, toPoint } from 'mgrs'

// ─── Constants ────────────────────────────────────────────────────────────────

/** Cell width/height in metres per MGRS precision level */
const CELL_SIZES: Readonly<Record<number, number>> = {
  0: 100_000, // 100 km
  1: 10_000,  // 10 km
  2: 1_000    // 1 km
}

/**
 * Hard cap on cells per render pass.
 * Prevents runaway generation at high zoom over large extents.
 */
const MAX_CELLS = 5_000

// ─── Internal helpers ─────────────────────────────────────────────────────────

/** Zero-pads a number to 5 digits, as required by the MGRS coordinate format. */
function padToFiveDigits (n: number): string {
  return Math.floor(n).toString().padStart(5, '0')
}

/**
 * Converts a single MGRS grid-square corner (zone + band + 100km grid +
 * easting/northing offset) to a [longitude, latitude] pair.
 */
function cellCornerToLatLon (
  zone: string,
  band: string,
  grid: string,
  easting: number,
  northing: number
): [number, number] {
  const pt = toPoint(`${zone}${band}${grid}${padToFiveDigits(easting)}${padToFiveDigits(northing)}`)
  return [pt[0], pt[1]]
}

interface ParsedMgrs {
  zone: string; band: string; grid: string
  easting: number; northing: number
}

/**
 * Parses a full-precision (10-digit) MGRS string into its component parts.
 * Returns null if the string does not match the expected MGRS format.
 */
function parseFullPrecisionMgrs (mgrsString: string): ParsedMgrs | null {
  const match = mgrsString.match(/^(\d{1,2})([C-X])([A-Z]{2})(\d{10})$/)
  if (!match) return null
  return {
    zone    : match[1],
    band    : match[2],
    grid    : match[3],
    easting : parseInt(match[4].slice(0, 5), 10),
    northing: parseInt(match[4].slice(5), 10)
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
 * @param minLat     Southern boundary of the viewport in WGS-84 degrees
 * @param maxLat     Northern boundary of the viewport in WGS-84 degrees
 * @param minLon     Western boundary of the viewport in WGS-84 degrees
 * @param maxLon     Eastern boundary of the viewport in WGS-84 degrees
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

  const cellSize   = CELL_SIZES[precision]
  const degPerCell = cellSize / 111_320    // approximate cell width in degrees
  const step       = degPerCell * 0.4     // 40% of cell width → every cell is hit at least once

  const cells = new Map<string, GridCell>()

  outerLoop:
  for (let lat = minLat; lat <= maxLat + degPerCell; lat += step) {
    // MGRS is only defined up to 84°N
    const clampedLat = Math.min(lat, 83.5)

    for (let lon = minLon; lon <= maxLon + degPerCell; lon += step) {
      if (cells.size >= MAX_CELLS) break outerLoop

      try {
        const cellLabel = forward([lon, clampedLat], precision)
        if (cells.has(cellLabel)) continue

        // Get full-precision MGRS to extract the grid-square origin coordinates
        const parsed = parseFullPrecisionMgrs(forward([lon, clampedLat], 5))
        if (!parsed) continue

        const { zone, band, grid, easting, northing } = parsed
        const eastingBase  = Math.floor(easting  / cellSize) * cellSize
        const northingBase = Math.floor(northing / cellSize) * cellSize
        // Clamp to 99,999 — the maximum valid easting/northing within an MGRS square
        const eastingMax  = Math.min(eastingBase  + cellSize, 99_999)
        const northingMax = Math.min(northingBase + cellSize, 99_999)

        const rings: [number, number][] = [
          cellCornerToLatLon(zone, band, grid, eastingBase, northingBase), // SW
          cellCornerToLatLon(zone, band, grid, eastingMax,  northingBase), // SE
          cellCornerToLatLon(zone, band, grid, eastingMax,  northingMax),  // NE
          cellCornerToLatLon(zone, band, grid, eastingBase, northingMax),  // NW
          cellCornerToLatLon(zone, band, grid, eastingBase, northingBase)  // close ring
        ]

        cells.set(cellLabel, { rings, label: cellLabel })
      } catch {
        // Skip any point where the MGRS library throws (poles, dateline, etc.)
      }
    }
  }

  return [...cells.values()]
}
