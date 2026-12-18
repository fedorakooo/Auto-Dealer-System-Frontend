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
import { VEHICLE_IN_STOCK } from '@/constants/enums.js'
import { ErrorFallback } from '@/shared/ui/ErrorFallback.jsx'
import { t } from '@/shared/i18n/index.js'

const STOCK_COUNT_PARAMS = { status: VEHICLE_IN_STOCK, page: 1, limit: 1 }

export function CompanyPage() {
  const { api } = useAuth()
  const dealershipsQuery = useDealershipsCatalogQuery(api, { page: 1, limit: 100 })
  const citiesQuery = useCitiesQuery(api)
  const stockQuery = useVehicleSearchQuery(api, STOCK_COUNT_PARAMS)

  const dealerships = activeDealerships(dealershipsQuery.data?.dealerships)
  const groups = groupDealershipsByCountry(dealerships, citiesQuery.data?.cities ?? [])
  const loading = dealershipsQuery.isLoading || citiesQuery.isLoading

  return (
    <div className="relative isolate min-w-0 pb-12 before:pointer-events-none before:absolute before:inset-y-[-2rem] before:left-1/2 before:-z-10 before:w-screen before:-translate-x-1/2 before:bg-[var(--color-surface)]">
      <header className="pt-1 pb-12 sm:pt-8 sm:pb-16">
        <h1 className="m-0 text-4xl font-normal tracking-tight wrap-anywhere sm:text-5xl">
          {t('company.title')}
        </h1>
      </header>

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
        inStock={stockQuery.data?.total}
        rating={networkRating(dealerships)}
      />

      <div className="grid gap-16 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] lg:items-start lg:gap-16">
        <DealershipGeography groups={groups} loading={loading} />
        <ContactBlock />
      </div>
    </div>
  )
}
