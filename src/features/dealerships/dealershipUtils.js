import { compareText, getLocale } from '@/lib/format.js'
import { t } from '@/shared/i18n/index.js'

const STARS = [5, 4, 3, 2, 1]

/** "4,5" for a decimal rating, or null when there is none. */
export function formatRating(value) {
  if (value === null || value === undefined || value === '') return null
  const n = Number(value)
  if (!Number.isFinite(n)) return null
  return n.toLocaleString(getLocale(), { minimumFractionDigits: 1, maximumFractionDigits: 1 })
}

/** "1 review", "3 reviews" in the current language (Russian plural forms included). */
export function pluralizeReviews(count) {
  const n = Math.abs(Number(count) || 0)
  return t('dealerships.reviewsCount', { count: n })
}

/** Rows for the rating histogram, from 5 stars down to 1, with a 0–100 share of the visible reviews. */
export function ratingDistributionRows(summary) {
  const total = summary?.reviews_count || 0
  return STARS.map((star) => {
    const count = Number(
      summary?.distribution?.[star] ?? summary?.distribution?.[String(star)] ?? 0
    )
    return { star, count, percent: total ? Math.round((count / total) * 100) : 0 }
  })
}

export function hasOfficialReply(review) {
  return (review?.comments ?? []).some((comment) => comment.is_official)
}

/** OpenStreetMap link for the dealership coordinates, or null when they are unknown. */
export function dealershipMapUrl(dealership) {
  const lat = Number(dealership?.latitude)
  const lon = Number(dealership?.longitude)
  if (
    dealership?.latitude == null ||
    dealership?.latitude === '' ||
    dealership?.longitude == null ||
    dealership?.longitude === '' ||
    !Number.isFinite(lat) ||
    !Number.isFinite(lon) ||
    Math.abs(lat) > 90 ||
    Math.abs(lon) > 180
  ) {
    return null
  }
  return `https://www.openstreetmap.org/?mlat=${lat}&mlon=${lon}#map=16/${lat}/${lon}`
}

/** Weighted average rating over a list of dealerships, ignoring those without reviews. */
export function networkRating(dealerships) {
  let total = 0
  let sum = 0
  for (const dealership of dealerships ?? []) {
    const count = dealership.reviews_count || 0
    const average = Number(dealership.rating_average)
    if (count && Number.isFinite(average)) {
      total += count
      sum += average * count
    }
  }
  return { reviewsCount: total, average: total ? sum / total : null }
}

/** Active dealerships only (a missing flag counts as active). */
export function activeDealerships(dealerships) {
  return (dealerships ?? []).filter((dealership) => dealership.is_active !== false)
}

/** Groups dealerships by country and city: [{ country, cities: [{ id, name, count }] }], sorted by name. */
export function groupDealershipsByCountry(dealerships, cities) {
  const byCity = new Map()
  for (const dealership of dealerships) {
    byCity.set(dealership.city_id, (byCity.get(dealership.city_id) ?? 0) + 1)
  }
  const countries = new Map()
  for (const city of cities) {
    const count = byCity.get(city.id)
    if (!count) continue
    const country = city.country || t('company.otherCountries')
    if (!countries.has(country)) countries.set(country, [])
    countries.get(country).push({ id: city.id, name: city.name, count })
  }
  return [...countries.entries()]
    .map(([country, items]) => ({
      country,
      cities: items.sort((a, b) => compareText(a.name, b.name)),
    }))
    .sort((a, b) => compareText(a.country, b.country))
}
