import { z } from 'zod'
import { VEHICLE_STATUSES } from '@/constants/enums.js'
import { t } from '@/shared/i18n/index.js'

const decimalLike = z.union([z.string(), z.number()]).transform((v) => String(v))

export const vehicleResponseSchema = z.object({
  id: z.string().uuid(),
  model_id: z.string().uuid(),
  trim_id: z.string().uuid(),
  dealership_id: z.number(),
  vin: z.string(),
  production_year: z.number(),
  exterior_color: z.string(),
  interior_color: z.string().nullable().optional(),
  price: decimalLike,
  status: z.enum(VEHICLE_STATUSES).optional(),
  created_at: z.string().nullable().optional(),
  updated_at: z.string().nullable().optional(),
  model_name: z.string().nullable().optional(),
  trim_name: z.string().nullable().optional(),
  images: z.array(z.string()).nullable().optional(),
  model_images: z.array(z.string()).nullable().optional(),
})

export const vehiclesResponseSchema = z.object({
  vehicles: z.array(vehicleResponseSchema),
  total: z.number(),
})

const currentYear = new Date().getFullYear()

/** Staff form: create or edit a vehicle of one model. */
export const vehicleFormSchema = z.object({
  trim_id: z.string().uuid({ error: () => t('staff.vehicleForm.errors.trim') }),
  dealership_id: z.coerce
    .number()
    .int()
    .positive({ error: () => t('staff.vehicleForm.errors.dealership') }),
  vin: z
    .string()
    .trim()
    .toUpperCase()
    .regex(/^[A-HJ-NPR-Z0-9]{17}$/, {
      error: () => t('staff.vehicleForm.errors.vin'),
    }),
  production_year: z.coerce
    .number()
    .int()
    .min(1990, { error: () => t('staff.vehicleForm.errors.yearMin', { year: 1990 }) })
    .max(currentYear + 1, {
      error: () => t('staff.vehicleForm.errors.yearMax', { year: currentYear + 1 }),
    }),
  exterior_color: z
    .string()
    .trim()
    .min(1, { error: () => t('staff.vehicleForm.errors.color') })
    .max(50),
  interior_color: z.string().trim().max(50).optional(),
  price: z.string().regex(/^\d+(\.\d{1,2})?$/, {
    error: () => t('staff.vehicleForm.errors.price'),
  }),
  status: z.string().optional(), // disabled (order-managed) selects submit nothing
  status_reason: z
    .string()
    .max(1000, { error: () => t('staff.vehicleForm.errors.reasonMax', { max: 1000 }) })
    .optional(),
})
