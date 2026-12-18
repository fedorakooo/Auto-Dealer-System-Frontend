import { CardPhoto } from '@/shared/ui/CardPhoto.jsx'
import { Link } from 'react-router-dom'
import { ROUTES } from '@/constants/routes.js'
import { formatPrice } from '@/lib/format.js'
import { getModelPhotos } from '@/lib/photos.js'
import { Icon } from '@/shared/ui/Icon.jsx'
import { t } from '@/shared/i18n/index.js'

export function StockModelGrid({ models }) {
  return (
    <div className="grid grid-cols-2 gap-x-2 gap-y-10 sm:gap-y-12 lg:grid-cols-4">
      {models.map((model) => {
        const [cover] = getModelPhotos(model)
        return (
          <article key={model.id} className="min-w-0">
            <Link
              to={ROUTES.vehiclesOfModel(model.id)}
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
                    <Icon name="car" className="size-12" />
                  </div>
                )}
              </div>
              <div className="pt-4">
                <h3 className="m-0 text-base leading-snug font-normal wrap-anywhere group-hover:underline">
                  {model.name}
                </h3>
                <p className="mt-1 mb-0 text-sm text-[var(--color-text-muted)]">
                  {model.min_price != null
                    ? t('catalog.stockFrom', {
                        count: model.vehicles_in_stock,
                        price: formatPrice(model.min_price),
                      })
                    : t('catalog.stockCount', { count: model.vehicles_in_stock })}
                </p>
              </div>
            </Link>
          </article>
        )
      })}
    </div>
  )
}
