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
      <CardMedia className="relative aspect-[16/10] overflow-hidden">
        {cover ? (
          <img
            src={cover}
            alt=""
            className="h-full! w-full object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.04]"
            loading="lazy"
          />
        ) : (
          <div
            className="grid h-full w-full place-items-center text-[var(--color-text-muted)]"
            aria-hidden="true"
          >
            <Icon name="building" className="h-14 w-14" />
          </div>
        )}
      </CardMedia>
      <CardBody className="flex flex-1 flex-col gap-3">
        <div>
          <h2 className="mb-1 text-lg font-semibold wrap-anywhere">
            <Link
              to={ROUTES.dealershipDetail(dealership.id)}
              className="text-[var(--color-text)] after:absolute after:inset-0 after:content-[''] hover:text-[var(--color-text)] focus-visible:underline!"
            >
              {dealership.name}
            </Link>
          </h2>
          <p className="mb-0 flex items-start gap-2 text-sm text-[var(--color-text-muted)]">
            <Icon name="mapPin" className="mt-0.5 h-4 w-4 shrink-0" />
            <span className="min-w-0 wrap-anywhere">
              {cityName ? `${cityName}, ` : ''}
              {dealership.address}
            </span>
          </p>
        </div>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-x-3 gap-y-1 border-t border-[var(--color-border)] pt-3 text-sm">
          {rating ? (
            <span className="inline-flex min-w-0 flex-wrap items-center gap-1 font-medium wrap-anywhere text-[var(--color-text)]">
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
            className="inline-flex min-w-0 flex-wrap items-center gap-1 font-medium wrap-anywhere text-[var(--color-accent-strong)]"
            aria-hidden="true"
          >
            {t('dealerships.card.open')}
            <Icon
              name="arrowRight"
              className="size-4 shrink-0 motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5"
            />
          </span>
        </div>
      </CardBody>
    </Card>
  )
}
