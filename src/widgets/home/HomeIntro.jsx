import { t } from '@/shared/i18n/index.js'
const benefits = [
  'home.intro.benefits.search',
  'home.intro.benefits.booking',
  'home.intro.benefits.allInOne',
]

export function HomeIntro() {
  return (
    <section
      className="border-y border-[var(--color-border)] bg-[var(--color-surface-subtle)] py-14 sm:py-16"
      aria-labelledby="benefits-title"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_2.2fr] lg:items-start">
          <div>
            <h2
              id="benefits-title"
              className="mb-0 max-w-xs text-2xl font-medium tracking-[-0.025em] text-[var(--color-text)] sm:text-3xl"
            >
              {t('home.intro.title')}
            </h2>
          </div>
          <div className="grid gap-8 sm:grid-cols-3">
            {benefits.map((textKey) => (
              <article key={textKey} className="border-l-2 border-[var(--color-border)] pl-5">
                <h3 className="mb-2 text-base text-[var(--color-text)]">{t(`${textKey}.title`)}</h3>
                <p className="mb-0 text-sm leading-6 text-[var(--color-text-muted)]">
                  {t(`${textKey}.text`)}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
