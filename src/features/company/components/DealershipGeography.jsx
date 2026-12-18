import { Link } from 'react-router-dom'
import { ROUTES } from '@/constants/routes.js'
import { Skeleton } from '@/shared/ui/Skeleton.jsx'
import { t } from '@/shared/i18n/index.js'

/** Countries with their cities (dealership count each), every city linking to the filtered list. */
export function DealershipGeography({ groups, loading }) {
  return (
    <section aria-labelledby="company-geography">
      <h2 id="company-geography" className="m-0 text-2xl font-normal tracking-tight sm:text-3xl">
        {t('company.geography')}
      </h2>
      {loading ? <Skeleton className="mt-8 h-40" /> : null}
      <div className="mt-8 space-y-8">
        {groups.map((group) => (
          <div key={group.country} className="border-t border-[var(--color-border-strong)] pt-5">
            <h3 className="mt-0 mb-5 text-base font-normal">{group.country}</h3>
            <ul className="m-0 grid list-none grid-cols-1 gap-x-8 p-0 sm:grid-cols-2">
              {group.cities.map((city) => (
                <li key={city.id}>
                  <Link
                    to={ROUTES.dealershipsInCity(city.id)}
                    className="group flex min-h-12 items-center justify-between gap-4 border-b border-[var(--color-border)] py-3 text-sm wrap-anywhere text-[var(--color-text)] no-underline transition-colors hover:text-[var(--color-accent-strong)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus)]"
                  >
                    <span className="group-hover:underline">{city.name}</span>
                    <span className="text-sm text-[var(--color-text-muted)]">{city.count}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
