import { Link } from 'react-router-dom'
import { ROUTES } from '@/constants/routes.js'
import { useBrand } from '@/features/brand/brandContext.js'
import { homeImages } from '@/features/brand/brandUtils.js'
import { t } from '@/shared/i18n/index.js'

const BLOCKS = [
  { textKey: 'home.service.blocks.maintenance', image: 'serviceMaintenance' },
  {
    textKey: 'home.service.blocks.booking',
    image: 'serviceBooking',
    feature: 'service_appointments',
  },
  { textKey: 'home.service.blocks.parts', image: 'serviceParts' },
]

export function HomeServiceStrip() {
  const brand = useBrand()
  const images = homeImages(brand)
  const blocks = BLOCKS.filter((block) => !block.feature || brand.features[block.feature])
  return (
    <section
      className="bg-[var(--color-surface-subtle)] py-16 sm:py-24"
      aria-labelledby="service-title"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <p className="mb-4 text-sm text-[var(--color-text-muted)]">{t('home.service.kicker')}</p>
        <h2
          id="service-title"
          className="mb-0 max-w-3xl font-serif text-4xl leading-tight font-normal text-[var(--color-text)] sm:text-5xl"
        >
          {t('home.service.title')}
        </h2>
        <p className="mt-5 max-w-2xl text-base leading-7 text-[var(--color-text-muted)]">
          {t('home.service.description')}
        </p>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {blocks.map((block) => (
            <Link
              key={block.textKey}
              to={ROUTES.dealerships}
              className="group overflow-hidden rounded-xl bg-[var(--color-surface)] text-[var(--color-text)]"
            >
              <div className="overflow-hidden">
                <img
                  src={images[block.image]}
                  alt=""
                  className="aspect-[4/3] w-full object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.04]"
                  width={558}
                  height={419}
                  loading="lazy"
                />
              </div>
              <span className="block p-6">
                <span className="block text-lg font-semibold">{t(`${block.textKey}.title`)}</span>
                <span className="mt-2 block text-sm leading-6 text-[var(--color-text-muted)]">
                  {t(`${block.textKey}.subtitle`)}
                </span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
