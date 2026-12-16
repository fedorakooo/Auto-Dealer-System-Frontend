import { Link } from 'react-router-dom'
import { ROUTES } from '@/constants/routes.js'
import { useBrand } from '@/features/brand/brandContext.js'
import { homeImages } from '@/features/brand/brandUtils.js'
import { t } from '@/shared/i18n/index.js'
import { Icon } from '@/shared/ui/Icon.jsx'

const TILES = [
  {
    textKey: 'home.quickTiles.tiles.stock',
    href: ROUTES.vehicles,
    image: 'tileStock',
  },
  {
    textKey: 'home.quickTiles.tiles.testDrive',
    href: ROUTES.account,
    image: 'tileTestDrive',
    feature: 'test_drives',
  },
  {
    textKey: 'home.quickTiles.tiles.dealerships',
    href: ROUTES.dealerships,
    image: 'tileDealers',
  },
]

export function HomeQuickTiles() {
  const brand = useBrand()
  const images = homeImages(brand)
  const tiles = TILES.filter((tile) => !tile.feature || brand.features[tile.feature]).map(
    (tile) => ({ ...tile, image: images[tile.image] })
  )
  return (
    <section className="bg-[var(--color-surface)] py-12 sm:py-20" aria-labelledby="quick-title">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2
              id="quick-title"
              className="mb-0 text-3xl font-medium tracking-[-0.035em] text-[var(--color-text)] sm:text-4xl"
            >
              {t('home.quickTiles.title')}
            </h2>
          </div>
          <p className="mb-0 max-w-md text-sm leading-6 text-[var(--color-text-muted)]">
            {t('home.quickTiles.description')}
          </p>
        </div>

        <div className="grid gap-5 sm:auto-cols-fr sm:grid-flow-col">
          {tiles.map((tile) => (
            <Link
              key={tile.href}
              to={tile.href}
              className="group min-w-0 overflow-hidden border-b border-[var(--color-border)] text-[var(--color-text)]"
            >
              <div className="relative overflow-hidden">
                <img
                  src={tile.image}
                  alt=""
                  className="aspect-[16/10] w-full object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.04]"
                  width={553}
                  height={404}
                  loading="lazy"
                />
              </div>
              <div className="flex items-start justify-between gap-4 py-4">
                <span>
                  <span className="block text-lg font-medium wrap-anywhere">
                    {t(`${tile.textKey}.title`)}
                  </span>
                  <span className="mt-1 block text-sm leading-6 text-[var(--color-text-muted)]">
                    {t(`${tile.textKey}.subtitle`)}
                  </span>
                </span>
                <Icon
                  name="arrowRight"
                  className="mt-1 size-4 shrink-0 text-[var(--color-accent-strong)] motion-safe:transition-transform motion-safe:group-hover:translate-x-1"
                />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
