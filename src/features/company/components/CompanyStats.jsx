import { formatRating, pluralizeReviews } from '@/features/dealerships/dealershipUtils.js'
import { Skeleton } from '@/shared/ui/Skeleton.jsx'
import { t } from '@/shared/i18n/index.js'

function Stat({ value, label }) {
  return (
    <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-5 py-4 shadow-[var(--shadow-panel)]">
      <p className="mb-1 text-3xl font-semibold tracking-tight text-[var(--color-text)] [font-variant-numeric:tabular-nums]">
        {value}
      </p>
      <p className="mb-0 text-sm text-[var(--color-text-muted)]">{label}</p>
    </div>
  )
}

/** Network key figures: dealerships, cities/countries, vehicles in stock and the average rating. */
export function CompanyStats({
  loading,
  dealershipCount,
  cityCount,
  countryCount,
  inStock,
  rating,
}) {
  return (
    <section aria-label={t('company.statsAria')} className="mb-10">
      {loading ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[0, 1, 2, 3].map((key) => (
            <Skeleton key={key} className="h-24" />
          ))}
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Stat value={dealershipCount} label={t('company.stats.dealerships')} />
          <Stat
            value={`${cityCount} / ${countryCount}`}
            label={t('company.stats.citiesCountries')}
          />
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
