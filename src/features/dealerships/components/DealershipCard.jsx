import { CardPhoto } from '@/shared/ui/CardPhoto.jsx'
import { Link } from 'react-router-dom'
import { formatRating, pluralizeReviews } from '@/features/dealerships/dealershipUtils.js'
import { ROUTES } from '@/constants/routes.js'
import { resolveMediaUrl } from '@/lib/mediaUrl.js'
import { Icon } from '@/shared/ui/Icon.jsx'
import { t } from '@/shared/i18n/index.js'

export function DealershipCard({ dealership, cityName }) {
  const cover = resolveMediaUrl(dealership.cover_url)
  const rating = formatRating(dealership.rating_average)

  return (
    <article className="min-w-0">
      <Link
        to={ROUTES.dealershipDetail(dealership.id)}
        className="group block text-[var(--color-text)] no-underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-focus)]"
      >
        <div className="aspect-[3/2] overflow-hidden bg-[var(--color-surface-subtle)]">
          {cover ? (
            <CardPhoto src={cover} />
          ) : (
            <div
              className="grid aspect-[3/2] place-items-center text-[var(--color-text-muted)]"
              aria-hidden="true"
            >
              <Icon name="building" className="size-12" />
            </div>
          )}
        </div>
        <div className="pt-4">
          <h2 className="m-0 text-base leading-snug font-normal wrap-anywhere group-hover:underline">
            {dealership.name}
          </h2>
          <p className="mt-1 mb-0 text-sm wrap-anywhere text-[var(--color-text-muted)]">
            {cityName ? `${cityName}, ` : ''}
            {dealership.address}
          </p>
          <p className="mt-1 mb-0 text-sm text-[var(--color-text-muted)]">
            {rating
              ? `${rating} · ${pluralizeReviews(dealership.reviews_count)}`
              : t('dealerships.card.noReviews')}
          </p>
        </div>
      </Link>
    </article>
  )
}
