import { z } from 'zod'

export const modelResponseSchema = z.object({
  id: z.string().uuid(),
  body_type_id: z.number(),
  name: z.string(),
  model_code: z.string().nullable().optional(),
  is_in_production: z.boolean().nullable().optional(),
  production_year_start: z.number().optional(),
  production_year_end: z.number().nullable().optional(),
  description: z.string().nullable().optional(),
  created_at: z.string().nullable().optional(),
  updated_at: z.string().nullable().optional(),
  images: z.array(z.string()).nullable().optional(),
  vehicles_in_stock: z.number().optional().default(0),
  min_price: z
    .union([z.string(), z.number()])
    .nullable()
    .optional()
    .transform((v) => (v == null ? null : String(v))),
})

export const trimResponseSchema = z.object({
  id: z.string().uuid(),
  model_id: z.string().uuid(),
  name: z.string(),
  engine_id: z.number(),
  transmission_id: z.number(),
  drive_type: z.string().nullable().optional(),
  max_speed_kmh: z.number().nullable().optional(),
  acceleration_0_100_sec: z.union([z.string(), z.number()]).nullable().optional(),
  fuel_tank_capacity_l: z.number().nullable().optional(),
  curb_weight_kg: z.number().nullable().optional(),
  gross_weight_kg: z.number().nullable().optional(),
})

export const trimsResponseSchema = z.object({
  trims: z.array(trimResponseSchema),
})

export const modelsResponseSchema = z.object({
  models: z.array(modelResponseSchema),
  total: z.number(),
})
