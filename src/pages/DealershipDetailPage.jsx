import { useParams } from 'react-router-dom'
import { useAuth } from '@/features/auth/hooks/useAuth.js'
import {
  useDealershipDetailQuery,
  useManagedDealershipsQuery,
} from '@/features/dealerships/hooks/useDealershipQueries.js'
import { DealershipContacts } from '@/features/dealerships/components/DealershipContacts.jsx'
import { DealershipReviews } from '@/features/dealerships/components/DealershipReviews.jsx'
import { DealershipStock } from '@/features/dealerships/components/DealershipStock.jsx'
import { useCitiesQuery } from '@/features/cities/hooks/useCitiesQuery.js'
import { mediaFileUrl, onlyImages } from '@/features/media/mediaService.js'
import { useMediaQuery } from '@/features/media/hooks/useMediaQueries.js'
import { parseApiError } from '@/services/api'
import { ROUTES } from '@/constants/routes.js'
import { resolveMediaUrl } from '@/lib/mediaUrl.js'
import { Breadcrumbs } from '@/shared/ui/Breadcrumbs.jsx'
import { LinkButton } from '@/shared/ui/Button.jsx'
import { ErrorFallback } from '@/shared/ui/ErrorFallback.jsx'
import { Gallery } from '@/shared/ui/Gallery.jsx'
import { PageHeader } from '@/shared/ui/PageHeader.jsx'
import { Panel } from '@/shared/ui/Panel.jsx'
import { Spinner } from '@/shared/ui/Spinner.jsx'
import { useFeature } from '@/features/brand/brandContext.js'
import { t } from '@/shared/i18n/index.js'

export function DealershipDetailPage() {
  const { id } = useParams()
  const dealershipId = Number(id)
  const { api, user } = useAuth()
  const reviewsEnabled = useFeature('reviews')

  const query = useDealershipDetailQuery(api, id)
  const citiesQuery = useCitiesQuery(api)
  const managedQuery = useManagedDealershipsQuery(api, user)
  const mediaQuery = useMediaQuery(
    api,
    'dealership',
    { id: dealershipId },
    { enabled: Number.isFinite(dealershipId) }
  )

  if (query.isLoading) return <Spinner />
  if (query.isError || !query.data) {
    return (
      <ErrorFallback message={parseApiError(query.error).message} onRetry={() => query.refetch()} />
    )
  }

  const dealership = query.data
  const city = citiesQuery.data?.cities.find((item) => item.id === dealership.city_id)
  const canManage = (managedQuery.data ?? []).some((item) => item.id === dealership.id)
  const photos = onlyImages(mediaQuery.data).map((item) =>
    resolveMediaUrl(mediaFileUrl('dealership', { id: dealership.id }, item.id))
  )

  return (
    <div>
      <Breadcrumbs
        items={[
          { label: t('dealerships.detail.breadcrumb'), to: ROUTES.dealerships },
          { label: dealership.name },
        ]}
      />
      <PageHeader
        kicker={
          city
            ? t('dealerships.detail.kickerWithCity', { city: city.name })
            : t('dealerships.detail.kicker')
        }
        title={dealership.name}
        subtitle={dealership.address}
        actions={
          canManage ? (
            <LinkButton to={ROUTES.staffDealership(dealership.id)} variant="secondary">
              {t('dealerships.detail.manage')}
            </LinkButton>
          ) : undefined
        }
      />

      <div className="mb-8 grid gap-6 lg:grid-cols-[1.4fr_1fr] lg:items-start">
        <Gallery photos={photos} alt={dealership.name} />
        <DealershipContacts dealership={dealership} cityName={city?.name} />
      </div>

      {dealership.description ? (
        <Panel title={t('dealerships.detail.about')} className="mb-8">
          <p className="mb-0 max-w-3xl whitespace-pre-line">{dealership.description}</p>
        </Panel>
      ) : null}

      <DealershipStock dealershipId={dealershipId} />

      {reviewsEnabled ? (
        <Panel title={t('dealerships.detail.reviews')}>
          <DealershipReviews dealership={dealership} canManage={canManage} />
        </Panel>
      ) : null}
    </div>
  )
}
