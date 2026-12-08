import { afterEach, describe, it, expect } from 'vitest'
import { lookupFilterOptions } from '@/features/lookups/lookups.js'
import { lookupsSchema } from '@/features/lookups/schemas.js'
import { codeLabel, setLanguage, t } from '@/shared/i18n/index.js'
import { describeFilter } from '@/constants/catalog.js'

const LOOKUPS = lookupsSchema.parse({
  body_types: [
    { id: 1, name: 'Sedan' },
    { id: 2, name: 'Pickup' },
  ],
  engines: [{ id: 1, name: '2.5 Hybrid', fuel_type: 'hybrid', horsepower: 218 }],
  transmissions: [{ id: 1, name: 'e-CVT', type: 'cvt', number_of_gears: 1 }],
  fuel_types: ['gasoline', 'hybrid', 'hydrogen'],
  transmission_types: ['automatic', 'cvt'],
  drive_types: ['FWD', 'AWD'],
})

afterEach(() => setLanguage('ru'))

describe('lookupFilterOptions', () => {
  it('builds options from API data, not from brand constants', () => {
    const options = lookupFilterOptions(LOOKUPS)
    expect(options.body_type).toEqual([
      { value: 'Sedan', label: 'Sedan' },
      { value: 'Pickup', label: 'Pickup' },
    ])
    expect(options.fuel_type.map((o) => o.label)).toEqual(['Бензин', 'Гибрид', 'hydrogen'])
    expect(options.transmission_type[1]).toEqual({ value: 'cvt', label: 'Вариатор' })
  })

  it('is empty while lookups load', () => {
    expect(lookupFilterOptions(undefined).body_type).toEqual([])
  })

  it('feeds filter chips', () => {
    const options = lookupFilterOptions(LOOKUPS)
    expect(describeFilter('fuel_type', 'hybrid', options)).toBe('Топливо: Гибрид')
    expect(describeFilter('sort_by', 'price')).toBe('Сортировка: Цена')
  })
})

describe('i18n', () => {
  it('switches dictionaries and interpolates params', () => {
    setLanguage('en')
    expect(codeLabel('drive', 'AWD')).toBe('all-wheel')
    expect(t('price.withCurrency', { currency: 'EUR' })).toBe('Price, EUR')
  })

  it('falls back to ru for unknown languages and to the code for unknown keys', () => {
    setLanguage('de')
    expect(codeLabel('fuel', 'diesel')).toBe('Дизель')
    expect(codeLabel('fuel', 'hydrogen')).toBe('hydrogen')
  })
})
