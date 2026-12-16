import clsx from 'clsx'
import { LANGUAGES, getLanguage, t } from '@/shared/i18n/index.js'
import { useLanguageStore } from '@/shared/i18n/languageStore.js'

/** RU/EN toggle; the choice is remembered per browser and overrides the brand default. */
export function LanguageSwitcher({ className }) {
  const setLanguage = useLanguageStore((s) => s.setLanguage)
  const current = getLanguage()
  return (
    <div
      role="group"
      aria-label={t('common.language.label')}
      className={clsx('inline-flex shrink-0 text-xs', className)}
    >
      {LANGUAGES.map((code) => (
        <button
          key={code}
          type="button"
          lang={code}
          aria-pressed={current === code}
          title={t(`common.language.${code}`)}
          onClick={() => setLanguage(code)}
          className={clsx(
            'min-h-11 min-w-11 cursor-pointer px-2 font-medium uppercase hover:bg-[var(--color-surface-subtle)] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[var(--color-focus)]',
            current === code
              ? 'font-semibold text-[var(--color-text)] underline decoration-[var(--color-accent-strong)] underline-offset-4'
              : 'text-[var(--color-text-muted)]'
          )}
        >
          {code}
        </button>
      ))}
    </div>
  )
}
