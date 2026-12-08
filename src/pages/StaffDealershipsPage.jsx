import { Link, useSearchParams } from 'react-router-dom'
import clsx from 'clsx'
import { useAuth } from '@/features/auth/hooks/useAuth.js'
import { useManagedDealershipsQuery } from '@/features/dealerships/hooks/useDealershipQueries.js'
import { DealershipInfoForm } from '@/features/dealerships/components/DealershipInfoForm.jsx'
import { DealershipPhotoManager } from '@/features/dealerships/components/DealershipPhotoManager.jsx'
import { DealershipReviews } from '@/features/dealerships/components/DealershipReviews.jsx'
import { parseApiError } from '@/services/api'
import { ROUTES } from '@/constants/routes.js'
import { USER_ROLES } from '@/constants/roles.js'
import { t } from '@/shared/i18n/index.js'
import { EmptyState } from '@/shared/ui/EmptyState.jsx'
import { ErrorFallback } from '@/shared/ui/ErrorFallback.jsx'
import { PageHeader } from '@/shared/ui/PageHeader.jsx'
import { Panel } from '@/shared/ui/Panel.jsx'
import { Select } from '@/shared/ui/Select.jsx'
import { Spinner } from '@/shared/ui/Spinner.jsx'
import { useFeature } from '@/features/brand/brandContext.js'

const TABS = [{ id: 'info' }, { id: 'photos' }, { id: 'reviews' }]

export function StaffDealershipsPage() {
  const { api, user } = useAuth()
  const reviewsEnabled = useFeature('reviews')
  const [params, setParams] = useSearchParams()
  const managedQuery = useManagedDealershipsQuery(api, user)

  const dealerships = managedQuery.data ?? []
  const requestedId = Number(params.get('dealership')) || null
  const dealership =
    dealerships.find((item) => item.id === requestedId) ??
    (dealerships.length === 1 ? dealerships[0] : null)
  const tab = TABS.some((item) => item.id === params.get('tab')) ? params.get('tab') : 'info'

  const update = (changes) => {
    const next = new URLSearchParams(params)
    for (const [key, value] of Object.entries(changes)) {
      if (value) next.set(key, value)
      else next.delete(key)
    }
    setParams(next, { replace: true })
  }

  return (
    <div>
      <PageHeader
        kicker={t('staff.dealerships.kicker')}
        title={t('staff.dealerships.title')}
        subtitle={
          user?.role === USER_ROLES.admin
            ? t('staff.dealerships.subtitleAdmin')
            : t('staff.dealerships.subtitleStaff')
        }
      />

      {managedQuery.isLoading ? <Spinner /> : null}
      {managedQuery.isError ? (
        <ErrorFallback
          message={parseApiError(managedQuery.error).message}
          onRetry={() => managedQuery.refetch()}
        />
      ) : null}
      {managedQuery.isSuccess && !dealerships.length ? (
        <EmptyState
          icon="building"
          title={t('staff.dealerships.emptyTitle')}
          description={t('staff.dealerships.emptyDescription')}
        />
      ) : null}

      {dealerships.length > 1 ? (
        <Panel title={t('staff.dealerships.selectTitle')} className="mb-6">
          <Select
            id="staff-dealership"
            label={t('staff.dealerships.selectLabel')}
            value={dealership?.id ?? ''}
            onChange={(event) => update({ dealership: event.target.value })}
          >
            <option value="">{t('staff.dealerships.selectPlaceholder')}</option>
            {dealerships.map((item) => (
              <option key={item.id} value={item.id}>
                {item.name}
              </option>
            ))}
          </Select>
        </Panel>
      ) : null}

      {dealership ? (
        <>
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div
              role="tablist"
              aria-label={t('staff.dealerships.tabsLabel')}
              className="inline-flex gap-1 rounded-lg bg-[var(--color-surface-subtle)] p-1"
            >
              {TABS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  id={`dealership-tab-${item.id}`}
                  aria-selected={tab === item.id}
                  aria-controls="dealership-tabpanel"
                  onClick={() => update({ tab: item.id === 'info' ? null : item.id })}
                  className={clsx(
                    'rounded-md px-3 py-1.5 text-sm font-medium transition',
                    tab === item.id
                      ? 'bg-[var(--color-surface)] text-[var(--color-text)] shadow-sm'
                      : 'text-[var(--color-text-muted)] hover:text-[var(--color-text)]'
                  )}
                >
                  {t(`staff.dealerships.tabs.${item.id}`)}
                </button>
              ))}
            </div>
            <Link to={ROUTES.dealershipDetail(dealership.id)} className="link text-sm">
              {t('staff.dealerships.openPage')}
            </Link>
          </div>
          <Panel title={dealership.name}>
            <div role="tabpanel" id="dealership-tabpanel" aria-labelledby={`dealership-tab-${tab}`}>
              {tab === 'info' ? (
                <DealershipInfoForm key={dealership.id} dealership={dealership} />
              ) : null}
              {tab === 'photos' ? (
                <DealershipPhotoManager key={dealership.id} dealership={dealership} />
              ) : null}
              {tab === 'reviews' && reviewsEnabled ? (
                <DealershipReviews
                  key={dealership.id}
                  dealership={dealership}
                  canManage
                  staffMode
                />
              ) : null}
            </div>
          </Panel>
        </>
      ) : null}
    </div>
  )
}
