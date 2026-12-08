import { Link } from 'react-router-dom'
import { ROUTES } from '@/constants/routes.js'
import { Panel } from '@/shared/ui/Panel.jsx'
import { Skeleton } from '@/shared/ui/Skeleton.jsx'
import { t } from '@/shared/i18n/index.js'

/** Countries with their cities (dealership count each), every city linking to the filtered list. */
export function DealershipGeography({ groups, loading }) {
  return (
    <section aria-labelledby="company-geography">
      <h2 id="company-geography" className="mb-4 text-lg">
        {t('company.geography')}
      </h2>
      {loading ? <Skeleton className="h-40" /> : null}
      <div className="space-y-6">
        {groups.map((group) => (
          <Panel key={group.country} title={group.country}>
            <ul className="m-0 flex list-none flex-wrap gap-3 p-0">
              {group.cities.map((city) => (
                <li key={city.id}>
                  <Link
                    to={ROUTES.dealershipsInCity(city.id)}
                    className="inline-flex items-center gap-2 rounded-full border border-[var(--color-border)] px-4 py-2 text-sm font-medium text-[var(--color-text)] transition hover:border-[var(--color-accent)] hover:text-[var(--color-accent-strong)]"
                  >
                    {city.name}
                    <span className="rounded-full bg-[var(--color-surface-subtle)] px-2 text-xs text-[var(--color-text-muted)]">
                      {city.count}
                    </span>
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
