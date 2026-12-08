import { useMutation, useQueryClient } from '@tanstack/react-query'
import {
  createVehicle,
  deleteVehicle,
  setVehicleStatus,
  updateVehicle,
} from '@/features/vehicles/vehicleService.js'
import { QK } from '@/constants/queryKeys.js'

/** Refetches models (stock counters, nested vehicles) and every vehicle search. */
export function useRefreshCatalog() {
  const queryClient = useQueryClient()
  return () => {
    queryClient.invalidateQueries({ queryKey: QK.all.model })
    queryClient.invalidateQueries({ queryKey: QK.all.models })
    queryClient.invalidateQueries({ queryKey: QK.all.vehicles })
  }
}

/**
 * Creates (`vehicle` null) or updates a vehicle of one model from the staff form values.
 * A status change goes through its own endpoint so the reason lands in the status history.
 */
export function useSaveVehicleMutation(api, modelId, { onSuccess } = {}) {
  const refresh = useRefreshCatalog()
  return useMutation({
    mutationFn: async ({ vehicle, values, statusChanged }) => {
      const body = {
        trim_id: values.trim_id,
        dealership_id: values.dealership_id,
        vin: values.vin,
        production_year: values.production_year,
        exterior_color: values.exterior_color,
        interior_color: values.interior_color || null,
        price: values.price,
      }
      if (!vehicle) {
        return createVehicle(api, modelId, { ...body, status: values.status })
      }
      if (statusChanged) {
        await setVehicleStatus(api, modelId, vehicle.id, {
          status: values.status,
          reason: values.status_reason || null,
        })
      }
      return updateVehicle(api, modelId, vehicle.id, body)
    },
    onSuccess: (...args) => {
      onSuccess?.(...args)
      refresh()
    },
  })
}

export function useDeleteVehicleMutation(api, modelId, { onSuccess, onError } = {}) {
  const refresh = useRefreshCatalog()
  return useMutation({
    mutationFn: (vehicle) => deleteVehicle(api, modelId, vehicle.id),
    onSuccess: (...args) => {
      onSuccess?.(...args)
      refresh()
    },
    onError,
  })
}
