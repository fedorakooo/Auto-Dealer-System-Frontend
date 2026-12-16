import { useQuery } from '@tanstack/react-query'
import { Link } from 'react-router-dom'
import { useAuth } from '@/features/auth/hooks/useAuth.js'
import { fetchOrders } from '@/features/orders/orderService.js'
import { ordersResponseSchema } from '@/features/orders/schemas.js'
import { QK } from '@/constants/queryKeys.js'
import { ROUTES } from '@/constants/routes.js'
import { parseApiError } from '@/services/api'
import { formatPrice } from '@/lib/format.js'
import { LinkButton } from '@/shared/ui/Button.jsx'
import { EmptyState } from '@/shared/ui/EmptyState.jsx'
import { ErrorFallback } from '@/shared/ui/ErrorFallback.jsx'
import { PageHeader } from '@/shared/ui/PageHeader.jsx'
import { Panel } from '@/shared/ui/Panel.jsx'
import { Spinner } from '@/shared/ui/Spinner.jsx'
import { StatusBadge } from '@/shared/ui/StatusBadge.jsx'
import { t } from '@/shared/i18n/index.js'

export function OrdersPage() {
  const { api } = useAuth()

  const query = useQuery({
    queryKey: QK.orders({ page: 1 }),
    queryFn: async () => {
      const raw = await fetchOrders(api, { page: 1, limit: 50 })
      return ordersResponseSchema.parse(raw)
    },
  })

  const orders = query.data?.orders ?? []

  return (
    <div>
      <PageHeader title={t('account.orders.title')} />
      {query.isLoading ? (
        <Spinner />
      ) : query.isError ? (
        <ErrorFallback
          message={parseApiError(query.error).message}
          onRetry={() => query.refetch()}
        />
      ) : !orders.length ? (
        <EmptyState
          icon="receipt"
          title={t('account.orders.emptyTitle')}
          description={t('account.orders.emptyDescription')}
          action={<LinkButton to={ROUTES.vehicles}>{t('account.common.toCatalog')}</LinkButton>}
        />
      ) : (
        <Panel padded={false}>
          <ul className="m-0 list-none divide-y divide-[var(--color-border)] p-0">
            {orders.map((order) => (
              <li
                key={order.id}
                className="flex min-w-0 flex-wrap items-baseline justify-between gap-x-6 gap-y-3 px-4 py-4 sm:px-6"
              >
                <div className="min-w-0">
                  <p className="mb-1 text-lg font-medium wrap-anywhere text-[var(--color-text)] [font-variant-numeric:tabular-nums]">
                    {formatPrice(order.final_price)}
                  </p>
                  <p className="mb-0 text-sm wrap-anywhere text-[var(--color-text-muted)]">
                    {order.model_id ? (
                      <Link
                        to={ROUTES.vehicleDetail(order.model_id, order.vehicle_id)}
                        className="link"
                      >
                        {t('account.common.vehicle')}
                      </Link>
                    ) : (
                      t('account.common.vehicle')
                    )}{' '}
                    · {t('account.orders.dealership', { id: order.dealership_id })}
                  </p>
                </div>
                <StatusBadge status={order.status} />
              </li>
            ))}
          </ul>
        </Panel>
      )}
    </div>
  )
}
