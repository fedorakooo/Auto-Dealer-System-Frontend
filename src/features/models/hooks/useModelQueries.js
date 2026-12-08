import { useQuery } from '@tanstack/react-query'
import { fetchModel, fetchModels, fetchModelTrims } from '@/features/models/modelService.js'
import {
  modelResponseSchema,
  modelsResponseSchema,
  trimsResponseSchema,
} from '@/features/models/schemas.js'
import { QK } from '@/constants/queryKeys.js'
export function useModelsCatalogQuery(
  api,
  params = {
    page: 1,
    limit: 50,
  }
) {
  return useQuery({
    queryKey: QK.models(params),
    queryFn: async () => {
      const raw = await fetchModels(api, params)
      return modelsResponseSchema.parse(raw)
    },
  })
}
export function useModelDetailQuery(api, id) {
  return useQuery({
    queryKey: QK.model(id),
    queryFn: async () => {
      const raw = await fetchModel(api, id)
      return modelResponseSchema.parse(raw)
    },
    enabled: !!id,
  })
}
export function useModelTrimsQuery(api, modelId) {
  return useQuery({
    queryKey: QK.modelTrims(modelId),
    queryFn: async () => {
      const raw = await fetchModelTrims(api, modelId)
      return trimsResponseSchema.parse(raw)
    },
    enabled: !!modelId,
  })
}
