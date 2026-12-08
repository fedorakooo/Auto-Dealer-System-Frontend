import { useQuery } from '@tanstack/react-query'
import { useAuth } from '@/features/auth/hooks/useAuth.js'
import { useCustomerRecord } from '@/features/customers/hooks/useCustomerRecord.js'
import { fetchFavorites } from '@/features/favorites/favoriteService.js'
import { favoritesResponseSchema } from '@/features/favorites/schemas.js'
import { VehicleCard } from '@/features/vehicles/components/VehicleCard.jsx'
import { QK } from '@/constants/queryKeys.js'
import { ROUTES } from '@/constants/routes.js'
import { parseApiError } from '@/services/api'
import { LinkButton } from '@/shared/ui/Button.jsx'
import { EmptyState } from '@/shared/ui/EmptyState.jsx'
import { ErrorFallback } from '@/shared/ui/ErrorFallback.jsx'
import { PageHeader } from '@/shared/ui/PageHeader.jsx'
import { Spinner } from '@/shared/ui/Spinner.jsx'
import { Stack } from '@/shared/ui/Stack.jsx'
import { t } from '@/shared/i18n/index.js'

export function FavoritesPage() {
  const { api } = useAuth()
  const { data: customer, isLoading: customerLoading } = useCustomerRecord()

  const query = useQuery({
    queryKey: QK.favorites(customer?.id),
    queryFn: async () => {
      const raw = await fetchFavorites(api, customer.id)
      return favoritesResponseSchema.parse(raw)
    },
    enabled: !!customer?.id,
  })

  if (customerLoading) return <Spinner />
  if (!customer) {
    return (
      <EmptyState
        icon="heart"
        title={t('account.favorites.noCustomerTitle')}
        description={t('account.favorites.noCustomerDescription')}
      />
    )
  }

  if (query.isLoading) return <Spinner />
  if (query.isError) {
    return (
      <ErrorFallback message={parseApiError(query.error).message} onRetry={() => query.refetch()} />
    )
  }

  return (
    <div>
      <PageHeader kicker={t('account.favorites.kicker')} title={t('account.favorites.title')} />
      {!query.data.vehicles.length ? (
        <EmptyState
          icon="heart"
          title={t('account.favorites.emptyTitle')}
          description={t('account.favorites.emptyDescription')}
          action={<LinkButton to={ROUTES.vehicles}>{t('account.common.toCatalog')}</LinkButton>}
        />
      ) : (
        <Stack variant="grid3">
          {query.data.vehicles.map((vehicle) => (
            <VehicleCard key={vehicle.id} vehicle={vehicle} />
          ))}
        </Stack>
      )}
    </div>
  )
}
