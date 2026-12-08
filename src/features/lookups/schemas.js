import { z } from 'zod'

/** Catalog reference data of this deployment (GET /lookups). */
export const lookupsSchema = z.object({
  body_types: z.array(z.object({ id: z.number(), name: z.string() })),
  engines: z.array(
    z.object({
      id: z.number(),
      name: z.string(),
      fuel_type: z.string(),
      horsepower: z.number().nullable(),
    })
  ),
  transmissions: z.array(
    z.object({ id: z.number(), name: z.string(), type: z.string(), number_of_gears: z.number() })
  ),
  fuel_types: z.array(z.string()),
  transmission_types: z.array(z.string()),
  drive_types: z.array(z.string()),
})
