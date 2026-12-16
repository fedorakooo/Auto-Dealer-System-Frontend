import { Link } from 'react-router-dom'
import { ROUTES } from '@/constants/routes.js'
import { Panel } from '@/shared/ui/Panel.jsx'
import { Skeleton } from '@/shared/ui/Skeleton.jsx'
import { t } from '@/shared/i18n/index.js'

/** Countries with their cities (dealership count each), every city linking to the filtered list. */
export function DealershipGeography({ groups, loading }) {
  return (
    <section aria-labelledby="company-geography">
      <h2 id="company-geography" className="mb-4 text-xl font-medium tracking-tight">
        {t('company.geography')}
      </h2>
      {loading ? <Skeleton className="h-40" /> : null}
      <div className="space-y-3">
        {groups.map((group) => (
          <Panel key={group.country} title={group.country}>
            <ul className="m-0 flex list-none flex-wrap gap-3 p-0">
              {group.cities.map((city) => (
                <li key={city.id}>
                  <Link
                    to={ROUTES.dealershipsInCity(city.id)}
                    className="inline-flex min-h-11 flex-wrap items-center gap-2 border border-[var(--color-border)] px-3 py-2 text-sm font-medium wrap-anywhere text-[var(--color-text)] hover:border-[var(--color-control-border)] hover:bg-[var(--color-surface-subtle)]"
                  >
                    {city.name}
                    <span className="text-xs text-[var(--color-text-muted)]">{city.count}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </Panel>
        ))}
      </div>
    </section>
  )
}
