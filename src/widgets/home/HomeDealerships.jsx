import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ROUTES } from '@/constants/routes.js'
import { useAuth } from '@/features/auth/hooks/useAuth.js'
import { useActiveDealershipsQuery } from '@/features/dealerships/hooks/useDealershipQueries.js'
import { activeDealerships } from '@/features/dealerships/dealershipUtils.js'
import { DealershipMap } from '@/widgets/home/DealershipMap.jsx'
import { ErrorFallback } from '@/shared/ui/ErrorFallback.jsx'
import { t } from '@/shared/i18n/index.js'

export function HomeDealerships() {
  const { api } = useAuth()
  const query = useActiveDealershipsQuery(api)
  const [selectedId, setSelectedId] = useState(null)
  const dealerships = useMemo(() => activeDealerships(query.data), [query.data])
  const selected = dealerships.find((item) => item.id === selectedId) ?? dealerships[0]

  return (
    <section
      className="bg-[var(--color-surface)] py-16 sm:py-24"
      aria-labelledby="home-dealers-title"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <p className="mb-4 text-sm text-[var(--color-text-muted)]">
          {t('dealerships.list.kicker')}
        </p>
        <h2
          id="home-dealers-title"
          className="mb-0 font-serif text-4xl leading-tight font-normal text-[var(--color-text)] sm:text-5xl"
        >
          {t('dealerships.list.title')}
        </h2>
        <p className="mt-5 max-w-2xl text-base leading-7 text-[var(--color-text-muted)]">
          {t('home.dealerships.description')}
        </p>
        <Link
          to={ROUTES.dealerships}
          className="mt-7 inline-flex min-h-12 items-center rounded-full border border-[var(--color-border)] px-6 text-sm font-semibold text-[var(--color-text)] hover:border-[var(--color-text)]"
        >
          {t('home.dealerships.all')}
        </Link>
        {query.isLoading ? (
          <p className="mt-10" role="status">
            {t('home.dealerships.loading')}
          </p>
        ) : null}
        {query.isError ? <ErrorFallback className="mt-10" onRetry={() => query.refetch()} /> : null}
        {query.isSuccess && !dealerships.length ? (
          <p className="mt-10">{t('home.dealerships.empty')}</p>
        ) : null}
        {selected ? (
          <div className="mt-10 grid gap-8 lg:grid-cols-2 lg:items-stretch">
            <div className="min-w-0">
              <div
                className="flex max-h-48 flex-col overflow-y-auto border-y border-[var(--color-border)]"
                aria-label={t('home.dealerships.choose')}
              >
                {dealerships.map((item) => (
                  <button
                    type="button"
                    key={item.id}
                    onClick={() => setSelectedId(item.id)}
                    aria-pressed={item.id === selected.id}
                    className="min-h-12 cursor-pointer border-b border-[var(--color-border)] px-3 py-3 text-left text-sm font-medium wrap-anywhere text-[var(--color-text)] last:border-b-0 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[var(--color-focus)] aria-pressed:bg-[var(--color-surface-subtle)]"
                  >
                    {item.name}
                  </button>
                ))}
              </div>
              <div className="pt-7">
                <h3 className="mb-0 font-serif text-3xl font-normal wrap-anywhere text-[var(--color-text)]">
                  {selected.name}
                </h3>
                <p className="mt-4 mb-0 leading-7 wrap-anywhere text-[var(--color-text-muted)]">
                  {selected.address}
                </p>
                {selected.phone_number ? (
                  <p className="mt-3 mb-0">
                    <a className="link" href={`tel:${selected.phone_number}`}>
                      {selected.phone_number}
                    </a>
                  </p>
                ) : null}
                {selected.email ? (
                  <p className="mt-3 mb-0 wrap-anywhere">
                    <a className="link" href={`mailto:${selected.email}`}>
                      {selected.email}
                    </a>
                  </p>
                ) : null}
                {selected.opening_hours ? (
                  <p className="mt-3 mb-0 text-sm wrap-anywhere text-[var(--color-text-muted)]">
                    {selected.opening_hours}
                  </p>
                ) : null}
                <Link
                  to={ROUTES.dealershipDetail(selected.id)}
                  className="mt-6 inline-flex min-h-11 items-center text-sm font-semibold text-[var(--color-accent-strong)] underline underline-offset-4"
                >
                  {t('dealerships.card.open')}
                </Link>
              </div>
            </div>
            <DealershipMap
              dealerships={dealerships}
              selectedId={selected.id}
              onSelect={setSelectedId}
            />
          </div>
        ) : null}
      </div>
    </section>
  )
}
