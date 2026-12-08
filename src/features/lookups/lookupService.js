import { endpoints } from '@/services/api/endpoints.js'

export async function fetchLookups(api) {
  const { data } = await api.get(endpoints.lookups)
  return data
}
