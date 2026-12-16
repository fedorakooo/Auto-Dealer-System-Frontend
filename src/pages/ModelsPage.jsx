import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '@/features/auth/hooks/useAuth.js'
import { useModelsCatalogQuery } from '@/features/models/hooks/useModelQueries.js'
import { parseApiError } from '@/services/api'
import { ROUTES } from '@/constants/routes.js'
import { formatPrice } from '@/lib/format.js'
import { getModelPhotos } from '@/lib/photos.js'
import { CardGridSkeleton } from '@/shared/ui/Skeleton.jsx'
import { EmptyState } from '@/shared/ui/EmptyState.jsx'
import { ErrorFallback } from '@/shared/ui/ErrorFallback.jsx'
import { Icon } from '@/shared/ui/Icon.jsx'
import { Pagination } from '@/shared/ui/Pagination.jsx'
import { t } from '@/shared/i18n/index.js'

const PAGE_SIZE = 50

function ModelCard({ model }) {
  const [failedPhoto, setFailedPhoto] = useState(null)
  const [cover] = getModelPhotos(model)
  const stock = model.vehicles_in_stock
    ? model.min_price != null
      ? t('catalog.stockFrom', {
          count: model.vehicles_in_stock,
          price: formatPrice(model.min_price),
        })
      : t('catalog.stockCount', { count: model.vehicles_in_stock })
    : t('catalog.outOfStock')

  return (
    <article className="min-w-0">
      <Link
        to={ROUTES.modelDetail(model.id)}
        className="group block text-[var(--color-text)] no-underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-focus)]"
      >
        <div className="aspect-[3/2] overflow-hidden bg-[var(--color-surface-subtle)]">
          {cover && cover !== failedPhoto ? (
            <img
              src={cover}
              alt=""
              onError={() => setFailedPhoto(cover)}
              loading="lazy"
              className="h-full! w-full object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.03]"
            />
          ) : (
            <div
              className="grid h-full place-items-center text-[var(--color-text-muted)]"
              role="img"
              aria-label={t('common.gallery.noPhoto')}
            >
              <Icon name="car" className="size-12" />
            </div>
          )}
        </div>
        <div className="min-w-0 pt-4">
          <h2 className="m-0 text-base leading-snug font-normal wrap-anywhere group-hover:underline">
            {model.name}
          </h2>
          <p className="mt-1 mb-0 text-sm wrap-anywhere text-[var(--color-text-muted)]">{stock}</p>
        </div>
      </Link>
    </article>
  )
}

export function ModelsPage() {
  const { api } = useAuth()
  const [page, setPage] = useState(1)
  const query = useModelsCatalogQuery(api, { page, limit: PAGE_SIZE })

  return (
    <div className="relative isolate min-w-0 pb-12 before:pointer-events-none before:absolute before:inset-y-[-2rem] before:left-1/2 before:-z-10 before:w-screen before:-translate-x-1/2 before:bg-[var(--color-surface)]">
      <header className="pt-1 pb-20 sm:pt-8 sm:pb-24 lg:pl-[16.666%]">
        <h1 className="m-0 text-4xl font-normal tracking-tight wrap-anywhere sm:text-5xl">
          {t('catalog.models.title')}
        </h1>
      </header>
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
        <div className="grid grid-cols-2 gap-x-2 gap-y-10 sm:gap-y-12 lg:grid-cols-4">
          {query.data.models.map((model) => (
            <ModelCard key={model.id} model={model} />
          ))}
        </div>
      ) : null}
      {query.isSuccess ? (
        <Pagination
          page={page}
          totalPages={Math.ceil(query.data.total / PAGE_SIZE)}
          onPageChange={setPage}
        />
      ) : null}
    </div>
  )
}
