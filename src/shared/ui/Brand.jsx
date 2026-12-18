import { Link } from 'react-router-dom'
import clsx from 'clsx'
import { ROUTES } from '@/constants/routes.js'
import { useBrand } from '@/features/brand/brandContext.js'
import { resolveMediaUrl } from '@/lib/mediaUrl.js'
import { localize, t } from '@/shared/i18n/index.js'

export function Brand({ className, showTagline = true, alwaysShowName = false, appearance }) {
  const brand = useBrand()
  const logoUrl = resolveMediaUrl(brand.logo_url)
  const masthead = appearance === 'masthead'
  return (
    <Link
      to={ROUTES.home}
      className={clsx(
        'group flex min-h-11 items-center gap-3',
        masthead
          ? 'min-w-0 text-[var(--color-text)]'
          : 'min-w-0 text-[var(--color-on-primary)] hover:text-[var(--color-on-primary)]',
        className
      )}
      aria-label={t('brand.homeAria', { name: brand.name })}
    >
      {logoUrl ? (
        <img
          src={logoUrl}
          alt=""
          className={clsx(
            'object-contain',
            masthead ? 'max-h-8 max-w-16 shrink-0' : 'size-9 shrink-0',
            brand.name.toLowerCase().startsWith('audi') && 'brightness-0 invert'
          )}
          aria-hidden="true"
        />
      ) : (
        <span
          className={clsx(
            'grid place-items-center text-xs font-bold text-white',
            masthead
              ? 'size-8 shrink-0 bg-neutral-950'
              : 'size-9 shrink-0 bg-[var(--color-accent)] group-hover:bg-[var(--color-accent-strong)] motion-safe:transition-colors'
          )}
          aria-hidden="true"
        >
          {brand.short_name}
        </span>
      )}
      <span className={clsx('min-w-0', !alwaysShowName && 'hidden sm:block')}>
        <span
          className={clsx(
            'block text-sm font-semibold tracking-tight',
            masthead ? 'truncate' : 'wrap-anywhere'
          )}
        >
          {brand.name}
        </span>
        {showTagline && brand.tagline ? (
          <span className="mt-0.5 block text-[0.6rem] tracking-[0.2em] text-white/50 uppercase">
            {localize(brand.tagline)}
          </span>
        ) : null}
      </span>
    </Link>
  )
}
