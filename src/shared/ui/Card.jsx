import clsx from 'clsx'

/** Set `interactive` when the card contains a stretched link (`after:absolute after:inset-0`). */
export function Card({ children, interactive, className }) {
  return (
    <article
      className={clsx(
        'relative min-w-0 overflow-hidden border border-[var(--color-border)] bg-[var(--color-surface)]',
        interactive &&
          'focus-within:border-[var(--color-focus)] focus-within:ring-1 focus-within:ring-[var(--color-focus)] hover:border-[var(--color-control-border)] motion-safe:transition-colors',
        className
      )}
    >
      {children}
    </article>
  )
}

export function CardMedia({ children, className }) {
  return (
    <div
      className={clsx(
        'border-b border-[var(--color-border)] bg-[var(--color-surface-subtle)]',
        className
      )}
    >
      {children}
    </div>
  )
}

export function CardHeader({ children, className }) {
  return (
    <div className={clsx('border-b border-[var(--color-border)] px-4 py-4 sm:px-5', className)}>
      {children}
    </div>
  )
}

export function CardBody({ children, className }) {
  return <div className={clsx('px-4 py-4 sm:px-5', className)}>{children}</div>
}
