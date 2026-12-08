import { Link } from 'react-router-dom'
import { formatRating, pluralizeReviews } from '@/features/dealerships/dealershipUtils.js'
import { ROUTES } from '@/constants/routes.js'
import { resolveMediaUrl } from '@/lib/mediaUrl.js'
import { Card, CardBody, CardMedia } from '@/shared/ui/Card.jsx'
import { Icon } from '@/shared/ui/Icon.jsx'
import { t } from '@/shared/i18n/index.js'

export function DealershipCard({ dealership, cityName }) {
  const cover = resolveMediaUrl(dealership.cover_url)
  const rating = formatRating(dealership.rating_average)

  return (
    <Card interactive className="group flex h-full flex-col">
      <CardMedia className="relative aspect-[16/9] overflow-hidden">
        {cover ? (
          <img
            src={cover}
            alt=""
            className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.04] motion-reduce:transform-none"
            loading="lazy"
          />
        ) : (
          <div className="grid h-full w-full place-items-center text-slate-300" aria-hidden="true">
            <Icon name="building" className="h-14 w-14" />
          </div>
        )}
      </CardMedia>
      <CardBody className="flex flex-1 flex-col gap-3 px-5 py-5">
        <div>
          <h3 className="mb-1 text-lg font-semibold">
            <Link
              to={ROUTES.dealershipDetail(dealership.id)}
              className="text-[var(--color-text)] after:absolute after:inset-0 after:content-[''] hover:text-[var(--color-text)] focus-visible:outline-none"
            >
              {dealership.name}
            </Link>
          </h3>
          <p className="mb-0 flex items-start gap-2 text-sm">
            <Icon name="mapPin" className="mt-0.5 h-4 w-4 shrink-0" />
            <span>
              {cityName ? `${cityName}, ` : ''}
              {dealership.address}
            </span>
          </p>
        </div>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-sm">
          {rating ? (
            <span className="inline-flex items-center gap-1 font-medium whitespace-nowrap text-[var(--color-text)]">
              <Icon name="star" className="h-4 w-4 fill-amber-400 text-amber-400" />
              {rating}
              <span className="font-normal text-[var(--color-text-muted)]">
                · {pluralizeReviews(dealership.reviews_count)}
              </span>
            </span>
          ) : (
            <span className="text-[var(--color-text-muted)]">
              {t('dealerships.card.noReviews')}
            </span>
          )}
          <span
            className="inline-flex items-center gap-1 font-medium whitespace-nowrap text-[var(--color-accent-strong)] transition-transform group-hover:translate-x-0.5"
            aria-hidden="true"
          >
            {t('dealerships.card.open')}
            <Icon name="arrowRight" className="h-4 w-4" />
          </span>
        </div>
      </CardBody>
    </Card>
  )
}
