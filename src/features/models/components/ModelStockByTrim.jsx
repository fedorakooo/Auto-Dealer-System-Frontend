import { VehicleCard } from '@/features/vehicles/components/VehicleCard.jsx'
import { formatPrice } from '@/lib/format.js'
import { Badge } from '@/shared/ui/Badge.jsx'
import { EmptyState } from '@/shared/ui/EmptyState.jsx'
import { CardGridSkeleton } from '@/shared/ui/Skeleton.jsx'
import { Stack } from '@/shared/ui/Stack.jsx'
import { codeLabel, t } from '@/shared/i18n/index.js'

function trimSpecs(trim) {
  return [
    trim.drive_type
      ? t('catalog.trim.drive', { drive: codeLabel('drive', trim.drive_type) })
      : null,
    trim.max_speed_kmh ? t('catalog.trim.maxSpeed', { speed: trim.max_speed_kmh }) : null,
    trim.acceleration_0_100_sec
      ? t('catalog.trim.acceleration', { seconds: trim.acceleration_0_100_sec })
      : null,
  ]
    .filter(Boolean)
    .join(' · ')
}

/** In-stock vehicles of a model, one section per trim; trims without cars stay visible. */
export function ModelStockByTrim({ trims, vehicles, loading }) {
  if (loading) return <CardGridSkeleton count={3} />
  if (!trims.length) {
    return (
      <EmptyState
        icon="car"
        title={t('catalog.trim.emptyTitle')}
        description={t('catalog.trim.emptyDescription')}
      />
    )
  }

  const byTrim = Object.groupBy
    ? Object.groupBy(vehicles, (vehicle) => vehicle.trim_id)
    : vehicles.reduce((acc, vehicle) => {
        ;(acc[vehicle.trim_id] ??= []).push(vehicle)
        return acc
      }, {})
  // Trims with cars first, cheapest first; empty trims keep their original order after them.
  const sections = trims
    .map((trim) => ({ trim, cars: byTrim[trim.id] ?? [] }))
    .sort((a, b) => {
      if (!a.cars.length || !b.cars.length) return b.cars.length - a.cars.length
      return minPrice(a.cars) - minPrice(b.cars)
    })

  return (
    <div className="space-y-10">
      {sections.map(({ trim, cars }) => (
        <section key={trim.id} aria-labelledby={`trim-${trim.id}`}>
          <header className="mb-4 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-[var(--color-border)] pb-3">
            <div>
              <h3 id={`trim-${trim.id}`} className="mb-1 text-lg font-medium wrap-anywhere">
                {trim.name}
              </h3>
              {trimSpecs(trim) ? (
                <p className="mb-0 text-sm wrap-anywhere">{trimSpecs(trim)}</p>
              ) : null}
            </div>
            {cars.length ? (
              <p className="mb-0 text-sm wrap-anywhere [font-variant-numeric:tabular-nums]">
                {t('catalog.stockFrom', {
                  count: cars.length,
                  price: formatPrice(minPrice(cars)),
                })}
              </p>
            ) : (
              <Badge tone="neutral">{t('catalog.outOfStock')}</Badge>
            )}
          </header>
          {cars.length ? (
            <Stack variant="grid3">
              {cars.map((vehicle) => (
                <VehicleCard key={vehicle.id} vehicle={vehicle} showModel={false} />
              ))}
            </Stack>
          ) : null}
        </section>
      ))}
    </div>
  )
}

function minPrice(cars) {
  return Math.min(...cars.map((car) => Number(car.price)))
}
