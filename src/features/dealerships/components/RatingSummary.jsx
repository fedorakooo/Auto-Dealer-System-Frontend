import {
  formatRating,
  pluralizeReviews,
  ratingDistributionRows,
} from '@/features/dealerships/dealershipUtils.js'
import { Icon } from '@/shared/ui/Icon.jsx'
import { StarRating } from '@/shared/ui/StarRating.jsx'
import { t } from '@/shared/i18n/index.js'

/** Average rating with a 5→1 histogram of visible reviews. */
export function RatingSummary({ summary }) {
  const count = summary?.reviews_count ?? 0
  const rating = formatRating(summary?.average_rating)
  const rows = ratingDistributionRows(summary)

  if (!count) {
    return (
      <p className="m-0 text-sm text-[var(--color-text-muted)]">
        {t('dealerships.rating.noRatings')}
      </p>
    )
  }

  return (
    <div className="grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-[10rem_minmax(0,1fr)] sm:items-center">
      <div className="sm:border-r sm:border-[var(--color-border)] sm:pr-6">
        <p className="mb-1 text-3xl font-medium tracking-tight text-[var(--color-text)] [font-variant-numeric:tabular-nums]">
          {rating ?? '—'}
        </p>
        <StarRating value={summary?.average_rating} />
        <p className="mt-1 mb-0 text-sm text-[var(--color-text-muted)]">
          {count ? pluralizeReviews(count) : t('dealerships.rating.noRatings')}
        </p>
      </div>
      <ul
        className="m-0 min-w-0 list-none space-y-1.5 p-0"
        aria-label={t('dealerships.rating.distribution')}
      >
        {rows.map((row) => (
          <li key={row.star} className="flex items-center gap-2 text-sm">
            <span className="w-3 text-right text-[var(--color-text-muted)]">{row.star}</span>
            <Icon name="star" className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
            {/* SVG geometry instead of an inline style keeps the bar width data-driven. */}
            <svg
              className="h-2 w-0 min-w-0 flex-1 overflow-hidden bg-[var(--color-surface-subtle)]"
              aria-hidden="true"
            >
              <rect width={`${row.percent}%`} height="100%" className="fill-amber-400" />
            </svg>
            <span className="w-8 text-right text-[var(--color-text-muted)] [font-variant-numeric:tabular-nums]">
              {row.count}
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}
