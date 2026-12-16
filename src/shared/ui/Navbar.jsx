import { useEffect, useRef } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import clsx from 'clsx'
import { useAuth } from '@/features/auth/hooks/useAuth.js'
import { ROUTES } from '@/constants/routes.js'
import { canAccessStaff } from '@/constants/roles.js'
import { useUiStore } from '@/app/store/uiStore.js'
import { useBrand } from '@/features/brand/brandContext.js'
import { PUBLIC_NAV } from '@/shared/config/navigation.js'
import { Brand } from '@/shared/ui/Brand.jsx'
import { Icon } from '@/shared/ui/Icon.jsx'
import { LanguageSwitcher } from '@/shared/ui/LanguageSwitcher.jsx'
import { t } from '@/shared/i18n/index.js'

const utilityClass =
  'inline-flex min-h-11 items-center gap-2 px-2 text-sm font-medium hover:bg-[var(--color-surface-subtle)]'

const desktopLinkClass = ({ isActive }) =>
  clsx(
    'relative inline-flex items-center px-2.5 text-sm whitespace-nowrap hover:text-[var(--color-text)] focus-visible:-outline-offset-2!',
    isActive
      ? 'font-semibold text-[var(--color-text)] after:absolute after:inset-x-2.5 after:bottom-0 after:h-0.5 after:bg-[var(--color-accent-strong)]'
      : 'font-medium text-[var(--color-text-muted)]'
  )

const mobileLinkClass = ({ isActive }) =>
  clsx(
    'flex min-h-12 items-center border-b border-[var(--color-border)] px-1 text-base',
    isActive
      ? 'font-semibold text-[var(--color-accent-strong)]'
      : 'text-[var(--color-text)] hover:bg-[var(--color-surface-subtle)]'
  )

export function Navbar({ landing = false }) {
  const { user, logout } = useAuth()
  const { contacts } = useBrand()
  const { pathname } = useLocation()
  const staff = Boolean(user && canAccessStaff(user.role))
  const mobileOpen = useUiStore((s) => s.mobileMenuOpen)
  const setMobileMenuOpen = useUiStore((s) => s.setMobileMenuOpen)
  const menuButton = useRef(null)
  const phoneLabel = contacts.phone_display || contacts.phone

  const links = [
    ...PUBLIC_NAV,
    ...(user ? [{ to: ROUTES.account, labelKey: 'layout.nav.account' }] : []),
    ...(staff ? [{ to: ROUTES.staffDashboard, labelKey: 'layout.nav.staff' }] : []),
  ]

  useEffect(() => {
    setMobileMenuOpen(false)
  }, [pathname, setMobileMenuOpen])

  useEffect(() => {
    if (!mobileOpen) return
    const onKeyDown = (event) => {
      if (event.key !== 'Escape') return
      setMobileMenuOpen(false)
      menuButton.current?.focus()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [mobileOpen, setMobileMenuOpen])

  const closeMenu = () => {
    setMobileMenuOpen(false)
    menuButton.current?.focus()
  }

  return (
    <header
      className={clsx(
        'sticky top-0 z-40 border-b border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text)]',
        landing &&
          '[--color-border:#454545] [--color-surface-subtle:#292929] [--color-surface:#101010] [--color-text-muted:#c4c4c4] [--color-text:#fff]'
      )}
    >
      <div className="mx-auto flex min-h-[var(--header-height)] max-w-6xl items-center justify-between gap-2 px-4 sm:px-6 lg:px-8 xl:gap-4">
        <Brand
          appearance="masthead"
          className={clsx(
            'max-w-56',
            landing && '[&>span:first-child]:border [&>span:first-child]:border-white/60'
          )}
          showTagline={false}
          alwaysShowName
        />

        <nav
          className="hidden min-h-[var(--header-height)] items-stretch xl:flex"
          aria-label={t('layout.header.mainMenu')}
        >
          {links.map((item) => (
            <NavLink key={item.to} to={item.to} className={desktopLinkClass}>
              {t(item.labelKey)}
            </NavLink>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-1">
          <LanguageSwitcher />
          <div className="hidden items-center border-l border-[var(--color-border)] pl-2 xl:flex">
            {contacts.phone ? (
              <a
                href={`tel:${contacts.phone}`}
                className={clsx(utilityClass, 'min-w-11 justify-center')}
                aria-label={phoneLabel}
                title={phoneLabel}
              >
                <Icon name="phone" className="size-4" />
              </a>
            ) : null}
            {user ? (
              <button
                type="button"
                className={clsx(utilityClass, 'cursor-pointer')}
                onClick={logout}
              >
                {t('layout.header.logout')}
              </button>
            ) : (
              <>
                <Link to={ROUTES.login} className={utilityClass}>
                  {t('layout.header.login')}
                </Link>
                <Link to={ROUTES.register} className={utilityClass}>
                  {t('layout.header.register')}
                </Link>
              </>
            )}
          </div>
          <button
            ref={menuButton}
            type="button"
            className={clsx(
              utilityClass,
              'min-w-11 cursor-pointer focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[var(--color-focus)] xl:hidden'
            )}
            aria-label={mobileOpen ? t('layout.header.closeMenu') : t('layout.header.openMenu')}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMobileMenuOpen(!mobileOpen)}
          >
            <Icon name={mobileOpen ? 'close' : 'menu'} className="size-5 shrink-0" />
            <span className="hidden min-[360px]:inline">{t('layout.header.menu')}</span>
          </button>
        </div>
      </div>

      <div
        id="mobile-navigation"
        hidden={!mobileOpen}
        className="max-h-[calc(100dvh-var(--header-height)-1px)] overflow-y-auto overscroll-contain border-t border-[var(--color-border)] xl:hidden"
      >
        <div className="mx-auto max-w-6xl px-4 pb-4 sm:px-6 lg:px-8">
          <nav aria-label={t('layout.header.mobileMenu')}>
            {links.map((item) => (
              <NavLink key={item.to} to={item.to} className={mobileLinkClass} onClick={closeMenu}>
                {t(item.labelKey)}
              </NavLink>
            ))}
          </nav>
          <div className="mt-2 flex flex-wrap items-center gap-x-2">
            {user ? (
              <button
                type="button"
                className={clsx(utilityClass, 'cursor-pointer')}
                onClick={() => {
                  closeMenu()
                  logout()
                }}
              >
                {t('layout.header.logout')}
              </button>
            ) : (
              <>
                <Link to={ROUTES.login} className={utilityClass} onClick={closeMenu}>
                  {t('layout.header.login')}
                </Link>
                <Link to={ROUTES.register} className={utilityClass} onClick={closeMenu}>
                  {t('layout.header.register')}
                </Link>
              </>
            )}
          </div>
          {contacts.phone ? (
            <a href={`tel:${contacts.phone}`} className={utilityClass}>
              <Icon name="phone" className="size-4 shrink-0" />
              {phoneLabel}
            </a>
          ) : null}
        </div>
      </div>
    </header>
  )
}
