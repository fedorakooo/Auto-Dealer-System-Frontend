import { endpoints } from '@/services/api/endpoints.js'

/** Read-only search across all models (catalog page). */
export async function searchVehicles(api, params = {}) {
  const { data } = await api.get(endpoints.vehicles, { params })
  return data
}

/** Vehicles of one model; every vehicle is addressed through its model. */
export async function fetchModelVehicles(api, modelId, params = {}) {
  const { data } = await api.get(endpoints.modelVehicles(modelId), { params })
  return data
}

export async function fetchVehicle(api, modelId, vehicleId) {
  const { data } = await api.get(endpoints.modelVehicle(modelId, vehicleId))
  return data
}

export async function createVehicle(api, modelId, body) {
  const { data } = await api.post(endpoints.modelVehicles(modelId), body)
  return data
}

export async function updateVehicle(api, modelId, vehicleId, body) {
  const { data } = await api.patch(endpoints.modelVehicle(modelId, vehicleId), body)
  return data
}

export async function deleteVehicle(api, modelId, vehicleId) {
  await api.delete(endpoints.modelVehicle(modelId, vehicleId))
}

export async function setVehicleStatus(api, modelId, vehicleId, body) {
  const { data } = await api.post(endpoints.modelVehicleStatus(modelId, vehicleId), body)
  return data
}
