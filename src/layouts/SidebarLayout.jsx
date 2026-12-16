import { useLayoutEffect, useRef } from 'react'
import { NavLink, Outlet, useLocation } from 'react-router-dom'
import clsx from 'clsx'
import { Icon } from '@/shared/ui/Icon.jsx'
import { t } from '@/shared/i18n/index.js'

const itemClass = ({ isActive }) =>
  clsx(
    'flex min-h-11 max-w-[85%] shrink-0 items-center gap-2 border-b-2 px-3 py-2 text-sm font-medium wrap-anywhere focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[var(--color-focus)] motion-safe:transition-colors lg:max-w-none lg:border-b-0 lg:border-l-2',
    isActive
      ? 'border-[var(--color-primary)] bg-[var(--color-surface-subtle)] text-[var(--color-text)]'
      : 'border-transparent text-[var(--color-text-muted)] hover:bg-[var(--color-surface-subtle)] hover:text-[var(--color-text)]'
  )

/** Section shell: sticky navigation rail on desktop, horizontal scroller on mobile. */
export function SidebarLayout({ title, items }) {
  const navRef = useRef(null)
  const { pathname } = useLocation()

  useLayoutEffect(() => {
    const nav = navRef.current
    const current = nav.querySelector('[aria-current="page"]')
    if (!current || nav.scrollWidth <= nav.clientWidth) return

    const navBounds = nav.getBoundingClientRect()
    const linkBounds = current.getBoundingClientRect()
    if (linkBounds.left < navBounds.left || linkBounds.right > navBounds.right) {
      nav.scrollLeft += linkBounds.left - navBounds.left
    }
  }, [pathname])

  return (
    <div className="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-[14rem_minmax(0,1fr)] lg:items-start lg:gap-8">
      <aside className="min-w-0 lg:sticky lg:top-24">
        <nav
          ref={navRef}
          className="flex min-w-0 gap-1 overflow-x-auto border-b border-[var(--color-border)] lg:flex-col lg:overflow-visible lg:border-b-0"
          aria-label={title}
        >
          {items.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.end} className={itemClass}>
              <Icon name={item.icon} className="h-4 w-4" />
              <span className="min-w-0">{t(item.labelKey)}</span>
            </NavLink>
          ))}
        </nav>
      </aside>
      <div className="min-w-0">
        <Outlet />
      </div>
    </div>
  )
}
