import clsx from 'clsx'
import { Button } from '@/shared/ui/Button.jsx'
import { Icon } from '@/shared/ui/Icon.jsx'
import { t } from '@/shared/i18n/index.js'

export function ErrorFallback({
  title = t('common.errors.somethingWentWrong'),
  message,
  onRetry,
  className,
}) {
  return (
    <div
      className={clsx(
        'border border-l-2 border-[var(--color-danger)] bg-[var(--color-danger-subtle)] px-4 py-5 sm:px-6',
        className
      )}
      role="alert"
    >
      <div className="flex items-start gap-3">
        <Icon name="alert" className="mt-0.5 h-6 w-6 text-[var(--color-danger)]" />
        <div className="min-w-0 wrap-anywhere">
          <h3 className="mb-0 text-lg font-medium text-[var(--color-danger)]">{title}</h3>
          {message ? (
            <p className="mt-2 mb-0 text-sm text-[var(--color-danger)]">{message}</p>
          ) : null}
          {onRetry ? (
            <div className="mt-5">
              <Button variant="secondary" onClick={onRetry}>
                {t('common.actions.retry')}
              </Button>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  )
}
