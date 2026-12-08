import { z } from 'zod'
import { t } from '@/shared/i18n/index.js'

export const reviewResponseSchema = z.object({
  id: z.string().uuid(),
  customer_id: z.string().uuid(),
  model_id: z.string().uuid(),
  rating: z.number(),
  title: z.string().nullable().optional(),
  comment: z.string().nullable().optional(),
  created_at: z.string().nullable().optional(),
  updated_at: z.string().nullable().optional(),
})

export const reviewsResponseSchema = z.object({
  reviews: z.array(reviewResponseSchema),
})

/** Customer form: a review of a car model. */
export const modelReviewFormSchema = z.object({
  rating: z.coerce
    .number()
    .min(1, { error: () => t('catalog.modelDetail.ratingRequired') })
    .max(5),
  title: z.string().optional(),
  comment: z.string().optional(),
})
