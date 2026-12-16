import clsx from 'clsx'
import { t } from '@/shared/i18n/index.js'

export function Spinner({ label = t('common.loading'), className }) {
  return (
    <div className={clsx('flex justify-center py-12', className)} role="status" aria-live="polite">
      <span className="sr-only">{label}</span>
      <div
        className="size-7 rounded-full border-2 border-[var(--color-border-strong)] border-t-[var(--color-accent)] motion-safe:animate-spin"
        aria-hidden="true"
      />
    </div>
  )
}
