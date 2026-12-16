import { Link } from 'react-router-dom'
import { ROUTES } from '@/constants/routes.js'
import { useBrand } from '@/features/brand/brandContext.js'
import { homeImages } from '@/features/brand/brandUtils.js'
import { t } from '@/shared/i18n/index.js'

export function HomeIntro() {
  const images = homeImages(useBrand())

  return (
    <section
      className="bg-[var(--color-surface)] py-16 sm:py-24 lg:py-32"
      aria-labelledby="benefits-title"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20 lg:px-12">
        <div className="max-w-xl">
          <p className="mb-4 text-sm text-[var(--color-text-muted)]">{t('home.hero.kicker')}</p>
          <h2
            id="benefits-title"
            className="mb-0 font-serif text-4xl leading-tight font-normal text-[var(--color-text)] sm:text-5xl"
          >
            {t('home.intro.title')}
          </h2>
          <p className="mt-6 text-base leading-7 text-[var(--color-text-muted)]">
            {t('home.intro.benefits.search.text')} {t('home.intro.benefits.allInOne.text')}
          </p>
          <Link
            to={ROUTES.models}
            className="mt-8 inline-flex min-h-12 items-center rounded-full border border-[var(--color-border)] px-6 text-sm font-semibold text-[var(--color-text)] hover:border-[var(--color-text)]"
          >
            {t('home.hero.modelsCta')}
          </Link>
        </div>
        <img
          src={images.promo[0]}
          alt=""
          className="aspect-[4/3] w-full rounded-xl object-cover"
          width={900}
          height={675}
          loading="lazy"
        />
      </div>
    </section>
  )
}
