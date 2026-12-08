import { endpoints } from '@/services/api/endpoints.js'

export async function fetchModels(api, params = {}) {
  const { data } = await api.get(endpoints.models, {
    params,
  })
  return data
}
export async function fetchModelTrims(api, modelId) {
  const { data } = await api.get(endpoints.modelTrims(modelId))
  return data
}
export async function fetchModel(api, modelId) {
  const { data } = await api.get(endpoints.model(modelId))
  return data
}
