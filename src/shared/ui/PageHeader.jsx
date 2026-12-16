import clsx from 'clsx'

export function PageHeader({ kicker, title, subtitle, actions, className }) {
  return (
    <header
      className={clsx(
        'mb-6 flex flex-wrap items-end justify-between gap-x-6 gap-y-4 border-b border-[var(--color-border)] pb-5 sm:mb-8 sm:pb-6',
        className
      )}
    >
      <div className="min-w-0 flex-[1_1_24rem]">
        {kicker ? (
          <p className="mb-2 text-sm font-medium wrap-anywhere text-[var(--color-text-muted)]">
            {kicker}
          </p>
        ) : null}
        <h1 className="mb-0 text-3xl leading-tight font-medium tracking-[-0.035em] wrap-anywhere text-[var(--color-text)] sm:text-4xl">
          {title}
        </h1>
        {subtitle ? (
          <p className="mt-2 mb-0 max-w-2xl leading-relaxed wrap-anywhere text-[var(--color-text-muted)]">
            {subtitle}
          </p>
        ) : null}
      </div>
      {actions ? <div className="flex min-w-0 flex-wrap items-center gap-2">{actions}</div> : null}
    </header>
  )
}
