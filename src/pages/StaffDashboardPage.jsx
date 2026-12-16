import { useQueries } from '@tanstack/react-query'
import { Link } from 'react-router-dom'
import { useAuth } from '@/features/auth/hooks/useAuth.js'
import { fetchOperationList } from '@/features/operations/operationsService.js'
import { ROUTES } from '@/constants/routes.js'
import { endpoints } from '@/services/api/endpoints.js'
import { QK } from '@/constants/queryKeys.js'
import { t } from '@/shared/i18n/index.js'
import { Icon } from '@/shared/ui/Icon.jsx'
import { PageHeader } from '@/shared/ui/PageHeader.jsx'
import { Panel } from '@/shared/ui/Panel.jsx'
import { Skeleton } from '@/shared/ui/Skeleton.jsx'

const SOURCES = [
  { labelKey: 'vehicles', path: endpoints.vehicles, route: ROUTES.staffCatalog, icon: 'car' },
  { labelKey: 'orders', path: endpoints.orders, route: ROUTES.staffOrders, icon: 'receipt' },
  {
    labelKey: 'testDrives',
    path: endpoints.testDrives,
    route: ROUTES.staffOperations,
    icon: 'gauge',
  },
  {
    labelKey: 'appointments',
    path: endpoints.serviceAppointments,
    route: ROUTES.staffOperations,
    icon: 'wrench',
  },
]

const SHORTCUTS = [
  {
    to: ROUTES.staffOperations,
    icon: 'wrench',
    key: 'operations',
  },
  {
    to: ROUTES.staffInventory,
    icon: 'box',
    key: 'inventory',
  },
  {
    to: ROUTES.staffUsers,
    icon: 'users',
    key: 'users',
  },
]

function resolveCount(data) {
  if (Array.isArray(data)) return data.length
  return data?.total ?? data?.count ?? '—'
}

export function StaffDashboardPage() {
  const { api } = useAuth()
  const queries = useQueries({
    queries: SOURCES.map((source) => ({
      queryKey: QK.staffCount(source.path),
      queryFn: () => fetchOperationList(api, source.path, { limit: 1 }),
    })),
  })

  return (
    <div>
      <PageHeader title={t('staff.dashboard.title')} />

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {SOURCES.map((source, index) => {
          const query = queries[index]
          return (
            <Link
              key={source.path}
              to={source.route}
              className="flex min-w-0 flex-col justify-between gap-3 border border-[var(--color-border)] bg-[var(--color-surface)] p-3 hover:border-[var(--color-border-strong)] hover:bg-[var(--color-surface-subtle)] motion-safe:transition-colors sm:p-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="min-w-0 text-sm font-medium wrap-anywhere text-[var(--color-text-muted)]">
                  {t(`staff.dashboard.sources.${source.labelKey}`)}
                </span>
                <Icon
                  name={source.icon}
                  className="size-4 shrink-0 text-[var(--color-text-muted)]"
                />
              </div>
              {query.isLoading ? (
                <Skeleton className="h-9 w-16" />
              ) : (
                <strong className="text-2xl font-semibold tracking-tight wrap-anywhere text-[var(--color-text)] tabular-nums sm:text-3xl">
                  {query.isError ? '—' : resolveCount(query.data)}
                </strong>
              )}
            </Link>
          )
        })}
      </div>

      <Panel title={t('staff.dashboard.shortcutsTitle')} className="mt-5" padded={false}>
        <ul className="m-0 grid list-none divide-y divide-[var(--color-border)] p-0 lg:grid-cols-3 lg:divide-x lg:divide-y-0">
          {SHORTCUTS.map((shortcut) => (
            <li key={shortcut.to}>
              <Link
                to={shortcut.to}
                className="flex h-full gap-3 p-4 hover:bg-[var(--color-surface-subtle)] focus-visible:-outline-offset-2 motion-safe:transition-colors"
              >
                <Icon name={shortcut.icon} className="mt-0.5 shrink-0 text-[var(--color-accent)]" />
                <span className="min-w-0 wrap-anywhere">
                  <span className="block font-semibold text-[var(--color-text)]">
                    {t(`staff.dashboard.shortcuts.${shortcut.key}.title`)}
                  </span>
                  <span className="mt-1 block text-sm text-[var(--color-text-muted)]">
                    {t(`staff.dashboard.shortcuts.${shortcut.key}.text`)}
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Panel>
    </div>
  )
}
