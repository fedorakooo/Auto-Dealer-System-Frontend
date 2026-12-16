import { useId } from 'react'
import clsx from 'clsx'

/** Titled content surface used for forms, tables and dashboard blocks. */
export function Panel({ title, description, actions, children, className, padded = true }) {
  const titleId = useId()
  return (
    <section
      aria-labelledby={title ? titleId : undefined}
      className={clsx(
        'min-w-0 border border-[var(--color-border)] bg-[var(--color-surface)]',
        className
      )}
    >
      {title || description || actions ? (
        <header className="flex flex-wrap items-center gap-x-4 gap-y-3 border-b border-[var(--color-border)] px-4 py-4 sm:px-6">
          {title || description ? (
            <div className="min-w-0 flex-auto">
              {title ? (
                <h2
                  id={titleId}
                  className="mb-0 text-lg font-medium tracking-tight wrap-anywhere text-[var(--color-text)]"
                >
                  {title}
                </h2>
              ) : null}
              {description ? (
                <p className="mb-0 max-w-2xl text-sm leading-relaxed wrap-anywhere text-[var(--color-text-muted)] not-first:mt-1">
                  {description}
                </p>
              ) : null}
            </div>
          ) : null}
          {actions ? <div className="ml-auto flex min-w-0 flex-wrap gap-2">{actions}</div> : null}
        </header>
      ) : null}
      <div className={clsx(padded && 'p-4 sm:p-6')}>{children}</div>
    </section>
  )
}
