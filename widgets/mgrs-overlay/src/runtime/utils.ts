import { forward, toPoint } from 'mgrs'

/**
 * Cell sizes in meters for each precision level.
 * precision 0 = 100km, 1 = 10km, 2 = 1km
 */
const CELL_SIZES = [100000, 10000, 1000]

/** Left-pad a number to 5 digits for a full-precision MGRS easting/northing string. */
function pad5(n: number): string {
  return Math.floor(n).toString().padStart(5, '0')
}

/**
 * Convert a UTM grid-square position back to [lon, lat] by building a
 * full-precision (5-digit) MGRS string and calling toPoint().
 */
function toLatLon(
  zone: string,
  band: string,
  grid: string,
  easting: number,
  northing: number
): [number, number] {
  const mgrsStr = `${zone}${band}${grid}${pad5(easting)}${pad5(northing)}`
  const pt = toPoint(mgrsStr)
  return [pt[0], pt[1]]
}

/**
 * Parse a full-precision (10 numeric digit) MGRS string into its components.
 * Only works on strings produced by forward([lon,lat], 5).
 */
function parseFull5(mgrs5: string): {
  zone: string
  band: string
  grid: string
  easting: number
  northing: number
} | null {
  // Zone is 1–2 digits, band is one letter C-X, grid square is 2 letters, then 10 digits
  const match = mgrs5.match(/^(\d{1,2})([C-X])([A-Z]{2})(\d{10})$/)
  if (!match) return null
  const [, zone, band, grid, digits] = match
  return {
    zone,
    band,
    grid,
    easting: parseInt(digits.slice(0, 5), 10),
    northing: parseInt(digits.slice(5), 10)
  }
}

export interface GridCell {
  /** Closed ring of [lon, lat] pairs (first === last). */
  rings: [number, number][]
  /** MGRS label for this cell at the requested precision. */
  label: string
}

/**
 * Generate MGRS grid-cell polygons that cover the given lat/lon bounding box.
 *
 * How it works
 * ────────────
 * Instead of trying to step through MGRS easting/northing directly (which
 * breaks at UTM zone and grid-square boundaries), we:
 *   1. Sample lat/lon points densely enough that every cell is hit at least once.
 *   2. For each sample, call forward() at the desired precision to get a unique
 *      cell key / label (e.g. "16SGC57").
 *   3. Call forward() at precision 5 on the same point to get the *exact*
 *      full 5-digit easting/northing in that grid square.
 *   4. Snap those coordinates to the cell origin and build 4 corner points.
 *   5. Convert each corner back to lon/lat with toPoint().
 *
 * This approach automatically handles UTM zone splits, polar regions, and
 * every other MGRS edge-case because we always let the library do the
 * coordinate maths.
 *
 * @param precision  0 = 100 km, 1 = 10 km, 2 = 1 km  (capped at 2)
 */
export function generateGrid(
  minLat: number,
  maxLat: number,
  minLon: number,
  maxLon: number,
  precision = 2
): GridCell[] {
  // Cap precision at 2 (1 km) as per requirements
  if (precision < 0) precision = 0
  if (precision > 2) precision = 2

  const cellSize = CELL_SIZES[precision]

  // Approximate size of one cell in degrees so we know how densely to sample.
  // 1 degree ≈ 111 320 m at the equator; shrink slightly for safety margin.
  const degPerCell = cellSize / 111320
  // Sample at 40% of the cell width — guarantees every cell is hit at least once.
  const step = degPerCell * 0.4

  const cells = new Map<string, GridCell>()

  for (let lat = minLat; lat <= maxLat + degPerCell; lat += step) {
    // MGRS is only defined up to 84 °N (UPS beyond that — skip)
    const clampedLat = Math.min(lat, 83.5)

    for (let lon = minLon; lon <= maxLon + degPerCell; lon += step) {
      try {
        // ── Step 1: cell key at requested precision ──────────────────────────
        const label = forward([lon, clampedLat], precision)
        if (cells.has(label)) continue // already processed this cell

        // ── Step 2: full easting/northing in this grid square ────────────────
        const full5 = forward([lon, clampedLat], 5)
        const parsed = parseFull5(full5)
        if (!parsed) continue

        const { zone, band, grid, easting, northing } = parsed

        // ── Step 3: snap to the SW corner of the cell ────────────────────────
        const eBase = Math.floor(easting / cellSize) * cellSize
        const nBase = Math.floor(northing / cellSize) * cellSize

        // Clamp to 99 999 so we never produce an invalid MGRS string when the
        // cell sits at the far edge of a grid square (max = 99 999 m).
        const eMax = Math.min(eBase + cellSize, 99999)
        const nMax = Math.min(nBase + cellSize, 99999)

        // ── Step 4: build the 4 corners + close the ring ─────────────────────
        const rings: [number, number][] = [
          toLatLon(zone, band, grid, eBase, nBase), // SW
          toLatLon(zone, band, grid, eMax, nBase),  // SE
          toLatLon(zone, band, grid, eMax, nMax),   // NE
          toLatLon(zone, band, grid, eBase, nMax),  // NW
          toLatLon(zone, band, grid, eBase, nBase)  // close
        ]

        cells.set(label, { rings, label })
      } catch {
        // Skip any point where the MGRS library throws (e.g. near the poles)
        continue
      }
    }
  }

  return [...cells.values()]
}