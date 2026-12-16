import { Link } from 'react-router-dom'
import { ROUTES } from '@/constants/routes.js'
import { formatPrice } from '@/lib/format.js'
import { getModelPhotos } from '@/lib/photos.js'
import { Card, CardBody, CardMedia } from '@/shared/ui/Card.jsx'
import { Icon } from '@/shared/ui/Icon.jsx'
import { Stack } from '@/shared/ui/Stack.jsx'
import { t } from '@/shared/i18n/index.js'

/** Entry step of the stock search: models that have cars in stock, each opening the search filtered by it. */
export function StockModelGrid({ models }) {
  return (
    <Stack variant="grid3">
      {models.map((model) => {
        const [cover] = getModelPhotos(model)
        return (
          <Card
            key={model.id}
            className="group flex h-full flex-col rounded-none! shadow-none! focus-within:ring-2 focus-within:ring-[var(--color-focus)]"
          >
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
                  className="grid h-full w-full place-items-center text-slate-300"
                  aria-hidden="true"
                >
                  <Icon name="car" className="h-14 w-14" />
                </div>
              )}
            </CardMedia>
            <CardBody className="flex flex-1 flex-col gap-3 px-5 py-4">
              <div>
                <h3 className="mb-1 text-lg font-semibold">
                  <Link
                    to={ROUTES.vehiclesOfModel(model.id)}
                    className="text-[var(--color-text)] after:absolute after:inset-0 after:content-[''] hover:text-[var(--color-text)] focus-visible:outline-none"
                  >
                    {model.name}
                  </Link>
                </h3>
                <p className="mb-0 text-sm [font-variant-numeric:tabular-nums]">
                  {t('catalog.stockFrom', {
                    count: model.vehicles_in_stock,
                    price: formatPrice(model.min_price),
                  })}
                </p>
              </div>
              <span
                className="mt-auto inline-flex items-center gap-1 text-sm font-medium text-[var(--color-accent-strong)] transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              >
                {t('catalog.viewVehicles')}
                <Icon name="arrowRight" className="h-4 w-4" />
              </span>
            </CardBody>
          </Card>
        )
      })}
    </Stack>
  )
}
