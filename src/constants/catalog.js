import { t } from '@/shared/i18n/index.js'

/**
 * Static catalog labels; brand-specific option lists come from GET /lookups.
 * Labels are getters so they are translated on access (render time), never at module load.
 */
export const SORT_OPTIONS = [
  {
    value: 'price',
    get label() {
      return t('common.sort.price')
    },
  },
  {
    value: 'production_year',
    get label() {
      return t('common.sort.productionYear')
    },
  },
]

function translatedLabels(keys) {
  const labels = {}
  for (const [code, key] of Object.entries(keys)) {
    Object.defineProperty(labels, code, { enumerable: true, get: () => t(key) })
  }
  return labels
}

export const ROLE_LABELS = translatedLabels({
  customer: 'common.roles.customer',
  employee: 'common.roles.employee',
  admin: 'common.roles.admin',
})

export const FILTER_LABELS = translatedLabels({
  model_id: 'common.filters.model',
  model_name: 'common.filters.model',
  body_type: 'common.filters.bodyType',
  fuel_type: 'common.filters.fuelType',
  transmission_type: 'common.filters.transmissionType',
  sort_by: 'common.filters.sortBy',
})

/** Human readable "Label: value" text for an active catalog filter chip. */
export function describeFilter(name, value, optionGroups = {}) {
  const groups = { sort_by: SORT_OPTIONS, ...optionGroups }
  const option = groups[name]?.find((item) => item.value === value)
  return `${FILTER_LABELS[name] ?? name}: ${option?.label ?? value}`
}
