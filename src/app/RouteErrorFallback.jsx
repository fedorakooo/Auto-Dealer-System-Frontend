import { useRouteError } from 'react-router-dom'
import { Button } from '@/shared/ui/Button.jsx'
import { t } from '@/shared/i18n/index.js'

export function RouteErrorFallback() {
  const err = useRouteError()
  const message =
    err && typeof err === 'object' && 'statusText' in err
      ? String(err.statusText)
      : err instanceof Error
        ? err.message
        : String(err)

  return (
    <main className="mx-auto flex min-h-[50vh] max-w-2xl flex-col items-start justify-center gap-4 px-4">
      <h1 className="mb-0 w-full border-b border-[var(--color-border)] pb-4 text-3xl font-medium tracking-tight wrap-anywhere text-[var(--color-text)]">
        {t('common.errors.routeError')}
      </h1>
      <p className="max-w-full text-sm wrap-anywhere text-[var(--color-text-muted)]">{message}</p>
      <Button type="button" onClick={() => window.location.assign('/')}>
        {t('common.actions.toHome')}
      </Button>
    </main>
  )
}
