import { useId, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import clsx from 'clsx'
import { useAuth } from '@/features/auth/hooks/useAuth.js'
import { useModelsCatalogQuery } from '@/features/models/hooks/useModelQueries.js'
import { StockModelGrid } from '@/features/models/components/StockModelGrid.jsx'
import {
  VEHICLES_PAGE_SIZE,
  useVehiclesCatalogQuery,
} from '@/features/vehicles/hooks/useVehicleQueries.js'
import { VehicleCard } from '@/features/vehicles/components/VehicleCard.jsx'
import { SORT_OPTIONS, describeFilter } from '@/constants/catalog.js'
import { lookupFilterOptions } from '@/features/lookups/lookups.js'
import { useLookupsQuery } from '@/features/lookups/hooks/useLookupsQuery.js'
import { ROUTES } from '@/constants/routes.js'
import { parseApiError } from '@/services/api'
import { Button } from '@/shared/ui/Button.jsx'
import { CardGridSkeleton } from '@/shared/ui/Skeleton.jsx'
import { EmptyState } from '@/shared/ui/EmptyState.jsx'
import { ErrorFallback } from '@/shared/ui/ErrorFallback.jsx'
import { Icon } from '@/shared/ui/Icon.jsx'
import { Pagination } from '@/shared/ui/Pagination.jsx'
import { Select } from '@/shared/ui/Select.jsx'
import { t } from '@/shared/i18n/index.js'

const FILTER_SELECTS = [
  { name: 'body_type', id: 'catalog-body', labelKey: 'body', emptyKey: 'all' },
  { name: 'fuel_type', id: 'catalog-fuel', labelKey: 'fuel', emptyKey: 'all' },
  {
    name: 'transmission_type',
    id: 'catalog-transmission',
    labelKey: 'transmission',
    emptyKey: 'all',
  },
  {
    name: 'sort_by',
    id: 'catalog-sort',
    labelKey: 'sort',
    options: SORT_OPTIONS,
    emptyKey: 'defaultSort',
  },
]

export function VehiclesPage() {
  const { api } = useAuth()
  const [params, setParams] = useSearchParams()
  const [filtersOpen, setFiltersOpen] = useState(false)
  const filtersId = useId()
  const page = Number(params.get('page') || '1') || 1
  const modelId = params.get('model_id') || ''

  const modelsQuery = useModelsCatalogQuery(api, { page: 1, limit: 100, sort_by: 'name' })
  const lookupOptions = lookupFilterOptions(useLookupsQuery(api).data)
  const query = useVehiclesCatalogQuery(api, {
    page,
    model_id: modelId || undefined,
    model_name: params.get('model_name') || undefined,
    body_type: params.get('body_type') || undefined,
    fuel_type: params.get('fuel_type') || undefined,
    transmission_type: params.get('transmission_type') || undefined,
    sort_by: params.get('sort_by') || undefined,
  })

  const models = modelsQuery.data?.models ?? []
  const stockedModels = models.filter((model) => model.vehicles_in_stock > 0)
  const modelName = (id) => models.find((model) => model.id === id)?.name ?? '…'
  const filterLabel = (key, value) =>
    key === 'model_id'
      ? t('catalog.filters.modelChip', { name: modelName(value) })
      : describeFilter(key, value, lookupOptions)

  const activeFilters = [...params.entries()].filter(([key]) => key !== 'page' && key !== 'view')
  // Like brand stock locators, an unfiltered visit starts by picking a model.
  const pickModelFirst = !activeFilters.length && params.get('view') !== 'all'

  const setFilter = (name, value) => {
    const next = new URLSearchParams(params)
    if (value) next.set(name, value)
    else next.delete(name)
    if (name !== 'page') next.set('page', '1')
    setParams(next)
  }

  const resetFilters = () => setParams({ view: 'all' })

  const vehicles = query.data?.vehicles ?? []
  const total = query.data?.total ?? 0
  const totalPages = Math.max(1, Math.ceil(total / VEHICLES_PAGE_SIZE))

  return (
    <div className="relative isolate min-w-0 pb-12 before:pointer-events-none before:absolute before:inset-y-[-2rem] before:left-1/2 before:-z-10 before:w-screen before:-translate-x-1/2 before:bg-[var(--color-surface)]">
      <header className="pt-1 pb-12 sm:pt-8 sm:pb-16">
        <h1 className="m-0 text-4xl font-normal tracking-tight wrap-anywhere sm:text-5xl">
          {t('catalog.vehicles.title')}
        </h1>
        {query.isSuccess && !pickModelFirst ? (
          <p className="mt-3 mb-0 text-sm text-[var(--color-text-muted)]" aria-live="polite">
            {t('catalog.vehicles.found')}{' '}
            <strong className="text-[var(--color-text)]">{total}</strong>
          </p>
        ) : null}
      </header>

      <section
        className="mb-8 bg-[var(--color-surface-subtle)] p-4 sm:p-5"
        aria-label={t('catalog.filters.aria')}
      >
        <Button
          variant="secondary"
          className="w-full md:hidden"
          aria-expanded={filtersOpen}
          aria-controls={filtersId}
          onClick={() => setFiltersOpen((open) => !open)}
        >
          <span>
            {t('catalog.filters.controls')}
            {activeFilters.length > 0 ? ` (${activeFilters.length})` : ''}
          </span>
          <Icon
            name="chevronRight"
            className={clsx('size-4 shrink-0', filtersOpen ? '-rotate-90' : 'rotate-90')}
          />
        </Button>
        <div
          id={filtersId}
          className={clsx(
            'gap-4 md:grid md:grid-cols-2 xl:grid-cols-5',
            filtersOpen ? 'mt-4 grid sm:grid-cols-2 md:mt-0' : 'hidden'
          )}
        >
          <Select
            id="catalog-model"
            label={t('catalog.filters.model')}
            value={modelId}
            className="min-w-0"
            onChange={(event) => setFilter('model_id', event.target.value)}
          >
            <option value="">{t('catalog.filters.allModels')}</option>
            {stockedModels.map((model) => (
              <option key={model.id} value={model.id}>
                {model.name} ({model.vehicles_in_stock})
              </option>
            ))}
          </Select>
          {FILTER_SELECTS.map((filter) => (
            <Select
              key={filter.name}
              id={filter.id}
              label={t(`catalog.filters.${filter.labelKey}`)}
              value={params.get(filter.name) || ''}
              className="min-w-0"
              onChange={(event) => setFilter(filter.name, event.target.value)}
            >
              <option value="">{t(`catalog.filters.${filter.emptyKey}`)}</option>
              {(filter.options ?? lookupOptions[filter.name]).map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </Select>
          ))}
        </div>
      </section>

      {activeFilters.length ? (
        <div
          className="mb-6 flex flex-wrap items-center gap-2"
          role="group"
          aria-label={t('catalog.filters.activeAria')}
        >
          {activeFilters.map(([key, value]) => (
            <button
              key={key}
              type="button"
              className="inline-flex min-h-11 max-w-full cursor-pointer items-center gap-2 border border-[var(--color-border-strong)] bg-[var(--color-surface)] px-3 py-1.5 text-left text-sm font-medium text-[var(--color-text)] transition-colors hover:bg-[var(--color-surface-subtle)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus)]"
              onClick={() => setFilter(key, '')}
              aria-label={t('catalog.filters.resetOne', { label: filterLabel(key, value) })}
            >
              <span className="min-w-0 wrap-anywhere">{filterLabel(key, value)}</span>
              <Icon name="close" className="size-3 shrink-0" />
            </button>
          ))}
          <Button variant="ghost" onClick={resetFilters}>
            {t('catalog.filters.resetAll')}
          </Button>
          {modelId ? (
            <Link to={ROUTES.modelDetail(modelId)} className="link ml-auto text-sm">
              {t('catalog.vehicles.aboutModel', { name: modelName(modelId) })}
            </Link>
          ) : null}
        </div>
      ) : null}

      {pickModelFirst ? (
        <section aria-labelledby="stock-models">
          <div className="mb-4 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
            <h2 id="stock-models" className="mb-0 text-xl">
              {t('catalog.vehicles.pickModel')}
            </h2>
            <Button variant="secondary" size="sm" onClick={() => setFilter('view', 'all')}>
              {t('catalog.vehicles.allVehicles')}
              {query.isSuccess ? ` (${total})` : ''}
            </Button>
          </div>
          {modelsQuery.isLoading ? <CardGridSkeleton /> : null}
          {modelsQuery.isError ? (
            <ErrorFallback
              message={parseApiError(modelsQuery.error).message}
              onRetry={() => modelsQuery.refetch()}
            />
          ) : null}
          {modelsQuery.isSuccess && !stockedModels.length ? (
            <EmptyState
              icon="car"
              title={t('catalog.vehicles.noStockTitle')}
              description={t('catalog.vehicles.noStockDescription')}
            />
          ) : null}
          <StockModelGrid models={stockedModels} />
        </section>
      ) : null}

      {!pickModelFirst && query.isLoading ? <CardGridSkeleton /> : null}
      {!pickModelFirst && query.isError ? (
        <ErrorFallback
          message={parseApiError(query.error).message}
          onRetry={() => query.refetch()}
        />
      ) : null}

      {!pickModelFirst && query.isSuccess && !vehicles.length ? (
        <EmptyState
          icon="search"
          title={t('catalog.vehicles.nothingFoundTitle')}
          description={t('catalog.vehicles.nothingFoundDescription')}
          action={
            activeFilters.length ? (
              <Button variant="secondary" onClick={resetFilters}>
                {t('catalog.filters.reset')}
              </Button>
            ) : null
          }
        />
      ) : null}

      {!pickModelFirst && query.isSuccess && vehicles.length ? (
        <div className={query.isPlaceholderData ? 'opacity-60 transition-opacity' : undefined}>
          <div className="grid grid-cols-2 gap-x-2 gap-y-10 sm:gap-y-12 lg:grid-cols-4">
            {vehicles.map((vehicle) => (
              <VehicleCard key={vehicle.id} vehicle={vehicle} catalog />
            ))}
          </div>
          <Pagination
            page={page}
            totalPages={totalPages}
            onPageChange={(next) => setFilter('page', String(next))}
          />
        </div>
      ) : null}
    </div>
  )
}
