/** @jsx jsx */
/**
 * widget.tsx
 *
 * MGRS Grid Overlay widget for ArcGIS Experience Builder.
 *
 * Architecture: zero runtime grid computation.
 * All cell geometry lives in three pre-built JSON files (mgrs-p0/1/2.json).
 * On toggle the correct file is fetched once, cached in memory, and rendered
 * immediately.  Subsequent pan/zoom redraws pick up from cache with no I/O.
 *
 * Appearance settings: line colour, line width, label visibility,
 * label font size, and label colour — all independently configurable.
 *
 * JSON file location:
 *   Place mgrs-p0.json / mgrs-p1.json / mgrs-p2.json inside:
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

const PRECISION_LABELS: Readonly<Record<number, string>> = {
  0: 'GZD',
  1: '100 km',
  2: '10 km',
  3: '1 km'
}

// ─── Utilities ────────────────────────────────────────────────────────────────

function hexToRgba (hex: string, alpha = 255): [number, number, number, number] {
  const m = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex)
  return m
    ? [parseInt(m[1], 16), parseInt(m[2], 16), parseInt(m[3], 16), alpha]
    : [220, 50, 50, alpha]
}

/**
 * Map the current map scale to an MGRS precision level, clamped to [minP, maxP].
 *   scale  <  1:100 000   → precision 3  (1 km)
 *   scale  <  1:1 000 000 → precision 2  (10 km)
 *   scale  <  1:5 000 000 → precision 1  (100 km)
 *   scale  ≥  1:5 000 000 → precision 0  (GZD)
 */
function scaleToPrecision (scale: number, minP: number, maxP: number): number {
  const raw = scale < 100_000 ? 3 : scale < 1_000_000 ? 2 : scale < 5_000_000 ? 1 : 0
  return Math.max(minP, Math.min(maxP, raw))
}

// ─── JSON cache ───────────────────────────────────────────────────────────────
// cellCache  — resolved data, keyed by precision (0/1/2)
// fetchCache — in-flight Promises, prevents duplicate parallel requests
const cellCache  = new Map<number, MgrsCell[]>()
const fetchCache = new Map<number, Promise<MgrsCell[]>>()

/**
 * Resolve the base URL for the widget's static assets.
 *
 * EXB serves the widget folder at:
 *   <origin>/widgets/mgrs-overlay/
 *
 * We derive this at call-time (not module load) so window.location is
 * guaranteed to be populated.  Using window.location.origin directly is
 * the most robust approach because SystemJS/EXB strips import.meta.url
 * during bundling, making it unreliable inside widget code.
 *
 * The function also does a one-time check of existing <script> tags in
 * case the widget folder has been deployed under a non-standard path.
 */
function resolveWidgetBaseUrl (): string {
  const WIDGET_FOLDER = 'mgrs-overlay'

  // ── 1. Scan loaded <script> tags — most accurate, works for any path ────
  // EXB injects a <script> for the widget's own JS; its src always contains
  // the widget folder name so we can derive the root from it directly.
  try {
    const scripts = Array.from(
      document.querySelectorAll<HTMLScriptElement>('script[src]')
    )
    for (const s of scripts) {
      if (!s.src.startsWith('http')) continue
      if (!s.src.includes(WIDGET_FOLDER)) continue
      const parts = s.src.split('/')
      const idx   = parts.lastIndexOf(WIDGET_FOLDER)
      if (idx !== -1) {
        const base = parts.slice(0, idx + 1).join('/')
        console.debug('[MGRS] Base URL from script tag:', base)
        return base
      }
    }
  } catch { /* DOM not ready */ }

  // ── 2. Construct from window.location (always correct on localhost) ──────
  const { protocol, hostname, port } = window.location
  const portStr = port ? `:${port}` : ''
  const base = `${protocol}//${hostname}${portStr}/widgets/${WIDGET_FOLDER}`
  console.debug('[MGRS] Base URL from window.location:', base)
  return base
}

// Resolved lazily on first fetch so window.location + DOM are ready
let WIDGET_BASE_URL = ''

/**
 * Load a JSON file via XMLHttpRequest.
 *
 * We deliberately avoid fetch() here because EXB wraps it with a SystemJS
 * shim whose response object is missing standard properties (.ok, .header*),
 * which causes "undefined is not an object (evaluating 'o.header')" at runtime.
 * XHR is always available, always works, and sidesteps the shim entirely.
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
          `[MGRS] XHR ${xhr.status} ${xhr.statusText} — ${url} — Ensure mgrs-p0/1/2.json are in dist/runtime/`
        ))
      }
    }
    xhr.onerror  = () => reject(new Error(`[MGRS] Network error loading ${url} — check that JSON files are in dist/runtime/`))
    xhr.ontimeout = () => reject(new Error(`[MGRS] Timeout loading ${url}`))
    xhr.timeout  = 30_000   // 30 s — large files (p2 = ~15 MB) need time
    xhr.send()
  })
}

async function fetchCells (precision: number): Promise<MgrsCell[]> {
  // 1. Already resolved — instant return
  if (cellCache.has(precision)) return cellCache.get(precision)!

  // 2. Already in-flight — reuse the same Promise (no duplicate fetches)
  if (fetchCache.has(precision)) return fetchCache.get(precision)!

  // Lazy-resolve base URL on first call
  if (!WIDGET_BASE_URL) WIDGET_BASE_URL = resolveWidgetBaseUrl()

  const url = `${WIDGET_BASE_URL}/mgrs-layers/mgrs-p${precision}.json`
  console.debug(`[MGRS] Fetching: ${url}`)

  const promise = xhrGetJson(url)
    .then((data: MgrsCell[]) => {
      console.debug(`[MGRS] Loaded precision ${precision}: ${data.length} cells`)
      cellCache.set(precision, data)
      fetchCache.delete(precision)
      return data
    })
    .catch((err: Error) => {
      fetchCache.delete(precision)   // allow retry on next toggle
      throw err
    })

  fetchCache.set(precision, promise)
  return promise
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

  // ── Stable mutable refs (no stale-closure risk in async callbacks) ─────────
  const viewRef             = React.useRef<any>(null)
  const layerRef            = React.useRef<any>(null)
  const enabledRef          = React.useRef(false)
  const precisionRef        = React.useRef(-1)
  const stationaryHandleRef = React.useRef<any>(null)
  const rebuildTimerRef     = React.useRef<ReturnType<typeof setTimeout> | null>(null)

  // ── Config (safe defaults) ─────────────────────────────────────────────────
  const minP          : number  = props.config?.precisionMin  ?? 0
  const maxP          : number  = props.config?.precisionMax  ?? 3
  const lineColorHex  : string  = props.config?.lineColor     ?? '#dc3232'
  const labelColorHex : string  = props.config?.labelColor    ?? '#dc3232'
  const lineWidth     : number  = props.config?.lineWidth     ?? 1
  const showLabels    : boolean = props.config?.showLabels    !== false
  const labelFontSize : number  = props.config?.labelFontSize ?? 8

  // ── Theme tokens ───────────────────────────────────────────────────────────
  const tok = (path: string): any =>
    path.split('.').reduce((a: any, k: string) => a?.[k], theme)

  const bgColor     = tok('sys.color.surface.background') ?? '#ffffff'
  const borderColor = tok('sys.color.divider.primary')    ?? '#d9d9d9'
  const textPrimary = tok('sys.color.action.text')        ?? '#1a1a1a'
  const textMuted   = tok('sys.color.text.secondary')     ?? '#6b6b6b'
  const dangerColor = tok('sys.color.error.main')         ?? '#d32f2f'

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

  // ── Core render ────────────────────────────────────────────────────────────

  const buildGrid = React.useCallback(async (p: number) => {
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

      // Resolve extent to WGS-84
      let ext = view.extent
      if (!ext) return

      if (ext.spatialReference?.isWebMercator) {
        ext = webMercatorUtils.webMercatorToGeographic(ext)
      }

      const minLat = Math.max(ext.ymin, -80)
      const maxLat = Math.min(ext.ymax,  84)
      const minLon = Math.max(ext.xmin, -180)
      const maxLon = Math.min(ext.xmax,  180)
      if (minLat >= maxLat || minLon >= maxLon) return

      // p0 (GZD) and p1 (100 km): use pre-built global JSON, clip by centroid
      // p2 (10 km) and p3 (1 km): generate dynamically for the current viewport
      let visible: { label: string; rings: [number, number][] }[]
      if (p <= 1) {
        const allCells = await fetchCells(p)
        const PAD = 0.5
        visible = allCells.filter(c =>
          c.cx >= minLon - PAD && c.cx <= maxLon + PAD &&
          c.cy >= minLat - PAD && c.cy <= maxLat + PAD
        )
      } else {
        // p2 → MGRS precision 1 (10 km), p3 → MGRS precision 2 (1 km)
        visible = generateGrid(minLat, maxLat, minLon, maxLon, p - 1)
      }

      const lineRgba  = hexToRgba(lineColorHex)
      const labelRgba = hexToRgba(labelColorHex)

      const fillSym = {
        type   : 'simple-fill',
        color  : [0, 0, 0, 0],
        outline: { color: lineRgba, width: lineWidth }
      }

      const layer = new GraphicsLayer({
        title   : 'MGRS Grid Overlay',
        listMode: 'hide'
      })

      for (const cell of visible) {
        layer.add(new Graphic({
          geometry: new Polygon({
            rings            : [cell.rings],
            spatialReference : { wkid: 4326 }
          }),
          symbol: fillSym as any
        }))

        if (showLabels) {
          const corners = cell.rings.slice(0, 4)
          const cx = corners.reduce((s, [lo])   => s + lo, 0) / corners.length
          const cy = corners.reduce((s, [, la]) => s + la, 0) / corners.length
          layer.add(new Graphic({
            geometry: new Point({
              longitude        : cx,
              latitude         : cy,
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

      // Atomic swap — remove old layer, add new
      removeLayer()
      view.map.add(layer)
      layerRef.current = layer

    } catch (err: any) {
      console.error('[MGRS Widget] buildGrid:', err)
      setFetchError(err?.message ?? 'Unknown error')
    } finally {
      setLoading(false)
    }
  }, [lineColorHex, labelColorHex, lineWidth, showLabels, labelFontSize, removeLayer])

  // ── Debounced rebuild ──────────────────────────────────────────────────────

  const scheduleRebuild = React.useCallback((p: number, ms = 300) => {
    if (rebuildTimerRef.current !== null) clearTimeout(rebuildTimerRef.current)
    rebuildTimerRef.current = setTimeout(() => { buildGrid(p) }, ms)
  }, [buildGrid])

  // ── Stationary watcher ─────────────────────────────────────────────────────

  const attachWatcher = React.useCallback((view: any) => {
    removeWatcher()
    stationaryHandleRef.current = view.watch('stationary', (isStationary: boolean) => {
      if (!isStationary || !enabledRef.current) return
      const newP = scaleToPrecision(view.scale, minP, maxP)
      precisionRef.current = newP
      setPrecision(newP)
      scheduleRebuild(newP, 150)
    })
  }, [minP, maxP, scheduleRebuild, removeWatcher])

  // ── Toggle ─────────────────────────────────────────────────────────────────

  const toggle = React.useCallback(() => {
    const view = viewRef.current
    if (!view) return

    if (enabledRef.current) {
      enabledRef.current = false
      setEnabled(false)
      setPrecision(null)
      setFetchError(null)
      removeWatcher()
      removeLayer()
    } else {
      enabledRef.current = true
      setEnabled(true)
      const p = scaleToPrecision(view.scale, minP, maxP)
      precisionRef.current = p
      setPrecision(p)
      buildGrid(p)
      attachWatcher(view)
    }
  }, [minP, maxP, buildGrid, attachWatcher, removeLayer, removeWatcher])

  // ── Map view connected ─────────────────────────────────────────────────────

  const onViewChange = React.useCallback((jmv: JimuMapView) => {
    setJimuMapView(jmv)
    if (!jmv?.view) return

    viewRef.current = jmv.view
    const p = scaleToPrecision(jmv.view.scale, minP, maxP)
    precisionRef.current = p
    setPrecision(p)

    if (props.config?.enabledByDefault && !enabledRef.current) {
      enabledRef.current = true
      setEnabled(true)
      buildGrid(p)
      attachWatcher(jmv.view)
    }
  }, [minP, maxP, props.config?.enabledByDefault, buildGrid, attachWatcher])

  // ── React to "Enable on load" toggle in settings panel ────────────────────

  React.useEffect(() => {
    const view = viewRef.current
    if (!view) return

    if (props.config?.enabledByDefault && !enabledRef.current) {
      enabledRef.current = true
      setEnabled(true)
      const p = scaleToPrecision(view.scale, minP, maxP)
      precisionRef.current = p
      setPrecision(p)
      buildGrid(p)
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

  // ── Re-evaluate precision when range changes ───────────────────────────────

  React.useEffect(() => {
    if (!enabledRef.current || !viewRef.current) return
    const newP = scaleToPrecision(viewRef.current.scale, minP, maxP)
    precisionRef.current = newP
    setPrecision(newP)
    scheduleRebuild(newP, 300)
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

      {/* Hidden connector */}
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