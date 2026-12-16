import { Link } from 'react-router-dom'
import { ROUTES } from '@/constants/routes.js'
import { useBrand } from '@/features/brand/brandContext.js'
import { homeImages } from '@/features/brand/brandUtils.js'
import { t, localize } from '@/shared/i18n/index.js'
import { Icon } from '@/shared/ui/Icon.jsx'

const PROMOS = [
  {
    textKey: 'home.quickTiles.tiles.dealerships.title',
    href: ROUTES.dealerships,
  },
  {
    textKey: 'home.hero.promos.testDrive.title',
    href: ROUTES.account,
    feature: 'test_drives',
  },
]

export function HomeHeroPromoStrip() {
  const brand = useBrand()
  const images = homeImages(brand)
  const { home } = brand
  const promos = PROMOS.filter((promo) => !promo.feature || brand.features[promo.feature])
  return (
    <section className="bg-[var(--color-surface)]">
      <div className="relative isolate flex min-h-[38rem] items-end overflow-hidden bg-neutral-900 text-white sm:min-h-[42rem] lg:min-h-[38rem] lg:items-center">
        <img
          src={images.hero}
          alt={t('home.hero.imageAlt')}
          className="absolute inset-0 -z-20 h-full! w-full object-cover object-[62%_center]"
          width={1600}
          height={900}
          fetchPriority="high"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgba(0,0,0,0.9)_0%,rgba(0,0,0,0.68)_45%,rgba(0,0,0,0.55)_100%)] lg:bg-[linear-gradient(to_right,rgba(0,0,0,0.86)_0%,rgba(0,0,0,0.65)_60%,rgba(0,0,0,0.08)_100%)]"
        />
        <div className="mx-auto w-full max-w-7xl px-5 py-10 sm:px-8 sm:py-14 lg:px-12 lg:py-20">
          <div className="max-w-xl">
            <p className="mb-4 text-xs font-medium tracking-[0.16em] wrap-anywhere text-white uppercase">
              {localize(home.hero_kicker) || t('home.hero.kicker')}
            </p>
            <h1 className="mb-0 font-serif text-4xl leading-[1.08] font-normal tracking-[-0.02em] wrap-anywhere text-white sm:text-5xl xl:text-6xl">
              {localize(home.hero_title) || t('home.hero.title')}
            </h1>
            <p className="mt-5 max-w-lg text-base leading-relaxed wrap-anywhere text-white">
              {localize(home.hero_subtitle) || t('home.hero.subtitle')}
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                to={ROUTES.vehicles}
                className="inline-flex min-h-12 w-full items-center justify-center gap-3 rounded-full bg-white px-5 py-3 text-center text-sm font-semibold text-neutral-950 transition-colors hover:bg-neutral-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white! motion-reduce:transition-none sm:w-auto"
              >
                {t('home.hero.vehiclesCta')}
                <Icon name="arrowRight" className="size-4 shrink-0" />
              </Link>
              <Link
                to={ROUTES.models}
                className="inline-flex min-h-12 w-full items-center justify-center rounded-full border border-white px-5 py-3 text-center text-sm font-medium text-white transition-colors hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white! motion-reduce:transition-none sm:w-auto"
              >
                {t('home.hero.modelsCta')}
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto flex max-w-7xl flex-wrap gap-x-10 border-b border-[var(--color-border)] px-5 sm:px-8 lg:px-12">
        {promos.map((promo) => (
          <Link
            key={promo.textKey}
            to={promo.href}
            className="group inline-flex min-h-16 items-center gap-3 py-3 text-sm font-semibold text-[var(--color-text)]"
          >
            {t(promo.textKey)}
            <Icon
              name="arrowRight"
              className="size-4 shrink-0 text-[var(--color-accent-strong)] motion-safe:transition-transform motion-safe:group-hover:translate-x-1"
            />
          </Link>
        ))}
      </div>
    </section>
  )
}
