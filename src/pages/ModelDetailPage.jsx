import { useParams } from 'react-router-dom'
import { useAuth } from '@/features/auth/hooks/useAuth.js'
import { useModelDetailQuery, useModelTrimsQuery } from '@/features/models/hooks/useModelQueries.js'
import { ModelStockByTrim } from '@/features/models/components/ModelStockByTrim.jsx'
import { ModelReviewsPanel } from '@/features/reviews/components/ModelReviewsPanel.jsx'
import { useModelVehiclesQuery } from '@/features/vehicles/hooks/useVehicleQueries.js'
import { parseApiError } from '@/services/api'
import { ROUTES } from '@/constants/routes.js'
import { VEHICLE_IN_STOCK } from '@/constants/enums.js'
import { formatPrice } from '@/lib/format.js'
import { getModelPhotos } from '@/lib/photos.js'
import { Alert } from '@/shared/ui/Alert.jsx'
import { Breadcrumbs } from '@/shared/ui/Breadcrumbs.jsx'
import { LinkButton } from '@/shared/ui/Button.jsx'
import { DescriptionList } from '@/shared/ui/DescriptionList.jsx'
import { Gallery } from '@/shared/ui/Gallery.jsx'
import { ErrorFallback } from '@/shared/ui/ErrorFallback.jsx'
import { Spinner } from '@/shared/ui/Spinner.jsx'
import { useFeature } from '@/features/brand/brandContext.js'
import { t } from '@/shared/i18n/index.js'

export function ModelDetailPage() {
  const { id } = useParams()
  const { api } = useAuth()

  const modelQuery = useModelDetailQuery(api, id)
  const trimsQuery = useModelTrimsQuery(api, id)
  const reviewsEnabled = useFeature('reviews')
  const stockQuery = useModelVehiclesQuery(api, id, { status: VEHICLE_IN_STOCK, sort_by: 'price' })

  if (modelQuery.isLoading) return <Spinner />
  if (modelQuery.isError || !modelQuery.data) {
    return (
      <ErrorFallback
        message={parseApiError(modelQuery.error).message}
        onRetry={() => modelQuery.refetch()}
      />
    )
  }

  const model = modelQuery.data
  const trims = trimsQuery.data?.trims ?? []
  const years =
    model.production_year_start && model.production_year_end
      ? `${model.production_year_start} — ${model.production_year_end}`
      : model.production_year_start
        ? t('catalog.modelDetail.sinceYear', { year: model.production_year_start })
        : null

  return (
    <div className="min-w-0 py-8 sm:py-12">
      <Breadcrumbs
        items={[{ label: t('catalog.models.title'), to: ROUTES.models }, { label: model.name }]}
      />
      <header className="mt-8 mb-10 max-w-3xl sm:mt-12 sm:mb-14">
        <h1 className="m-0 font-serif text-4xl font-normal tracking-tight wrap-anywhere sm:text-5xl">
          {model.name}
        </h1>
        {model.description ? (
          <p className="mt-5 mb-0 leading-relaxed wrap-anywhere text-[var(--color-text-muted)]">
            {model.description}
          </p>
        ) : null}
      </header>

      <div className="mb-16 grid gap-10 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:items-start lg:gap-12">
        <Gallery photos={getModelPhotos(model)} alt={model.name} />
        <section aria-labelledby="model-specs" className="min-w-0">
          <h2 id="model-specs" className="mb-6 font-serif text-3xl font-normal">
            {t('catalog.modelDetail.specsTitle')}
          </h2>
          <DescriptionList
            items={[
              {
                label: t('catalog.modelDetail.inStock'),
                value: model.vehicles_in_stock
                  ? model.min_price != null
                    ? t('catalog.modelDetail.inStockValue', {
                        count: model.vehicles_in_stock,
                        price: formatPrice(model.min_price),
                      })
                    : t('catalog.stockCount', { count: model.vehicles_in_stock })
                  : t('catalog.modelDetail.none'),
              },
              {
                label: t('catalog.modelDetail.trimsCount'),
                value: trimsQuery.isSuccess ? trims.length : null,
              },
              { label: t('catalog.modelDetail.modelCode'), value: model.model_code },
              { label: t('catalog.modelDetail.productionYears'), value: years },
              {
                label: t('catalog.modelDetail.status'),
                value: model.is_in_production
                  ? t('catalog.models.inProduction')
                  : model.is_in_production === false
                    ? t('catalog.modelDetail.discontinued')
                    : null,
              },
            ]}
          />
          {model.vehicles_in_stock ? (
            <LinkButton
              to={ROUTES.vehiclesOfModel(model.id)}
              variant="secondary"
              icon="arrowRight"
              className="mt-4"
            >
              {t('catalog.modelDetail.openInSearch', { count: model.vehicles_in_stock })}
            </LinkButton>
          ) : null}
        </section>
      </div>

      <section aria-labelledby="model-stock" className="mb-10">
        <h2 id="model-stock" className="mb-6 font-serif text-3xl font-normal tracking-tight">
          {t('catalog.modelDetail.stockTitle')}
        </h2>
        {stockQuery.isError || trimsQuery.isError ? (
          <Alert variant="danger">
            {parseApiError(stockQuery.error || trimsQuery.error).message}
          </Alert>
        ) : (
          <ModelStockByTrim
            trims={trims}
            vehicles={stockQuery.data?.vehicles ?? []}
            loading={stockQuery.isLoading || trimsQuery.isLoading}
          />
        )}
      </section>

      {reviewsEnabled ? <ModelReviewsPanel modelId={id} /> : null}
    </div>
  )
}
