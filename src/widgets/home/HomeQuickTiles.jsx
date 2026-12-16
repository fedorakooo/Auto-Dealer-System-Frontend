import { Link } from 'react-router-dom'
import { ROUTES } from '@/constants/routes.js'
import { useBrand } from '@/features/brand/brandContext.js'
import { homeImages } from '@/features/brand/brandUtils.js'
import { t } from '@/shared/i18n/index.js'
import { Icon } from '@/shared/ui/Icon.jsx'

const TILES = [
  { textKey: 'home.quickTiles.tiles.stock', href: ROUTES.vehicles, image: 'tileStock' },
  {
    textKey: 'home.quickTiles.tiles.testDrive',
    href: ROUTES.account,
    image: 'tileTestDrive',
    feature: 'test_drives',
  },
  { textKey: 'home.quickTiles.tiles.dealerships', href: ROUTES.dealerships, image: 'tileDealers' },
]

export function HomeQuickTiles() {
  const brand = useBrand()
  const images = homeImages(brand)
  const tiles = TILES.filter((tile) => !tile.feature || brand.features[tile.feature])
  return (
    <section className="bg-[var(--color-surface)] py-16 sm:py-24" aria-labelledby="quick-title">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <h2
          id="quick-title"
          className="mb-0 font-serif text-4xl leading-tight font-normal text-[var(--color-text)] sm:text-5xl"
        >
          {t('home.quickTiles.title')}
        </h2>
        <p className="mt-5 max-w-2xl text-base leading-7 text-[var(--color-text-muted)]">
          {t('home.quickTiles.description')}
        </p>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {tiles.map((tile) => (
            <Link
              key={tile.href}
              to={tile.href}
              className="group flex min-w-0 flex-col overflow-hidden rounded-xl border border-[var(--color-border)] text-[var(--color-text)] shadow-sm"
            >
              <div className="overflow-hidden">
                <img
                  src={images[tile.image]}
                  alt=""
                  className="aspect-[4/3] w-full object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.04]"
                  width={553}
                  height={415}
                  loading="lazy"
                />
              </div>
              <span className="flex flex-1 flex-col items-start p-6">
                <span className="text-lg font-semibold wrap-anywhere">
                  {t(`${tile.textKey}.title`)}
                </span>
                <span className="mt-2 text-sm leading-6 text-[var(--color-text-muted)]">
                  {t(`${tile.textKey}.subtitle`)}
                </span>
                <span className="mt-7 inline-flex min-h-11 items-center gap-3 rounded-full border border-[var(--color-border)] px-5 text-sm font-semibold group-hover:border-[var(--color-text)]">
                  {t(`${tile.textKey}.title`)} <Icon name="arrowRight" className="size-4" />
                </span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
