import { useQuery } from '@tanstack/react-query'
import { fetchLookups } from '@/features/lookups/lookupService.js'
import { lookupsSchema } from '@/features/lookups/schemas.js'
import { QK } from '@/constants/queryKeys.js'

/** Catalog reference data of this deployment (body types, engines, enum codes). */
export function useLookupsQuery(api) {
  return useQuery({
    queryKey: QK.lookups,
    queryFn: async () => lookupsSchema.parse(await fetchLookups(api)),
    staleTime: 5 * 60_000,
  })
}
