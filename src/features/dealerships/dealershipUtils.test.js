import { describe, expect, it } from 'vitest'
import {
  dealershipMapUrl,
  formatRating,
  hasOfficialReply,
  networkRating,
  pluralizeReviews,
  ratingDistributionRows,
} from '@/features/dealerships/dealershipUtils.js'

describe('formatRating', () => {
  it('formats a decimal string with one fraction digit', () => {
    expect(formatRating('4.50')).toBe('4,5')
  })

  it('returns null without a rating', () => {
    expect(formatRating(null)).toBeNull()
    expect(formatRating('')).toBeNull()
  })
})

describe('pluralizeReviews', () => {
  it.each([
    [0, '0 отзывов'],
    [1, '1 отзыв'],
    [3, '3 отзыва'],
    [5, '5 отзывов'],
    [11, '11 отзывов'],
    [21, '21 отзыв'],
    [112, '112 отзывов'],
  ])('%i -> %s', (count, expected) => {
    expect(pluralizeReviews(count)).toBe(expected)
  })
})

describe('ratingDistributionRows', () => {
  it('orders stars from 5 to 1 and computes shares', () => {
    const rows = ratingDistributionRows({
      reviews_count: 4,
      distribution: { 1: 1, 2: 0, 3: 0, 4: 1, 5: 2 },
    })
    expect(rows.map((row) => row.star)).toEqual([5, 4, 3, 2, 1])
    expect(rows[0]).toEqual({ star: 5, count: 2, percent: 50 })
    expect(rows[4].percent).toBe(25)
  })

  it('handles an empty summary', () => {
    expect(ratingDistributionRows(null).every((row) => row.percent === 0)).toBe(true)
  })
})

describe('hasOfficialReply', () => {
  it('detects a reply from the dealership', () => {
    expect(hasOfficialReply({ comments: [{ is_official: false }, { is_official: true }] })).toBe(
      true
    )
    expect(hasOfficialReply({ comments: [{ is_official: false }] })).toBe(false)
  })
})

describe('dealershipMapUrl', () => {
  it('builds an OpenStreetMap link', () => {
    expect(dealershipMapUrl({ latitude: '53.9388', longitude: '27.6953' })).toBe(
      'https://www.openstreetmap.org/?mlat=53.9388&mlon=27.6953#map=16/53.9388/27.6953'
    )
  })

  it('returns null without coordinates', () => {
    expect(dealershipMapUrl({ latitude: null, longitude: '1' })).toBeNull()
  })
})

describe('networkRating', () => {
  it('weights averages by the number of reviews', () => {
    const result = networkRating([
      { rating_average: '5.00', reviews_count: 1 },
      { rating_average: '2.00', reviews_count: 2 },
      { rating_average: null, reviews_count: 0 },
    ])
    expect(result.reviewsCount).toBe(3)
    expect(result.average).toBeCloseTo(3)
  })
})
