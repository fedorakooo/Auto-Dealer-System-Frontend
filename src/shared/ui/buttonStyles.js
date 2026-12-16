import clsx from 'clsx'

const variants = {
  primary:
    'bg-[var(--color-primary)] text-[var(--color-on-primary)] hover:bg-[var(--color-primary-hover)]',
  accent: 'bg-[var(--color-accent)] text-white hover:bg-[var(--color-accent-strong)]',
  secondary:
    'border border-[var(--color-control-border)] bg-[var(--color-surface)] text-[var(--color-text)] hover:bg-[var(--color-surface-subtle)]',
  ghost: 'text-[var(--color-text)] hover:bg-[var(--color-surface-subtle)]',
  danger: 'bg-[var(--color-danger)] text-white hover:bg-red-800',
}

const sizes = {
  sm: 'min-h-9 px-3 py-1.5 text-sm',
  md: 'min-h-11 px-4 py-2 text-sm',
  lg: 'min-h-12 px-6 py-3 text-base',
}

/** Class names shared by `<Button>` and `<LinkButton>`. */
export function buttonStyles({ variant = 'primary', size = 'md', fullWidth, className } = {}) {
  return clsx(
    'inline-flex cursor-pointer items-center justify-center gap-2 font-medium focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus)] disabled:pointer-events-none disabled:opacity-50 motion-safe:transition-colors',
    fullWidth && 'w-full',
    variants[variant],
    sizes[size],
    className
  )
}
