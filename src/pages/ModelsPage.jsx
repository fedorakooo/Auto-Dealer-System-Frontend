import { Link } from 'react-router-dom'
import { useAuth } from '@/features/auth/hooks/useAuth.js'
import { useModelsCatalogQuery } from '@/features/models/hooks/useModelQueries.js'
import { parseApiError } from '@/services/api'
import { ROUTES } from '@/constants/routes.js'
import { formatPrice } from '@/lib/format.js'
import { getModelPhotos } from '@/lib/photos.js'
import { Badge } from '@/shared/ui/Badge.jsx'
import { Card, CardBody, CardMedia } from '@/shared/ui/Card.jsx'
import { CardGridSkeleton } from '@/shared/ui/Skeleton.jsx'
import { EmptyState } from '@/shared/ui/EmptyState.jsx'
import { ErrorFallback } from '@/shared/ui/ErrorFallback.jsx'
import { Icon } from '@/shared/ui/Icon.jsx'
import { PageHeader } from '@/shared/ui/PageHeader.jsx'
import { Stack } from '@/shared/ui/Stack.jsx'
import { t } from '@/shared/i18n/index.js'

export function ModelsPage() {
  const { api } = useAuth()
  const query = useModelsCatalogQuery(api, { page: 1, limit: 50 })

  return (
    <div>
      <PageHeader title={t('catalog.models.title')} subtitle={t('catalog.models.subtitle')} />
      {query.isLoading ? <CardGridSkeleton count={6} /> : null}
      {query.isError ? (
        <ErrorFallback
          message={parseApiError(query.error).message}
          onRetry={() => query.refetch()}
        />
      ) : null}
      {query.isSuccess && !query.data.models.length ? (
        <EmptyState icon="car" title={t('catalog.models.empty')} />
      ) : null}
      {query.isSuccess && query.data.models.length ? (
        <Stack variant="grid3">
          {query.data.models.map((model) => {
            const [cover] = getModelPhotos(model)
            return (
              <Card key={model.id} interactive className="group flex h-full flex-col">
                <CardMedia className="relative aspect-[16/10] overflow-hidden">
                  {cover ? (
                    <img
                      src={cover}
                      alt=""
                      className="h-full! w-full object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.04]"
                      loading="lazy"
                    />
                  ) : (
                    <div
                      className="grid h-full w-full place-items-center text-[var(--color-text-muted)]"
                      aria-hidden="true"
                    >
                      <Icon name="car" className="h-14 w-14" />
                    </div>
                  )}
                  {model.is_in_production ? (
                    <Badge tone="success" className="absolute top-3 left-3">
                      {t('catalog.models.inProduction')}
                    </Badge>
                  ) : null}
                </CardMedia>
                <CardBody className="flex flex-1 flex-col gap-3">
                  <div>
                    <h2 className="mb-1 text-lg font-semibold wrap-anywhere">
                      <Link
                        to={ROUTES.modelDetail(model.id)}
                        className="text-[var(--color-text)] after:absolute after:inset-0 after:content-[''] hover:text-[var(--color-text)] focus-visible:underline!"
                      >
                        {model.name}
                      </Link>
                    </h2>
                    <p className="mb-0 text-sm wrap-anywhere text-[var(--color-text-muted)] [font-variant-numeric:tabular-nums]">
                      {model.vehicles_in_stock
                        ? t('catalog.stockFrom', {
                            count: model.vehicles_in_stock,
                            price: formatPrice(model.min_price),
                          })
                        : t('catalog.outOfStock')}
                    </p>
                  </div>
                  <span
                    className="mt-auto inline-flex items-center gap-1 border-t border-[var(--color-border)] pt-3 text-sm font-medium wrap-anywhere text-[var(--color-accent-strong)]"
                    aria-hidden="true"
                  >
                    {model.vehicles_in_stock
                      ? t('catalog.viewVehicles')
                      : t('catalog.models.about')}
                    <Icon
                      name="arrowRight"
                      className="size-4 shrink-0 motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5"
                    />
                  </span>
                </CardBody>
              </Card>
            )
          })}
        </Stack>
      ) : null}
    </div>
  )
}
