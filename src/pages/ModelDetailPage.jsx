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
import { PageHeader } from '@/shared/ui/PageHeader.jsx'
import { Panel } from '@/shared/ui/Panel.jsx'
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
  const years = model.production_year_end
    ? `${model.production_year_start} — ${model.production_year_end}`
    : model.production_year_start
      ? t('catalog.modelDetail.sinceYear', { year: model.production_year_start })
      : null

  return (
    <div>
      <Breadcrumbs
        items={[{ label: t('catalog.models.title'), to: ROUTES.models }, { label: model.name }]}
      />
      <PageHeader
        kicker={t('catalog.modelDetail.kicker')}
        title={model.name}
        subtitle={model.description || undefined}
      />

      <div className="mb-8 grid gap-6 lg:grid-cols-[1.4fr_1fr] lg:items-start">
        <Gallery photos={getModelPhotos(model)} alt={model.name} />
        <Panel title={t('catalog.modelDetail.specsTitle')}>
          <DescriptionList
            items={[
              {
                label: t('catalog.modelDetail.inStock'),
                value: model.vehicles_in_stock
                  ? t('catalog.modelDetail.inStockValue', {
                      count: model.vehicles_in_stock,
                      price: formatPrice(model.min_price),
                    })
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
                  : t('catalog.modelDetail.discontinued'),
              },
            ]}
          />
        </Panel>
      </div>

      <section aria-labelledby="model-stock" className="mb-10">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
          <div>
            <h2 id="model-stock" className="mb-1">
              {t('catalog.modelDetail.stockTitle')}
            </h2>
            <p className="mb-0 text-sm">
              {t('catalog.modelDetail.stockSubtitle', { name: model.name })}
            </p>
          </div>
          {model.vehicles_in_stock ? (
            <LinkButton to={ROUTES.vehiclesOfModel(model.id)} variant="secondary" icon="arrowRight">
              {t('catalog.modelDetail.openInSearch', { count: model.vehicles_in_stock })}
            </LinkButton>
          ) : null}
        </div>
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
