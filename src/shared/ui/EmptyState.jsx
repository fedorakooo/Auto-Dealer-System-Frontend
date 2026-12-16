import clsx from 'clsx'
import { Icon } from '@/shared/ui/Icon.jsx'

export function EmptyState({ title, description, action, icon = 'box', className }) {
  return (
    <div
      className={clsx(
        'min-w-0 border border-[var(--color-border)] bg-[var(--color-surface-subtle)] px-4 py-8 text-center sm:px-8 sm:py-10',
        className
      )}
    >
      <span className="mx-auto mb-3 inline-flex text-[var(--color-text-muted)]">
        <Icon name={icon} className="h-6 w-6" />
      </span>
      <h3 className="mb-0 text-lg font-medium wrap-anywhere text-[var(--color-text)]">{title}</h3>
      {description ? (
        <p className="mx-auto mt-2 mb-0 max-w-md text-sm wrap-anywhere text-[var(--color-text-muted)]">
          {description}
        </p>
      ) : null}
      {action ? <div className="mt-5 flex flex-wrap justify-center gap-2">{action}</div> : null}
    </div>
  )
}
