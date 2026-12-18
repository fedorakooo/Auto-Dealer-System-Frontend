import { CardPhoto } from '@/shared/ui/CardPhoto.jsx'
import { Link } from 'react-router-dom'
import { Card, CardBody, CardMedia } from '@/shared/ui/Card.jsx'
import { Badge } from '@/shared/ui/Badge.jsx'
import { Icon } from '@/shared/ui/Icon.jsx'
import { ROUTES } from '@/constants/routes.js'
import { formatPrice } from '@/lib/format.js'
import { getVehiclePhotos } from '@/lib/photos.js'
import { t } from '@/shared/i18n/index.js'

/** `showModel` adds a "model › trim" line linking to the model; off where the model is already the context. */
export function VehicleCard({ vehicle, showModel = true, catalog = false }) {
  const { cover, coverIsModelPhoto } = getVehiclePhotos(vehicle)
  const title = vehicle.model_name || t('catalog.vehicle')
  const specifications = [vehicle.production_year, vehicle.exterior_color]
    .filter(Boolean)
    .join(' · ')

  if (catalog) {
    return (
      <article className="min-w-0">
        <Link
          to={ROUTES.vehicleDetail(vehicle.model_id, vehicle.id)}
          className="group block text-[var(--color-text)] no-underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-focus)]"
        >
          <div className="relative aspect-[3/2] overflow-hidden bg-[var(--color-surface-subtle)]">
            {cover ? (
              <CardPhoto src={cover} />
            ) : (
              <div
                className="grid aspect-[3/2] place-items-center text-[var(--color-text-muted)]"
                aria-hidden="true"
              >
                <Icon name="car" className="size-12" />
              </div>
            )}
            {coverIsModelPhoto ? (
              <Badge tone="neutral" className="absolute top-3 left-3 bg-white/90">
                {t('catalog.vehicleCard.modelPhoto')}
              </Badge>
            ) : null}
          </div>
          <div className="pt-4">
            <h3 className="m-0 text-base leading-snug font-normal wrap-anywhere group-hover:underline">
              {title}
            </h3>
            {vehicle.trim_name || specifications ? (
              <p className="mt-1 mb-0 text-sm wrap-anywhere text-[var(--color-text-muted)]">
                {[vehicle.trim_name, specifications].filter(Boolean).join(' · ')}
              </p>
            ) : null}
            <p className="mt-1 mb-0 text-sm wrap-anywhere text-[var(--color-text-muted)]">
              {formatPrice(vehicle.price)}
            </p>
          </div>
        </Link>
      </article>
    )
  }

  return (
    <Card className="group flex h-full flex-col rounded-none! shadow-none! focus-within:ring-2 focus-within:ring-[var(--color-focus)]">
      <CardMedia className="relative aspect-[3/2] overflow-hidden">
        {cover ? (
          <CardPhoto src={cover} />
        ) : (
          <div className="grid aspect-[16/10] w-full place-items-center text-slate-300" aria-hidden="true">
            <Icon name="car" className="h-14 w-14" />
          </div>
        )}
        {coverIsModelPhoto ? (
          <Badge tone="neutral" className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm">
            {t('catalog.vehicleCard.modelPhoto')}
          </Badge>
        ) : null}
      </CardMedia>
      <CardBody className="flex flex-1 flex-col">
        <h3 className="mb-1 text-lg font-semibold wrap-anywhere text-[var(--color-text)]">
          <Link
            to={ROUTES.vehicleDetail(vehicle.model_id, vehicle.id)}
            className="after:absolute after:inset-0 after:content-[''] focus-visible:underline!"
          >
            {title}
          </Link>
        </h3>
        {showModel && vehicle.trim_name ? (
          <p className="mb-1 text-sm font-medium wrap-anywhere">{vehicle.trim_name}</p>
        ) : null}
        {specifications ? (
          <p className="mb-1 text-sm wrap-anywhere text-[var(--color-text-muted)]">
            {specifications}
          </p>
        ) : null}
        {showModel && vehicle.model_id ? (
          <Link
            to={ROUTES.modelDetail(vehicle.model_id)}
            className="link relative z-10 mt-1 inline-flex min-h-6 items-center self-start rounded-sm text-sm wrap-anywhere"
          >
            {t('catalog.vehicles.aboutModel', { name: title })}
          </Link>
        ) : null}
        <div className="mt-auto pt-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-t border-[var(--color-border)] pt-3">
            <p className="mb-0 min-w-0 text-xl font-semibold tracking-tight wrap-anywhere [font-variant-numeric:tabular-nums]">
              {formatPrice(vehicle.price)}
            </p>
            <span
              className="inline-flex items-center gap-1 text-sm font-medium text-[var(--color-accent-strong)]"
              aria-hidden="true"
            >
              {t('catalog.vehicleCard.details')}
              <Icon
                name="arrowRight"
                className="size-4 motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5"
              />
            </span>
          </div>
        </div>
      </CardBody>
    </Card>
  )
}
