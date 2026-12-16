import { z } from 'zod'
import { t } from '@/shared/i18n/index.js'

const decimal = z.union([z.string(), z.number()])

export const dealershipResponseSchema = z.object({
  id: z.number(),
  name: z.string(),
  address: z.string(),
  city_id: z.number(),
  phone_number: z.string().nullable().optional(),
  email: z.string().nullable().optional(),
  opening_hours: z.string().nullable().optional(),
  latitude: decimal.nullable().optional(),
  longitude: decimal.nullable().optional(),
  is_active: z.boolean().optional(),
  description: z.string().nullable().optional(),
  updated_at: z.string().nullable().optional(),
  rating_average: decimal.nullable().optional(),
  reviews_count: z.number().default(0),
  cover_url: z.string().nullable().optional(),
})

export const dealershipsResponseSchema = z.object({
  dealerships: z.array(dealershipResponseSchema),
  total: z.number(),
})

export const managedDealershipsResponseSchema = z.array(dealershipResponseSchema)

export const dealershipReviewCommentSchema = z.object({
  id: z.string().uuid(),
  review_id: z.string().uuid(),
  author_user_id: z.string().uuid(),
  author_name: z.string().nullable().optional(),
  body: z.string(),
  is_official: z.boolean(),
  created_at: z.string().nullable().optional(),
})

export const dealershipReviewSchema = z.object({
  id: z.string().uuid(),
  dealership_id: z.number(),
  customer_id: z.string().uuid(),
  author_name: z.string().nullable().optional(),
  is_verified_customer: z.boolean().default(false),
  rating: z.number(),
  title: z.string().nullable().optional(),
  comment: z.string().nullable().optional(),
  is_hidden: z.boolean().default(false),
  comments: z.array(dealershipReviewCommentSchema).default([]),
  created_at: z.string().nullable().optional(),
  updated_at: z.string().nullable().optional(),
})

export const dealershipRatingSummarySchema = z.object({
  reviews_count: z.number(),
  average_rating: decimal.nullable().optional(),
  distribution: z.record(z.string(), z.number()),
})

export const dealershipReviewsResponseSchema = z.object({
  reviews: z.array(dealershipReviewSchema),
  total: z.number(),
  summary: dealershipRatingSummarySchema,
})

const maxLength = (max) => ({ error: () => t('dealerships.validation.maxLength', { max }) })

const coordinate = (min, max) =>
  z
    .string()
    .trim()
    .min(1, { error: () => t('dealerships.validation.coordinate', { min, max }) })
    .refine(
      (value) => Number.isFinite(Number(value)) && Number(value) >= min && Number(value) <= max,
      { error: () => t('dealerships.validation.coordinate', { min, max }) }
    )

/** Staff form: description, contacts and opening hours of a dealership page. */
export const dealershipInfoFormSchema = z.object({
  description: z.string().max(5000, maxLength(5000)),
  phone_number: z.string().max(20, maxLength(20)),
  email: z.union([
    z.literal(''),
    z.string().email({ error: () => t('dealerships.validation.email') }),
  ]),
  opening_hours: z.string().max(255, maxLength(255)),
  latitude: coordinate(-90, 90),
  longitude: coordinate(-180, 180),
})

/** Customer form: a dealership review (create or edit). */
export const dealershipReviewFormSchema = z.object({
  rating: z.coerce
    .number()
    .int()
    .min(1, { error: () => t('dealerships.validation.ratingRequired') })
    .max(5),
  title: z.string().max(255, maxLength(255)).optional(),
  comment: z.string().max(5000, maxLength(5000)).optional(),
})
