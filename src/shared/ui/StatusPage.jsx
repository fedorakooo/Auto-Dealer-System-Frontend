import { LinkButton } from '@/shared/ui/Button.jsx'
import { ROUTES } from '@/constants/routes.js'
import { t } from '@/shared/i18n/index.js'

/** Full-width message page for 403 / 404 style states. */
export function StatusPage({ code, title, description }) {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-start border-l border-[var(--color-border)] px-4 py-10 sm:px-8 sm:py-14">
      <p className="mb-3 text-sm font-semibold text-[var(--color-text-muted)] [font-variant-numeric:tabular-nums]">
        {code}
      </p>
      <h1 className="mb-3 text-3xl font-medium tracking-tight wrap-anywhere sm:text-4xl">
        {title}
      </h1>
      <p className="mb-6 max-w-md wrap-anywhere text-[var(--color-text-muted)]">{description}</p>
      <div className="flex min-w-0 flex-wrap gap-2">
        <LinkButton to={ROUTES.home} icon="arrowRight">
          {t('common.actions.toHome')}
        </LinkButton>
        <LinkButton to={ROUTES.vehicles} variant="secondary">
          {t('common.statusPage.vehiclesCatalog')}
        </LinkButton>
      </div>
    </div>
  )
}
