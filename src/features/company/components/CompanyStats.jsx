import { formatRating, pluralizeReviews } from '@/features/dealerships/dealershipUtils.js'
import { Skeleton } from '@/shared/ui/Skeleton.jsx'
import { t } from '@/shared/i18n/index.js'

function Stat({ value, label }) {
  return (
    <div className="min-w-0 border-t border-[var(--color-border-strong)] pt-5">
      <p className="mt-0 mb-2 text-4xl font-normal tracking-tight wrap-anywhere text-[var(--color-text)] [font-variant-numeric:tabular-nums]">
        {value}
      </p>
      <p className="mb-0 text-sm wrap-anywhere text-[var(--color-text-muted)]">{label}</p>
    </div>
  )
}

/** Network key figures: dealerships, cities, vehicles in stock and the average rating. */
export function CompanyStats({ loading, dealershipCount, cityCount, inStock, rating }) {
  return (
    <section aria-label={t('company.statsAria')} className="mb-16 sm:mb-20">
      {loading ? (
        <div className="grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-4">
          {[0, 1, 2, 3].map((key) => (
            <Skeleton key={key} className="h-24" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-4">
          <Stat value={dealershipCount} label={t('company.stats.dealerships')} />
          <Stat value={cityCount} label={t('company.stats.cities')} />
          <Stat value={inStock ?? '—'} label={t('company.stats.inStock')} />
          <Stat
            value={formatRating(rating.average) ?? '—'}
            label={
              rating.reviewsCount
                ? t('company.stats.ratingWithReviews', {
                    reviews: pluralizeReviews(rating.reviewsCount),
                  })
                : t('company.stats.rating')
            }
          />
        </div>
      )}
    </section>
  )
}
