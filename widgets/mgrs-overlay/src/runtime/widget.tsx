/** @jsx jsx */
/** @jsxFrag React.Fragment */
import { React, jsx, AllWidgetProps } from 'jimu-core'

import { JimuMapViewComponent, JimuMapView, loadArcGISJSAPIModules } from 'jimu-arcgis'
import { generateGrid } from './utils'
import { Button, Icon, Switch } from 'jimu-ui'
import { useTheme } from 'jimu-theme'
import layersIcon from 'jimu-ui/lib/icons/layers.svg'



export default function Widget(props: AllWidgetProps<any>) {
  const [jimuMapView, setJimuMapView] = React.useState<JimuMapView | null>(null)
  const [enabled, setEnabled] = React.useState(
    props.config?.enabledByDefault ?? false
  )
  const [displayPrecision, setDisplayPrecision] = React.useState(1)

  // ── Theme ─────────────────────────────────────────────────────────────────
  // Experience Builder's theme object has changed across versions.
  // We probe the most common paths in order of likelihood so this works on
  // both the older (< 1.13) token schema and the newer sys/ref schema.
  const theme = useTheme()

  React.useEffect(() => {
    console.log('THEME DUMP: ', JSON.stringify(theme, null, 2))
}, [theme])

  // Helper: walk a dot-path string on an object, returning undefined if missing
  const get = (obj: any, path: string): any =>
    path.split('.').reduce((acc, k) => acc?.[k], obj)

  // Surface / background
  const cardBg =
    get(theme, 'sys.color.surface.background') ??
    get(theme, 'surfaces.surface1.bg') ??
    get(theme, 'body.bg') ??
    '#ffffff'

  // Border colour
  const cardBorder =
    get(theme, 'sys.color.divider.primary') ??
    get(theme, 'colors.border') ??
    get(theme, 'components.divider.color') ??
    '#e0e0e0'

  // Box shadow
  const cardShadow =
    get(theme, 'shadows.sm') ??
    '0 1px 4px 0 rgba(0,0,0,0.08)'

  // Primary text
  let textColor =
    get(theme, 'sys.color.action.text')

  // Primary brand colour
  const primaryColor =
    get(theme, 'sys.color.primary.main') ??
    get(theme, 'palette.primary.main') ??
    get(theme, 'colors.primary') ??
    '#1890ff'

  // Light tint of primary (used as active background)
  const primaryBg =
    get(theme, 'sys.color.primary.light') ??
    get(theme, 'palette.primary.light') ??
    get(theme, 'colors.primaryLight') ??
    '#e5f2ff'

  // Danger / error colour
  let dangerColor =
    get(theme, 'sys.color.error.main') ??
    get(theme, 'palette.danger.main') ??
    get(theme, 'colors.danger') ??
    '#ff4d4f'
  if (theme?.isDark) dangerColor = '#fff'

  // ── Derived toggle styles (depend on `enabled` state + theme) ────────────
  const toggleBg     = enabled ? primaryBg    : cardBg
  const toggleBorder = enabled ? primaryColor : cardBorder
  const toggleColor  = enabled ? primaryColor : textColor
  const toggleShadow = enabled
    ? `0 0 0 2px ${primaryColor}33`
    : 'none'

  // ── Refs ──────────────────────────────────────────────────────────────────
  const layerRef        = React.useRef<any>(null)
  const enabledRef      = React.useRef(false)
  const precisionRef    = React.useRef(1)
  const jimuMapViewRef  = React.useRef<JimuMapView | null>(null)

  React.useEffect(() => {
    jimuMapViewRef.current = jimuMapView
  }, [jimuMapView])

  // ── Bounding-box config ───────────────────────────────────────────────────
  const minLat = props.config?.minLat ?? 35
  const maxLat = props.config?.maxLat ?? 36
  const minLon = props.config?.minLon ?? -86
  const maxLon = props.config?.maxLon ?? -85

  // ── Precision vs. map scale ───────────────────────────────────────────────
  // Clamp precision to config's allowed range
  const getPrecisionForScale = (scale: number): number => {
    const minP = props.config?.precisionMin ?? 1
    const maxP = props.config?.precisionMax ?? 2
    let p = scale > 500000 ? 1 : 2
    if (p < minP) p = minP
    if (p > maxP) p = maxP
    return p
  }

  // ── Grid layer builder ────────────────────────────────────────────────────
  const buildGridLayer = React.useCallback(
    async (precision: number) => {
      // Clamp precision to config's allowed range
      const minP = props.config?.precisionMin ?? 1
      const maxP = props.config?.precisionMax ?? 2
      let p = precision
      if (p < minP) p = minP
      if (p > maxP) p = maxP

      const view = jimuMapViewRef.current?.view
      if (!view) return

      const [GraphicsLayer, Graphic, Polygon, TextSymbol, Point] =
        await loadArcGISJSAPIModules([
          'esri/layers/GraphicsLayer',
          'esri/Graphic',
          'esri/geometry/Polygon',
          'esri/symbols/TextSymbol',
          'esri/geometry/Point'
        ])

      // Remove any previous grid layer
      if (layerRef.current) {
        view.map.remove(layerRef.current)
        layerRef.current.destroy()
        layerRef.current = null
      }


      const grid = generateGrid(minLat, maxLat, minLon, maxLon, p)
      if (!grid.length) {
        console.warn('MGRS grid: no cells generated — check bounding-box settings or precision range.')
        return
      }

      const layer = new GraphicsLayer({ title: 'MGRS Grid' })

      for (const cell of grid) {
        // Cell outline
        layer.add(
          new Graphic({
            geometry: new Polygon({
              rings: [cell.rings],
              spatialReference: { wkid: 4326 }
            }),
            symbol: {
              type: 'simple-fill',
              color: [0, 0, 0, 0],
              outline: { color: [220, 50, 50], width: 1 }
            }
          })
        )

        // Centroid label
        if (cell.label && cell.rings.length > 1) {
          const pts = cell.rings.slice(0, -1)
          const cx = pts.reduce((s: number, [lon]: number[]) => s + lon, 0) / pts.length
          const cy = pts.reduce((s: number, [, lat]: number[]) => s + lat, 0) / pts.length

          layer.add(
            new Graphic({
              geometry: new Point({
                longitude: cx,
                latitude: cy,
                spatialReference: { wkid: 4326 }
              }),
              symbol: new TextSymbol({
                text: cell.label,
                color: [30, 30, 30],
                font: { size: p === 2 ? 7 : 9 },
                haloColor: [255, 255, 255],
                haloSize: 1.5,
                horizontalAlignment: 'center',
                verticalAlignment: 'middle'
              })
            })
          )
        }
      }

      view.map.add(layer)
      layerRef.current = layer
    },
    [minLat, maxLat, minLon, maxLon]
  )

  // ── Remove grid layer ─────────────────────────────────────────────────────
  const removeGridLayer = React.useCallback(() => {
    const view = jimuMapViewRef.current?.view
    if (layerRef.current && view) {
      view.map.remove(layerRef.current)
      layerRef.current.destroy()
      layerRef.current = null
    }
  }, [])

  // ── Toggle handler ────────────────────────────────────────────────────────
  const toggleGrid = async () => {
    if (!jimuMapViewRef.current?.view) return

    if (!enabledRef.current) {
      const p = getPrecisionForScale(jimuMapViewRef.current.view.scale)
      precisionRef.current = p
      setDisplayPrecision(p)
      await buildGridLayer(p)
      enabledRef.current = true
      setEnabled(true)
    } else {
      removeGridLayer()
      enabledRef.current = false
      setEnabled(false)
    }
  }

  // Respond to changes in enabledByDefault setting immediately
  React.useEffect(() => {
    if (!jimuMapViewRef.current?.view) return
    if (props.config?.enabledByDefault && !enabledRef.current) {
      toggleGrid()
    } else if (!props.config?.enabledByDefault && enabledRef.current) {
      toggleGrid()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [props.config?.enabledByDefault, jimuMapView])

  // ── Scale watcher ─────────────────────────────────────────────────────────
  React.useEffect(() => {
    if (!jimuMapView?.view) return

    const handle = jimuMapView.view.watch('scale', async (scale: number) => {
      if (!enabledRef.current) return

      const newP = getPrecisionForScale(scale)
      if (newP === precisionRef.current) return

      precisionRef.current = newP
      setDisplayPrecision(newP)
      await buildGridLayer(newP)
    })

    return () => handle?.remove()
  }, [jimuMapView, buildGridLayer])

  // ── Render ────────────────────────────────────────────────────────────────
  const hasMap = !!props.useMapWidgetIds?.[0]

  return (
    <div
      style={{
        border: `1px solid ${cardBorder}`,
        borderRadius: 0,
        background: cardBg,
        boxShadow: cardShadow,
        padding: 0,
        minHeight: 56,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        width: '100%',
      }}
    >
      <div
        style={{
          padding: '0 24px',
          fontWeight: 600,
          fontSize: 17,
          color: textColor,
        }}
      >
        MGRS Overlay
      </div>

        <div style={{ marginRight: 12 }}>
        <Switch
            checked={enabled}
            onChange={toggleGrid}
            disabled={!jimuMapView}
            style={{
            width: 48,
            height: 28,
            }}
            aria-label="Toggle MGRS Grid Layer"
        />
        </div>

      {hasMap ? (
        <div style={{ display: 'none' }}>
          <JimuMapViewComponent
            useMapWidgetId={props.useMapWidgetIds[0]}
            onActiveViewChange={(view) => setJimuMapView(view)}
          />
        </div>
      ) : (
        <span style={{ color: dangerColor, marginLeft: 12, fontSize: 13 }}>
          ⚠ Select a map widget in settings
        </span>
      )}
    </div>
  )
}