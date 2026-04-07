/** @jsx jsx */
/**
 * widget.tsx
 *
 * MGRS Grid Overlay widget for ArcGIS Experience Builder.
 *
 * Architecture: zero runtime grid computation for GZD and 100 km precision.
 * All cell geometry for those levels lives in pre-built JSON files
 * (mgrs-p0.json, mgrs-p1.json). On toggle the correct file is fetched once,
 * cached in memory, and rendered immediately. Subsequent pan/zoom redraws
 * read from cache with no additional I/O.
 *
 * For 10 km and 1 km precision, cells are generated dynamically at runtime
 * using gridGenerator.ts, scoped to the current map viewport.
 *
 * Appearance settings: line colour, line width, label visibility,
 * label font size, and label colour — all independently configurable.
 *
 * JSON file location:
 *   Place mgrs-p0.json / mgrs-p1.json inside:
 *     your-extensions/widgets/mgrs-overlay/mgrs-layers/
 *   The EXB dev-server serves them at:
 *     /widgets/mgrs-overlay/mgrs-layers/mgrs-p{n}.json
 */

import { React, jsx, AllWidgetProps } from 'jimu-core'
import { JimuMapViewComponent, JimuMapView, loadArcGISJSAPIModules } from 'jimu-arcgis'
import { Switch } from 'jimu-ui'
import { useTheme } from 'jimu-theme'
import { generateGrid } from './gridGenerator'

// ─── Types ────────────────────────────────────────────────────────────────────

interface MgrsCell {
  label : string
  rings : [number, number][]
  cx    : number
  cy    : number
}

// ─── Constants ────────────────────────────────────────────────────────────────

/** Human-readable label for each MGRS precision level, shown in the status line. */
const PRECISION_LABELS: Readonly<Record<number, string>> = {
  0: 'GZD',
  1: '100 km',
  2: '10 km',
  3: '1 km'
}

// ─── Utilities ────────────────────────────────────────────────────────────────

/**
 * Converts a CSS hex colour string to an RGBA tuple accepted by the ArcGIS JS API.
 *
 * @param hex    6-digit hex colour string with or without leading '#'
 * @param alpha  Alpha channel (0–255), defaults to fully opaque (255)
 * @returns      [R, G, B, A] tuple, falls back to red if hex is invalid
 */
function hexToRgba (hex: string, alpha = 255): [number, number, number, number] {
  const match = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex)
  return match
    ? [parseInt(match[1], 16), parseInt(match[2], 16), parseInt(match[3], 16), alpha]
    : [220, 50, 50, alpha]
}

/**
 * Maps the current map scale to an MGRS precision level, clamped to [minPrecision, maxPrecision].
 *   scale  <  1:100 000   → precision 3  (1 km)
 *   scale  <  1:1 000 000 → precision 2  (10 km)
 *   scale  <  1:5 000 000 → precision 1  (100 km)
 *   scale  ≥  1:5 000 000 → precision 0  (GZD)
 */
function scaleToPrecision (scale: number, minPrecision: number, maxPrecision: number): number {
  const rawPrecision = scale < 100_000 ? 3 : scale < 1_000_000 ? 2 : scale < 5_000_000 ? 1 : 0
  return Math.max(minPrecision, Math.min(maxPrecision, rawPrecision))
}

// ─── JSON cell cache ──────────────────────────────────────────────────────────
// cellCache  — resolved cell data, keyed by precision level (0 or 1)
// fetchCache — in-flight Promises, prevents duplicate parallel network requests
const cellCache  = new Map<number, MgrsCell[]>()
const fetchCache = new Map<number, Promise<MgrsCell[]>>()

/**
 * Resolves the base URL for the widget's static assets.
 *
 * EXB serves the widget folder at: <origin>/widgets/mgrs-overlay/
 *
 * We derive this at call-time (not module load) so window.location and the
 * DOM are guaranteed to be populated. Using window.location.origin directly
 * is the most robust approach because SystemJS/EXB strips import.meta.url
 * during bundling, making it unreliable inside widget code.
 *
 * Also performs a one-time scan of existing <script> tags in case the widget
 * folder has been deployed under a non-standard path.
 */
function resolveWidgetBaseUrl (): string {
  const WIDGET_FOLDER = 'mgrs-overlay'

  // ── 1. Scan loaded <script> tags — most accurate, works for any deploy path ────
  // EXB injects a <script> for the widget's own JS; its src always contains the
  // widget folder name, so we can derive the base URL from it directly.
  try {
    const scriptTags = Array.from(
      document.querySelectorAll<HTMLScriptElement>('script[src]')
    )
    for (const scriptTag of scriptTags) {
      if (!scriptTag.src.startsWith('http')) continue
      if (!scriptTag.src.includes(WIDGET_FOLDER)) continue

      const urlParts      = scriptTag.src.split('/')
      const folderIndex   = urlParts.lastIndexOf(WIDGET_FOLDER)
      if (folderIndex !== -1) {
        const baseUrl = urlParts.slice(0, folderIndex + 1).join('/')
        console.debug('[MGRS] Base URL from script tag:', baseUrl)
        return baseUrl
      }
    }
  } catch { /* DOM not ready — fall through to window.location */ }

  // ── 2. Construct from window.location (always correct on localhost) ──────────
  const { protocol, hostname, port } = window.location
  const portSuffix = port ? `:${port}` : ''
  const baseUrl = `${protocol}//${hostname}${portSuffix}/widgets/${WIDGET_FOLDER}`
  console.debug('[MGRS] Base URL from window.location:', baseUrl)
  return baseUrl
}

// Resolved lazily on first fetch so window.location and the DOM are ready
let WIDGET_BASE_URL = ''

/**
 * Loads a JSON file via XMLHttpRequest.
 *
 * We deliberately avoid fetch() here because EXB wraps it with a SystemJS
 * shim whose response object is missing standard properties (.ok, .header*),
 * which causes "undefined is not an object (evaluating 'o.header')" at runtime.
 * XHR is always available and sidesteps the shim entirely.
 */
function xhrGetJson (url: string): Promise<any> {
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest()
    xhr.open('GET', url, true)
    xhr.responseType = 'json'
    xhr.onload = () => {
      if (xhr.status >= 200 && xhr.status < 300) {
        // Some browsers populate xhr.response; others need manual parse
        const data = xhr.response ?? JSON.parse(xhr.responseText)
        resolve(data)
      } else {
        reject(new Error(
          `[MGRS] XHR ${xhr.status} ${xhr.statusText} — ${url} — Ensure mgrs-p0/1.json are in mgrs-layers/`
        ))
      }
    }
    xhr.onerror   = () => reject(new Error(`[MGRS] Network error loading ${url} — check that JSON files are in mgrs-layers/`))
    xhr.ontimeout = () => reject(new Error(`[MGRS] Timeout loading ${url}`))
    xhr.timeout   = 30_000  // 30 s — the 100 km file (~15 MB) needs extra time
    xhr.send()
  })
}

/**
 * Fetches and caches the pre-built MGRS cell JSON for a given precision level.
 * Precision 0 = GZD, Precision 1 = 100 km.
 *
 * Uses a two-level cache: resolved data (cellCache) and in-flight Promises
 * (fetchCache) to prevent duplicate network requests for the same file.
 */
async function fetchCells (precisionLevel: number): Promise<MgrsCell[]> {
  // Already resolved — instant return
  if (cellCache.has(precisionLevel)) return cellCache.get(precisionLevel)!

  // Already in-flight — reuse the same Promise to avoid duplicate fetches
  if (fetchCache.has(precisionLevel)) return fetchCache.get(precisionLevel)!

  // Lazy-resolve the base URL on the first call
  if (!WIDGET_BASE_URL) WIDGET_BASE_URL = resolveWidgetBaseUrl()

  const url = `${WIDGET_BASE_URL}/mgrs-layers/mgrs-p${precisionLevel}.json`
  console.debug(`[MGRS] Fetching: ${url}`)

  const fetchPromise = xhrGetJson(url)
    .then((data: MgrsCell[]) => {
      console.debug(`[MGRS] Loaded precision ${precisionLevel}: ${data.length} cells`)
      cellCache.set(precisionLevel, data)
      fetchCache.delete(precisionLevel)
      return data
    })
    .catch((err: Error) => {
      fetchCache.delete(precisionLevel)  // allow retry on next toggle
      throw err
    })

  fetchCache.set(precisionLevel, fetchPromise)
  return fetchPromise
}

// ─── Widget ───────────────────────────────────────────────────────────────────

export default function Widget (props: AllWidgetProps<any>) {
  const theme = useTheme()

  // ── UI state ───────────────────────────────────────────────────────────────
  const [enabled,     setEnabled]     = React.useState(false)
  const [precision,   setPrecision]   = React.useState<number | null>(null)
  const [loading,     setLoading]     = React.useState(false)
  const [fetchError,  setFetchError]  = React.useState<string | null>(null)
  const [jimuMapView, setJimuMapView] = React.useState<JimuMapView | null>(null)

  // ── Stable mutable refs (avoids stale-closure risk in async callbacks) ─────
  const viewRef             = React.useRef<any>(null)
  const layerRef            = React.useRef<any>(null)
  const enabledRef          = React.useRef(false)
  const precisionRef        = React.useRef(-1)
  const stationaryHandleRef = React.useRef<any>(null)
  const rebuildTimerRef     = React.useRef<ReturnType<typeof setTimeout> | null>(null)

  // ── Config values with safe defaults ──────────────────────────────────────
  const minPrecision  : number  = props.config?.precisionMin  ?? 0
  const maxPrecision  : number  = props.config?.precisionMax  ?? 3
  const lineColorHex  : string  = props.config?.lineColor     ?? '#dc3232'
  const labelColorHex : string  = props.config?.labelColor    ?? '#dc3232'
  const lineWidth     : number  = props.config?.lineWidth     ?? 1
  const showLabels    : boolean = props.config?.showLabels    !== false
  const labelFontSize : number  = props.config?.labelFontSize ?? 8

  // ── Theme token accessor ───────────────────────────────────────────────────
  // Safely reads a nested theme token using dot-notation (e.g. 'sys.color.action.text')
  const getThemeToken = (tokenPath: string): any =>
    tokenPath.split('.').reduce((obj: any, key: string) => obj?.[key], theme)

  const bgColor     = getThemeToken('sys.color.surface.background') ?? '#ffffff'
  const borderColor = getThemeToken('sys.color.divider.primary')    ?? '#d9d9d9'
  const textPrimary = getThemeToken('sys.color.action.text')        ?? '#1a1a1a'
  const textMuted   = getThemeToken('sys.color.text.secondary')     ?? '#6b6b6b'
  const dangerColor = getThemeToken('sys.color.error.main')         ?? '#d32f2f'

  // ── Layer helpers ──────────────────────────────────────────────────────────

  const removeLayer = React.useCallback(() => {
    const layer = layerRef.current
    const view  = viewRef.current
    if (layer && view) {
      view.map.remove(layer)
      layer.destroy()
      layerRef.current = null
    }
  }, [])

  const removeWatcher = React.useCallback(() => {
    stationaryHandleRef.current?.remove()
    stationaryHandleRef.current = null
    if (rebuildTimerRef.current !== null) {
      clearTimeout(rebuildTimerRef.current)
      rebuildTimerRef.current = null
    }
  }, [])

  // ── Core grid render ───────────────────────────────────────────────────────

  const buildGrid = React.useCallback(async (precisionLevel: number) => {
    const view = viewRef.current
    if (!view || !enabledRef.current) return

    setLoading(true)
    setFetchError(null)

    try {
      const [
        GraphicsLayer,
        Graphic,
        Polygon,
        TextSymbol,
        Point,
        webMercatorUtils
      ] = await loadArcGISJSAPIModules([
        'esri/layers/GraphicsLayer',
        'esri/Graphic',
        'esri/geometry/Polygon',
        'esri/symbols/TextSymbol',
        'esri/geometry/Point',
        'esri/geometry/support/webMercatorUtils'
      ])

      // Resolve the map extent to WGS-84 geographic coordinates
      let viewExtent = view.extent
      if (!viewExtent) return

      if (viewExtent.spatialReference?.isWebMercator) {
        viewExtent = webMercatorUtils.webMercatorToGeographic(viewExtent)
      }

      // Clip to the valid MGRS latitude range (-80° to 84°N)
      const minLat = Math.max(viewExtent.ymin, -80)
      const maxLat = Math.min(viewExtent.ymax,  84)
      const minLon = Math.max(viewExtent.xmin, -180)
      const maxLon = Math.min(viewExtent.xmax,  180)
      if (minLat >= maxLat || minLon >= maxLon) return

      // Precision 0 (GZD) and 1 (100 km): load from pre-built JSON, clip by centroid
      // Precision 2 (10 km) and 3 (1 km): generate dynamically for the current viewport
      let visibleCells: { label: string; rings: [number, number][] }[]
      if (precisionLevel <= 1) {
        const allCells = await fetchCells(precisionLevel)
        const CENTROID_PADDING_DEG = 0.5
        visibleCells = allCells.filter(cell =>
          cell.cx >= minLon - CENTROID_PADDING_DEG && cell.cx <= maxLon + CENTROID_PADDING_DEG &&
          cell.cy >= minLat - CENTROID_PADDING_DEG && cell.cy <= maxLat + CENTROID_PADDING_DEG
        )
      } else {
        // Map widget precision 2 → gridGenerator precision 1 (10 km)
        // Map widget precision 3 → gridGenerator precision 2 (1 km)
        visibleCells = generateGrid(minLat, maxLat, minLon, maxLon, precisionLevel - 1)
      }

      const lineRgba  = hexToRgba(lineColorHex)
      const labelRgba = hexToRgba(labelColorHex)

      const fillSymbol = {
        type   : 'simple-fill',
        color  : [0, 0, 0, 0],    // transparent fill — grid lines only
        outline: { color: lineRgba, width: lineWidth }
      }

      const gridLayer = new GraphicsLayer({
        title   : 'MGRS Grid Overlay',
        listMode: 'hide'
      })

      for (const cell of visibleCells) {
        // Add the polygon outline for this grid cell
        gridLayer.add(new Graphic({
          geometry: new Polygon({
            rings            : [cell.rings],
            spatialReference : { wkid: 4326 }
          }),
          symbol: fillSymbol as any
        }))

        // Add the MGRS label centred within the cell
        if (showLabels) {
          const cellCorners = cell.rings.slice(0, 4)
          const labelLon = cellCorners.reduce((sum, [lon])  => sum + lon, 0) / cellCorners.length
          const labelLat = cellCorners.reduce((sum, [, lat]) => sum + lat, 0) / cellCorners.length
          gridLayer.add(new Graphic({
            geometry: new Point({
              longitude        : labelLon,
              latitude         : labelLat,
              spatialReference : { wkid: 4326 }
            }),
            symbol: new TextSymbol({
              text               : cell.label,
              color              : labelRgba,
              font               : { size: labelFontSize, weight: 'bold' },
              haloColor          : [255, 255, 255, 220],
              haloSize           : 1.5,
              horizontalAlignment: 'center',
              verticalAlignment  : 'middle'
            })
          }))
        }
      }

      // Atomic swap — remove the old layer before adding the new one
      removeLayer()
      view.map.add(gridLayer)
      layerRef.current = gridLayer

    } catch (err: any) {
      console.error('[MGRS Widget] buildGrid:', err)
      setFetchError(err?.message ?? 'Unknown error')
    } finally {
      setLoading(false)
    }
  }, [lineColorHex, labelColorHex, lineWidth, showLabels, labelFontSize, removeLayer])

  // ── Debounced rebuild ──────────────────────────────────────────────────────
  // Prevents excessive rebuilds while the user is panning/zooming.

  const scheduleRebuild = React.useCallback((precisionLevel: number, debounceMs = 300) => {
    if (rebuildTimerRef.current !== null) clearTimeout(rebuildTimerRef.current)
    rebuildTimerRef.current = setTimeout(() => { buildGrid(precisionLevel) }, debounceMs)
  }, [buildGrid])

  // ── Map stationary watcher ─────────────────────────────────────────────────
  // Fires after each pan/zoom ends, re-evaluates the precision, and schedules
  // a grid rebuild if the overlay is active.

  const attachWatcher = React.useCallback((view: any) => {
    removeWatcher()
    stationaryHandleRef.current = view.watch('stationary', (isStationary: boolean) => {
      if (!isStationary || !enabledRef.current) return
      const newPrecision = scaleToPrecision(view.scale, minPrecision, maxPrecision)
      precisionRef.current = newPrecision
      setPrecision(newPrecision)
      scheduleRebuild(newPrecision, 150)
    })
  }, [minPrecision, maxPrecision, scheduleRebuild, removeWatcher])

  // ── Toggle ─────────────────────────────────────────────────────────────────

  const toggle = React.useCallback(() => {
    const view = viewRef.current
    if (!view) return

    if (enabledRef.current) {
      // Turn off — remove grid and stop watching for map movement
      enabledRef.current = false
      setEnabled(false)
      setPrecision(null)
      setFetchError(null)
      removeWatcher()
      removeLayer()
    } else {
      // Turn on — compute current precision, draw grid, start watching
      enabledRef.current = true
      setEnabled(true)
      const precisionLevel = scaleToPrecision(view.scale, minPrecision, maxPrecision)
      precisionRef.current = precisionLevel
      setPrecision(precisionLevel)
      buildGrid(precisionLevel)
      attachWatcher(view)
    }
  }, [minPrecision, maxPrecision, buildGrid, attachWatcher, removeLayer, removeWatcher])

  // ── Map view connected ─────────────────────────────────────────────────────
  // Called by JimuMapViewComponent when a map widget is linked or changes.

  const onViewChange = React.useCallback((jmv: JimuMapView) => {
    setJimuMapView(jmv)
    if (!jmv?.view) return

    viewRef.current = jmv.view
    const precisionLevel = scaleToPrecision(jmv.view.scale, minPrecision, maxPrecision)
    precisionRef.current = precisionLevel
    setPrecision(precisionLevel)

    // Auto-enable if "Enable on load" is set in the settings panel
    if (props.config?.enabledByDefault && !enabledRef.current) {
      enabledRef.current = true
      setEnabled(true)
      buildGrid(precisionLevel)
      attachWatcher(jmv.view)
    }
  }, [minPrecision, maxPrecision, props.config?.enabledByDefault, buildGrid, attachWatcher])

  // ── React to "Enable on load" setting changes ──────────────────────────────
  // Handles the case where the setting panel toggle changes while the widget
  // is already mounted and a map is connected.

  React.useEffect(() => {
    const view = viewRef.current
    if (!view) return

    if (props.config?.enabledByDefault && !enabledRef.current) {
      enabledRef.current = true
      setEnabled(true)
      const precisionLevel = scaleToPrecision(view.scale, minPrecision, maxPrecision)
      precisionRef.current = precisionLevel
      setPrecision(precisionLevel)
      buildGrid(precisionLevel)
      attachWatcher(view)
    } else if (!props.config?.enabledByDefault && enabledRef.current) {
      enabledRef.current = false
      setEnabled(false)
      setPrecision(null)
      setFetchError(null)
      removeWatcher()
      removeLayer()
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [props.config?.enabledByDefault])

  // ── Re-render when appearance settings change ──────────────────────────────

  React.useEffect(() => {
    if (!enabledRef.current) return
    scheduleRebuild(precisionRef.current, 300)
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    props.config?.lineColor,
    props.config?.labelColor,
    props.config?.lineWidth,
    props.config?.showLabels,
    props.config?.labelFontSize
  ])

  // ── Re-evaluate precision when the allowed range changes ──────────────────

  React.useEffect(() => {
    if (!enabledRef.current || !viewRef.current) return
    const newPrecision = scaleToPrecision(viewRef.current.scale, minPrecision, maxPrecision)
    precisionRef.current = newPrecision
    setPrecision(newPrecision)
    scheduleRebuild(newPrecision, 300)
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [props.config?.precisionMin, props.config?.precisionMax])

  // ── Cleanup on unmount ─────────────────────────────────────────────────────

  React.useEffect(() => {
    return () => {
      enabledRef.current = false
      removeWatcher()
      removeLayer()
    }
  }, [removeWatcher, removeLayer])

  // ── Render ─────────────────────────────────────────────────────────────────

  const hasMap = !!props.useMapWidgetIds?.[0]

  const statusLine =
    !hasMap              ? null
    : fetchError         ? `⚠ ${fetchError}`
    : !enabled           ? 'Inactive'
    : loading            ? 'Loading…'
    : precision !== null ? `${PRECISION_LABELS[precision]} grid · active`
    : ''

  const statusColor = fetchError ? dangerColor : (!hasMap ? dangerColor : textMuted)

  return (
    <div
      style={{
        display       : 'flex',
        alignItems    : 'center',
        justifyContent: 'space-between',
        padding       : '0 14px',
        height        : 56,
        background    : bgColor,
        borderBottom  : `1px solid ${borderColor}`,
        boxSizing     : 'border-box',
        width         : '100%',
        userSelect    : 'none'
      }}
    >
      {/* ── Left: icon + labels ─────────────────────────────────────────── */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0 }}>
        <svg
          width="20" height="20" viewBox="0 0 20 20"
          fill="none" aria-hidden="true" style={{ flexShrink: 0 }}
        >
          <rect
            x="1.5" y="1.5" width="17" height="17" rx="1"
            stroke={enabled ? lineColorHex : borderColor} strokeWidth="1.5"
          />
          <line x1="7.5"  y1="1.5"  x2="7.5"  y2="18.5" stroke={enabled ? lineColorHex : borderColor} strokeWidth="1" />
          <line x1="12.5" y1="1.5"  x2="12.5" y2="18.5" stroke={enabled ? lineColorHex : borderColor} strokeWidth="1" />
          <line x1="1.5"  y1="7.5"  x2="18.5" y2="7.5"  stroke={enabled ? lineColorHex : borderColor} strokeWidth="1" />
          <line x1="1.5"  y1="12.5" x2="18.5" y2="12.5" stroke={enabled ? lineColorHex : borderColor} strokeWidth="1" />
        </svg>

        <div style={{ minWidth: 0 }}>
          <div style={{
            fontWeight   : 600,
            fontSize     : 13,
            color        : textPrimary,
            lineHeight   : '18px',
            whiteSpace   : 'nowrap',
            overflow     : 'hidden',
            textOverflow : 'ellipsis'
          }}>
            MGRS Overlay
          </div>
          <div
            title={fetchError ?? undefined}
            style={{
              fontSize     : 11,
              lineHeight   : '15px',
              color        : statusColor,
              whiteSpace   : 'nowrap',
              overflow     : 'hidden',
              textOverflow : 'ellipsis',
              maxWidth     : 180
            }}
          >
            {!hasMap ? '⚠ No map widget selected' : statusLine}
          </div>
        </div>
      </div>

      {/* ── Right: toggle ────────────────────────────────────────────────── */}
      <Switch
        checked={enabled}
        onChange={toggle}
        disabled={!jimuMapView}
        aria-label="Toggle MGRS grid overlay"
        style={{ flexShrink: 0, marginLeft: 12 }}
      />

      {/* Hidden JimuMapViewComponent — connects the widget to the selected map */}
      {hasMap && (
        <div style={{ display: 'none' }}>
          <JimuMapViewComponent
            useMapWidgetId={props.useMapWidgetIds[0]}
            onActiveViewChange={onViewChange}
          />
        </div>
      )}
    </div>
  )
}
