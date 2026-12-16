import { keepPreviousData, useQuery } from '@tanstack/react-query'
import {
  fetchActiveDealerships,
  fetchDealership,
  fetchDealershipReviews,
  fetchDealerships,
  fetchManagedDealerships,
} from '@/features/dealerships/dealershipService.js'
import {
  dealershipResponseSchema,
  dealershipReviewsResponseSchema,
  dealershipsResponseSchema,
  managedDealershipsResponseSchema,
} from '@/features/dealerships/schemas.js'
import { QK } from '@/constants/queryKeys.js'
import { canAccessStaff } from '@/constants/roles.js'

export function useDealershipsCatalogQuery(
  api,
  params = {
    page: 1,
    limit: 100,
  }
) {
  return useQuery({
    queryKey: QK.dealerships(params),
    queryFn: async () => {
      const raw = await fetchDealerships(api, params)
      return dealershipsResponseSchema.parse(raw)
    },
  })
}

export function useActiveDealershipsQuery(api) {
  return useQuery({
    queryKey: ['dealerships', 'active'],
    queryFn: async () => managedDealershipsResponseSchema.parse(await fetchActiveDealerships(api)),
  })
}

export function useDealershipDetailQuery(api, id) {
  const numId = Number(id)
  return useQuery({
    queryKey: QK.dealership(numId),
    queryFn: async () => {
      const raw = await fetchDealership(api, numId)
      return dealershipResponseSchema.parse(raw)
    },
    enabled: !!id && Number.isFinite(numId),
  })
}

/** Dealerships the signed-in staff member may manage: all for an admin, the own one for an employee. */
export function useManagedDealershipsQuery(api, user) {
  return useQuery({
    queryKey: QK.dealershipsManaged(user?.id),
    queryFn: async () => managedDealershipsResponseSchema.parse(await fetchManagedDealerships(api)),
    enabled: canAccessStaff(user?.role),
  })
}

export function useDealershipReviewsQuery(api, id, params) {
  const numId = Number(id)
  return useQuery({
    queryKey: QK.dealershipReviews(numId, params),
    queryFn: async () =>
      dealershipReviewsResponseSchema.parse(await fetchDealershipReviews(api, numId, params)),
    enabled: Number.isFinite(numId),
    placeholderData: keepPreviousData,
  })
}
