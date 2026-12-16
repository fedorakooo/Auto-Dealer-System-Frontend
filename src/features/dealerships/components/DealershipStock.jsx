import { useState } from 'react'
import { useAuth } from '@/features/auth/hooks/useAuth.js'
import { useVehicleSearchQuery } from '@/features/vehicles/hooks/useVehicleQueries.js'
import { VehicleCard } from '@/features/vehicles/components/VehicleCard.jsx'
import { parseApiError } from '@/services/api'
import { VEHICLE_IN_STOCK } from '@/constants/enums.js'
import { EmptyState } from '@/shared/ui/EmptyState.jsx'
import { ErrorFallback } from '@/shared/ui/ErrorFallback.jsx'
import { Pagination } from '@/shared/ui/Pagination.jsx'
import { CardGridSkeleton } from '@/shared/ui/Skeleton.jsx'
import { Stack } from '@/shared/ui/Stack.jsx'
import { t } from '@/shared/i18n/index.js'

const PAGE_SIZE = 6

/** Paginated in-stock vehicles of one dealership, cheapest first. */
export function DealershipStock({ dealershipId }) {
  const { api } = useAuth()
  const [page, setPage] = useState(1)
  const params = {
    dealership_id: dealershipId,
    status: VEHICLE_IN_STOCK,
    sort_by: 'price',
    page,
    limit: PAGE_SIZE,
  }
  const query = useVehicleSearchQuery(api, params, { enabled: Number.isFinite(dealershipId) })
  const stock = query.data?.vehicles ?? []
  const total = query.data?.total ?? 0

  return (
    <section aria-labelledby="dealership-stock" className="mb-8">
      <h2 id="dealership-stock" className="mb-4 text-xl font-medium tracking-tight wrap-anywhere">
        {total
          ? t('dealerships.detail.stockWithCount', { count: total })
          : t('dealerships.detail.stock')}
      </h2>
      {query.isLoading ? <CardGridSkeleton count={3} /> : null}
      {query.isError ? (
        <ErrorFallback
          message={parseApiError(query.error).message}
          onRetry={() => query.refetch()}
        />
      ) : null}
      {query.isSuccess && !stock.length ? (
        <EmptyState
          icon="car"
          title={t('dealerships.detail.noStockTitle')}
          description={t('dealerships.detail.noStockDescription')}
        />
      ) : null}
      {stock.length ? (
        <Stack variant="grid3">
          {stock.map((vehicle) => (
            <VehicleCard key={vehicle.id} vehicle={vehicle} />
          ))}
        </Stack>
      ) : null}
      <Pagination page={page} totalPages={Math.ceil(total / PAGE_SIZE)} onPageChange={setPage} />
    </section>
  )
}
