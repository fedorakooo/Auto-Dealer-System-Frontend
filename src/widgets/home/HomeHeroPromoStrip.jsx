import { Link } from 'react-router-dom'
import { ROUTES } from '@/constants/routes.js'
import { useBrand } from '@/features/brand/brandContext.js'
import { homeImages } from '@/features/brand/brandUtils.js'
import { t, localize } from '@/shared/i18n/index.js'
import { Icon } from '@/shared/ui/Icon.jsx'

const PROMOS = [
  {
    textKey: 'home.hero.promos.inspection',
    href: ROUTES.dealerships,
  },
  {
    textKey: 'home.hero.promos.testDrive',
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
    <section className="bg-[var(--color-surface)] lg:px-8 lg:pt-8">
      <div className="mx-auto grid max-w-6xl bg-neutral-950 text-white lg:min-h-[32rem] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div className="relative aspect-[2/1] overflow-hidden bg-neutral-900 lg:col-start-2 lg:row-start-1 lg:aspect-auto">
          <img
            src={images.hero}
            alt={t('home.hero.imageAlt')}
            className="absolute inset-0 h-full! w-full object-cover object-[62%_center]"
            width={1600}
            height={900}
            fetchPriority="high"
          />
        </div>
        <div className="min-w-0 self-center px-4 py-8 sm:px-8 sm:py-12 lg:col-start-1 lg:row-start-1 lg:px-10 xl:px-12">
          <p className="mb-4 flex items-center gap-3 text-xs font-medium tracking-[0.22em] wrap-anywhere text-white/75 uppercase">
            <span className="h-px w-8 shrink-0 bg-[var(--color-accent)]" aria-hidden="true" />
            {localize(home.hero_kicker) || t('home.hero.kicker')}
          </p>
          <h1 className="mb-0 max-w-xl text-4xl leading-[1.08] font-medium tracking-[-0.045em] wrap-anywhere text-white sm:text-5xl xl:text-6xl">
            {localize(home.hero_title) || t('home.hero.title')}
          </h1>
          <p className="mt-5 max-w-lg text-base leading-relaxed wrap-anywhere text-neutral-300">
            {localize(home.hero_subtitle) || t('home.hero.subtitle')}
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Link
              to={ROUTES.vehicles}
              className="inline-flex min-h-12 w-full items-center justify-center gap-3 bg-white px-5 py-3 text-center text-sm font-semibold text-neutral-950 transition-colors hover:bg-neutral-200 focus-visible:outline-white! motion-reduce:transition-none sm:w-auto"
            >
              {t('home.hero.vehiclesCta')}
              <Icon name="arrowRight" className="size-4 shrink-0" />
            </Link>
            <Link
              to={ROUTES.models}
              className="inline-flex min-h-12 w-full items-center justify-center border border-white/50 px-5 py-3 text-center text-sm font-medium text-white transition-colors hover:border-white hover:bg-white/10 focus-visible:outline-white! motion-reduce:transition-none sm:w-auto"
            >
              {t('home.hero.modelsCta')}
            </Link>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-6xl border-b border-[var(--color-border)]">
        <div className="grid px-4 sm:auto-cols-fr sm:grid-flow-col sm:px-8 lg:px-10 xl:px-12">
          {promos.map((promo) => (
            <Link
              key={promo.textKey}
              to={promo.href}
              className="group flex min-h-16 items-center justify-between gap-4 border-[var(--color-border)] py-3 text-[var(--color-text)] not-first:border-t sm:px-6 sm:not-first:border-t-0 sm:not-first:border-l sm:first:pl-0 sm:last:pr-0"
            >
              <span>
                <span className="block text-sm font-semibold">{t(`${promo.textKey}.title`)}</span>
                <span className="mt-1 block text-sm text-[var(--color-text-muted)]">
                  {t(`${promo.textKey}.subtitle`)}
                </span>
              </span>
              <Icon
                name="arrowRight"
                className="size-4 shrink-0 text-[var(--color-accent-strong)] motion-safe:transition-transform motion-safe:group-hover:translate-x-1"
              />
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
