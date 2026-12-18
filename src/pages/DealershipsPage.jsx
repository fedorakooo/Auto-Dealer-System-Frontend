import { useSearchParams } from 'react-router-dom'
import { useAuth } from '@/features/auth/hooks/useAuth.js'
import { useDealershipsCatalogQuery } from '@/features/dealerships/hooks/useDealershipQueries.js'
import { DealershipCard } from '@/features/dealerships/components/DealershipCard.jsx'
import { activeDealerships } from '@/features/dealerships/dealershipUtils.js'
import { useCitiesQuery } from '@/features/cities/hooks/useCitiesQuery.js'
import { parseApiError } from '@/services/api'
import { CardGridSkeleton } from '@/shared/ui/Skeleton.jsx'
import { EmptyState } from '@/shared/ui/EmptyState.jsx'
import { ErrorFallback } from '@/shared/ui/ErrorFallback.jsx'
import { Select } from '@/shared/ui/Select.jsx'
import { compareText } from '@/lib/format.js'
import { t } from '@/shared/i18n/index.js'

export function DealershipsPage() {
  const { api } = useAuth()
  const [params, setParams] = useSearchParams()
  const cityFilter = Number(params.get('city')) || null
  const dealershipsQuery = useDealershipsCatalogQuery(api, { page: 1, limit: 100 })
  const citiesQuery = useCitiesQuery(api)

  const cities = citiesQuery.data?.cities ?? []
  const cityName = (cityId) => cities.find((city) => city.id === cityId)?.name

  const active = activeDealerships(dealershipsQuery.data?.dealerships)
  const cityOptions = cities
    .filter((city) => active.some((d) => d.city_id === city.id))
    .sort((a, b) => compareText(a.name, b.name))
  const dealerships = cityFilter ? active.filter((d) => d.city_id === cityFilter) : active

  return (
    <div className="relative isolate min-w-0 pb-12 before:pointer-events-none before:absolute before:inset-y-[-2rem] before:left-1/2 before:-z-10 before:w-screen before:-translate-x-1/2 before:bg-[var(--color-surface)]">
      <header className="pt-1 pb-12 sm:pt-8 sm:pb-16">
        <h1 className="m-0 text-4xl font-normal tracking-tight wrap-anywhere sm:text-5xl">
          {t('dealerships.list.title')}
        </h1>
      </header>
      <div className="mb-8 bg-[var(--color-surface-subtle)] p-4 sm:p-5">
        <div className="max-w-xs">
          <Select
            id="dealerships-city"
            label={t('dealerships.list.city')}
            value={cityFilter ?? ''}
            onChange={(event) => {
              const next = new URLSearchParams(params)
              if (event.target.value) next.set('city', event.target.value)
              else next.delete('city')
              setParams(next, { replace: true })
            }}
          >
            <option value="">{t('dealerships.list.allCities')}</option>
            {cityOptions.map((city) => (
              <option key={city.id} value={city.id}>
                {city.name}
              </option>
            ))}
          </Select>
        </div>
      </div>
      {dealershipsQuery.isLoading ? <CardGridSkeleton count={4} /> : null}
      {dealershipsQuery.isError ? (
        <ErrorFallback
          message={parseApiError(dealershipsQuery.error).message}
          onRetry={() => dealershipsQuery.refetch()}
        />
      ) : null}
      {dealershipsQuery.isSuccess && !dealerships.length ? (
        <EmptyState icon="building" title={t('dealerships.list.empty')} />
      ) : null}
      {dealerships.length ? (
        <div className="grid grid-cols-2 gap-x-2 gap-y-10 sm:gap-y-12 lg:grid-cols-4">
          {dealerships.map((dealership) => (
            <DealershipCard
              key={dealership.id}
              dealership={dealership}
              cityName={cityName(dealership.city_id)}
            />
          ))}
        </div>
      ) : null}
    </div>
  )
}
