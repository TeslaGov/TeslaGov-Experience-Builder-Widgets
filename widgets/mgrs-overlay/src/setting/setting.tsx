/** @jsx jsx */
/**
 * setting.tsx
 *
 * Settings panel for the MGRS Grid Overlay widget.
 *
 * Changes from v1:
 *   • "Label colour" control added (separate from grid line colour)
 *   • gridGenerator.ts dependency removed entirely
 */

import { React, jsx, AllWidgetSettingProps } from 'jimu-core'
import { MapWidgetSelector, SettingSection, SettingRow } from 'jimu-ui/advanced/setting-components'
import { NumericInput, Switch } from 'jimu-ui'
import { useTheme } from 'jimu-theme'

// ─── Constants ────────────────────────────────────────────────────────────────

const PRECISION_NAMES: Readonly<Record<number, string>> = {
  0: 'GZD',
  1: '100 km',
  2: '10 km',
  3: '1 km'
}

// ─── Component ────────────────────────────────────────────────────────────────

export default function Setting (props: AllWidgetSettingProps<any>) {
  const theme = useTheme()
  const tok = (path: string): any =>
    path.split('.').reduce((a: any, k: string) => a?.[k], theme)

  const textMuted   = tok('sys.color.text.secondary') ?? '#6b6b6b'
  const surfaceAlt  = tok('sys.color.surface.overlay') ?? '#f5f5f5'
  const borderColor = tok('sys.color.divider.primary') ?? '#d9d9d9'

  /** Immutable-update helper for Jimu config (uses Immutable.js .set under the hood) */
  const set = (field: string, value: any) =>
    props.onSettingChange({ id: props.id, config: props.config.set(field, value) })

  // Derived config values with safe defaults
  const precisionMin  : number  = props.config?.precisionMin  ?? 0
  const precisionMax  : number  = props.config?.precisionMax  ?? 3
  const lineColor     : string  = props.config?.lineColor     ?? '#dc3232'
  const labelColor    : string  = props.config?.labelColor    ?? '#dc3232'
  const lineWidth     : number  = props.config?.lineWidth     ?? 1
  const showLabels    : boolean = props.config?.showLabels    !== false
  const labelFontSize : number  = props.config?.labelFontSize ?? 8

  // Colour-swatch shared styles
  const swatchStyle: React.CSSProperties = {
    width       : 34,
    height      : 28,
    padding     : 2,
    border      : `1px solid ${borderColor}`,
    borderRadius: 3,
    cursor      : 'pointer',
    background  : 'none'
  }

  return (
    <div style={{ padding: '4px 0' }}>

      {/* ── Map ─────────────────────────────────────────────────────────── */}
      <SettingSection title="Map">
        <SettingRow>
          <MapWidgetSelector
            useMapWidgetIds={props.useMapWidgetIds}
            onSelect={(ids) =>
              props.onSettingChange({ id: props.id, useMapWidgetIds: ids })
            }
          />
        </SettingRow>
      </SettingSection>

      {/* ── Behaviour ───────────────────────────────────────────────────── */}
      <SettingSection title="Behaviour">
        <SettingRow label="Enable on load" flow="no-wrap">
          <Switch
            checked={!!props.config?.enabledByDefault}
            onChange={(e) =>
              set('enabledByDefault', (e.target as HTMLInputElement).checked)
            }
          />
        </SettingRow>
      </SettingSection>

      {/* ── Grid Precision ──────────────────────────────────────────────── */}
      <SettingSection title="Grid Precision">

        <SettingRow
          label={
            <div>
              <div>Minimum precision</div>
              <div style={{ fontSize: 11, color: textMuted, marginTop: 1 }}>
                Coarsest level shown at small scales
              </div>
            </div>
          }
        >
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 2 }}>
            <NumericInput
              style={{ width: 56 }}
              min={0}
              max={precisionMax}
              value={precisionMin}
              onChange={(val: number) => set('precisionMin', Math.min(val, precisionMax))}
            />
            <span style={{ fontSize: 10, color: textMuted }}>
              {PRECISION_NAMES[precisionMin]}
            </span>
          </div>
        </SettingRow>

        <SettingRow
          label={
            <div>
              <div>Maximum precision</div>
              <div style={{ fontSize: 11, color: textMuted, marginTop: 1 }}>
                Finest level shown at large scales
              </div>
            </div>
          }
        >
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 2 }}>
            <NumericInput
              style={{ width: 56 }}
              min={precisionMin}
              max={3}
              value={precisionMax}
              onChange={(val: number) => set('precisionMax', Math.max(val, precisionMin))}
            />
            <span style={{ fontSize: 10, color: textMuted }}>
              {PRECISION_NAMES[precisionMax]}
            </span>
          </div>
        </SettingRow>

        {/* Scale reference card */}
        <SettingRow>
          <div style={{
            background  : surfaceAlt,
            border      : `1px solid ${borderColor}`,
            borderRadius: 4,
            padding     : '8px 10px',
            fontSize    : 11,
            color       : textMuted,
            lineHeight  : 1.6,
            width       : '100%'
          }}>
            <strong style={{ display: 'block', marginBottom: 2 }}>Auto scale thresholds</strong>
            Precision 0 (GZD) — scales &gt; 1 : 5 000 000<br />
            Precision 1 (100 km) — 1 : 1 000 000 – 1 : 5 000 000<br />
            Precision 2 (10 km) — 1 : 100 000 – 1 : 1 000 000<br />
            Precision 3 (1 km) — scales &lt; 1 : 100 000
          </div>
        </SettingRow>

      </SettingSection>

      {/* ── Appearance ──────────────────────────────────────────────────── */}
      <SettingSection title="Appearance">

        {/* Grid line colour */}
        <SettingRow label="Grid line colour" flow="no-wrap">
          <input
            type="color"
            value={lineColor}
            onChange={(e) => set('lineColor', e.target.value)}
            title="Grid line colour"
            style={swatchStyle}
          />
        </SettingRow>

        {/* Label colour — new independent control */}
        <SettingRow label="Label colour" flow="no-wrap">
          <input
            type="color"
            value={labelColor}
            onChange={(e) => set('labelColor', e.target.value)}
            title="Label text colour"
            style={{
              ...swatchStyle,
              opacity: showLabels ? 1 : 0.4,
              pointerEvents: showLabels ? 'auto' : 'none'
            }}
          />
        </SettingRow>

        {/* Line width */}
        <SettingRow label="Line width (px)" flow="no-wrap">
          <NumericInput
            style={{ width: 64 }}
            min={0.5}
            max={4}
            step={0.5}
            value={lineWidth}
            onChange={(val: number) => set('lineWidth', val)}
          />
        </SettingRow>

        {/* Show labels */}
        <SettingRow label="Show labels" flow="no-wrap">
          <Switch
            checked={showLabels}
            onChange={(e) => set('showLabels', (e.target as HTMLInputElement).checked)}
          />
        </SettingRow>

        {/* Label font size — disabled when labels are hidden */}
        <SettingRow label="Label size (pt)" flow="no-wrap">
          <NumericInput
            style={{ width: 64 }}
            min={6}
            max={18}
            value={labelFontSize}
            onChange={(val: number) => set('labelFontSize', val)}
            disabled={!showLabels}
          />
        </SettingRow>

      </SettingSection>

    </div>
  )
}