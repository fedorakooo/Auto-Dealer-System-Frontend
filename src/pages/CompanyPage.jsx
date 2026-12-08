import { useAuth } from '@/features/auth/hooks/useAuth.js'
import { CompanyStats } from '@/features/company/components/CompanyStats.jsx'
import { ContactBlock } from '@/features/company/components/ContactBlock.jsx'
import { DealershipGeography } from '@/features/company/components/DealershipGeography.jsx'
import { useDealershipsCatalogQuery } from '@/features/dealerships/hooks/useDealershipQueries.js'
import {
  activeDealerships,
  groupDealershipsByCountry,
  networkRating,
} from '@/features/dealerships/dealershipUtils.js'
import { useCitiesQuery } from '@/features/cities/hooks/useCitiesQuery.js'
import { useVehicleSearchQuery } from '@/features/vehicles/hooks/useVehicleQueries.js'
import { parseApiError } from '@/services/api'
import { ROUTES } from '@/constants/routes.js'
import { VEHICLE_IN_STOCK } from '@/constants/enums.js'
import { ErrorFallback } from '@/shared/ui/ErrorFallback.jsx'
import { LinkButton } from '@/shared/ui/Button.jsx'
import { PageHeader } from '@/shared/ui/PageHeader.jsx'
import { useFeature } from '@/features/brand/brandContext.js'
import { t } from '@/shared/i18n/index.js'

const STOCK_COUNT_PARAMS = { status: VEHICLE_IN_STOCK, page: 1, limit: 1 }

export function CompanyPage() {
  const { api } = useAuth()
  const dealershipsQuery = useDealershipsCatalogQuery(api, { page: 1, limit: 100 })
  const citiesQuery = useCitiesQuery(api)
  const stockQuery = useVehicleSearchQuery(api, STOCK_COUNT_PARAMS)
  const customOrders = useFeature('custom_orders')
  const testDrives = useFeature('test_drives')
  const service = useFeature('service_appointments')

  const dealerships = activeDealerships(dealershipsQuery.data?.dealerships)
  const groups = groupDealershipsByCountry(dealerships, citiesQuery.data?.cities ?? [])
  const loading = dealershipsQuery.isLoading || citiesQuery.isLoading
  const services = [
    t('company.services.sales'),
    customOrders && t('company.services.customOrders'),
    testDrives && t('company.services.testDrives'),
    service && t('company.services.service'),
  ]
    .filter(Boolean)
    .join(', ')

  return (
    <div>
      <PageHeader
        kicker={t('company.kicker')}
        title={t('company.title')}
        subtitle={t('company.subtitle', { services })}
        actions={<LinkButton to={ROUTES.dealerships}>{t('company.allDealerships')}</LinkButton>}
      />

      {dealershipsQuery.isError ? (
        <ErrorFallback
          message={parseApiError(dealershipsQuery.error).message}
          onRetry={() => dealershipsQuery.refetch()}
        />
      ) : null}

      <CompanyStats
        loading={loading}
        dealershipCount={dealerships.length}
        cityCount={groups.reduce((sum, group) => sum + group.cities.length, 0)}
        countryCount={groups.length}
        inStock={stockQuery.data?.total}
        rating={networkRating(dealerships)}
      />

      <div className="grid gap-10 lg:grid-cols-[1fr_20rem] lg:items-start">
        <DealershipGeography groups={groups} loading={loading} />
        <aside aria-label={t('company.headOffice')} className="space-y-4">
          <h2 className="mb-0 text-lg">{t('company.headOffice')}</h2>
          <ContactBlock />
        </aside>
      </div>
    </div>
  )
}
