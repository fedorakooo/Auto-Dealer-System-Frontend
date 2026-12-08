import { keepPreviousData, useQuery } from '@tanstack/react-query'
import {
  fetchModelVehicles,
  fetchVehicle,
  searchVehicles,
} from '@/features/vehicles/vehicleService.js'
import { vehicleResponseSchema, vehiclesResponseSchema } from '@/features/vehicles/schemas.js'
import { QK } from '@/constants/queryKeys.js'
import { VEHICLE_IN_STOCK } from '@/constants/enums.js'

export const VEHICLES_PAGE_SIZE = 12

/** Cross-model search of in-stock vehicles for the public catalog. */
export function useVehiclesCatalogQuery(api, params) {
  return useQuery({
    placeholderData: keepPreviousData,
    queryKey: QK.vehicles({ ...params, status: VEHICLE_IN_STOCK }),
    queryFn: async () => {
      const raw = await searchVehicles(api, {
        limit: VEHICLES_PAGE_SIZE,
        ...params,
        status: VEHICLE_IN_STOCK,
      })
      return vehiclesResponseSchema.parse(raw)
    },
  })
}

/** Cross-model search with exactly the given params (no catalog defaults). */
export function useVehicleSearchQuery(api, params, { enabled = true } = {}) {
  return useQuery({
    queryKey: QK.vehicles(params),
    queryFn: async () => vehiclesResponseSchema.parse(await searchVehicles(api, params)),
    enabled,
  })
}

/** Vehicles of one model (all statuses unless `params.status` is set). */
export function useModelVehiclesQuery(api, modelId, params = {}) {
  return useQuery({
    queryKey: QK.modelVehicles(modelId, params),
    queryFn: async () => {
      const raw = await fetchModelVehicles(api, modelId, { limit: 100, ...params })
      return vehiclesResponseSchema.parse(raw)
    },
    enabled: !!modelId,
  })
}

export function useVehicleDetailQuery(api, modelId, vehicleId) {
  return useQuery({
    queryKey: QK.vehicle(modelId, vehicleId),
    queryFn: async () => {
      const raw = await fetchVehicle(api, modelId, vehicleId)
      return vehicleResponseSchema.parse(raw)
    },
    enabled: !!modelId && !!vehicleId,
  })
}
