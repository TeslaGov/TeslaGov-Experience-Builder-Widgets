/** @jsx jsx */
import { React, jsx, AllWidgetSettingProps } from 'jimu-core'
import { MapWidgetSelector, SettingSection, SettingRow } from 'jimu-ui/advanced/setting-components'
import { NumericInput, Label, Switch } from 'jimu-ui'


export default function Setting(props: AllWidgetSettingProps<any>) {
  const onMapSelected = (useMapWidgetIds: string[]) => {
    props.onSettingChange({
      id: props.id,
      useMapWidgetIds
    })
  }

  const updateField = (field: string, value: any) => {
    props.onSettingChange({
      id: props.id,
      config: props.config.set(field, value)
    })
  }

  return (
    <div className="widget-setting-mgrs-overlay" style={{ padding: 6 }}>
      <SettingSection title="Map">
        <SettingRow>
          <MapWidgetSelector
            useMapWidgetIds={props.useMapWidgetIds}
            onSelect={onMapSelected}
          />
        </SettingRow>
      </SettingSection>

      <SettingSection title="Grid Settings">
        <SettingRow label="Show grid on by default">
          <Switch
            checked={!!props.config.enabledByDefault}
            onChange={e => updateField('enabledByDefault', e.target.checked)}
          />
        </SettingRow>

        <SettingRow label={<span style={{ minWidth: 110, display: 'inline-block' }}>Min Latitude</span>}>
          <NumericInput
            style={{ width: 80, minWidth: 0 }}
            value={props.config.minLat ?? 35}
            onChange={val => updateField('minLat', val)}
          />
        </SettingRow>
        <SettingRow label={<span style={{ minWidth: 110, display: 'inline-block' }}>Max Latitude</span>}>
          <NumericInput
            style={{ width: 80, minWidth: 0 }}
            value={props.config.maxLat ?? 36}
            onChange={val => updateField('maxLat', val)}
          />
        </SettingRow>

        <SettingRow label={<span style={{ minWidth: 110, display: 'inline-block' }}>Min Longitude</span>}>
          <NumericInput
            style={{ width: 80, minWidth: 0 }}
            value={props.config.minLon ?? -86}
            onChange={val => updateField('minLon', val)}
          />
        </SettingRow>
        <SettingRow label={<span style={{ minWidth: 110, display: 'inline-block' }}>Max Longitude</span>}>
          <NumericInput
            style={{ width: 80, minWidth: 0 }}
            value={props.config.maxLon ?? -85}
            onChange={val => updateField('maxLon', val)}
          />
        </SettingRow>

        <SettingRow label={<span style={{ minWidth: 110, display: 'inline-block' }}>Min Precision</span>}>
          <NumericInput
            style={{ width: 80, minWidth: 0 }}
            min={0}
            max={2}
            value={props.config.precisionMin ?? 1}
            onChange={val => updateField('precisionMin', val)}
          />
        </SettingRow>
        <SettingRow label={<span style={{ minWidth: 110, display: 'inline-block' }}>Max Precision</span>}>
          <NumericInput
            style={{ width: 80, minWidth: 0 }}
            min={0}
            max={2}
            value={props.config.precisionMax ?? 2}
            onChange={val => updateField('precisionMax', val)}
          />
        </SettingRow>
      </SettingSection>
    </div>
  )
}