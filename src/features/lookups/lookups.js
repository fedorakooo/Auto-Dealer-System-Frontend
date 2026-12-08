import { codeLabel } from '@/shared/i18n/index.js'

/** Select options for the catalog filters; body types keep their DB names as labels. */
export function lookupFilterOptions(lookups) {
  if (!lookups) return { body_type: [], fuel_type: [], transmission_type: [] }
  return {
    body_type: lookups.body_types.map((b) => ({ value: b.name, label: b.name })),
    fuel_type: lookups.fuel_types.map((code) => ({ value: code, label: codeLabel('fuel', code) })),
    transmission_type: lookups.transmission_types.map((code) => ({
      value: code,
      label: codeLabel('transmission', code),
    })),
  }
}
