import { useMemo, useState } from 'react'
import clsx from 'clsx'
import { parseApiError } from '@/services/api'
import { t } from '@/shared/i18n/index.js'
import { Alert } from '@/shared/ui/Alert.jsx'
import { Badge } from '@/shared/ui/Badge.jsx'
import { Input } from '@/shared/ui/Input.jsx'
import { Panel } from '@/shared/ui/Panel.jsx'
import { Skeleton } from '@/shared/ui/Skeleton.jsx'

/** Searchable model picker of the staff catalog, with the in-stock count of each model. */
export function StaffModelList({ query, selectedId, onSelect }) {
  const [search, setSearch] = useState('')

  const models = useMemo(() => {
    const all = query.data?.models ?? []
    const needle = search.trim().toLowerCase()
    return needle ? all.filter((model) => model.name.toLowerCase().includes(needle)) : all
  }, [query.data, search])

  return (
    <Panel title={t('staff.catalog.models')} padded={false}>
      <div className="px-4 pt-4">
        <Input
          id="catalog-model-search"
          className="min-w-0"
          label={t('staff.catalog.modelSearch')}
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
      </div>
      {query.isLoading ? <Skeleton className="m-4 h-40" /> : null}
      {query.isError ? (
        <div className="px-4 pb-4">
          <Alert variant="danger">{parseApiError(query.error).message}</Alert>
        </div>
      ) : null}
      <ul
        className="m-0 max-h-[24rem] list-none divide-y divide-[var(--color-border)] overflow-y-auto p-2 lg:max-h-[32rem]"
        aria-label={t('staff.catalog.models')}
      >
        {models.map((item) => (
          <li key={item.id}>
            <button
              type="button"
              aria-current={item.id === selectedId ? 'true' : undefined}
              onClick={() => onSelect(item.id)}
              className={clsx(
                'flex min-h-11 w-full cursor-pointer items-center justify-between gap-2 border-l-2 border-transparent px-3 py-2 text-left text-sm focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[var(--color-focus)] motion-safe:transition-colors',
                item.id === selectedId
                  ? 'border-l-[var(--color-primary)] bg-[var(--color-surface-subtle)] font-semibold text-[var(--color-text)]'
                  : 'text-[var(--color-text)] hover:bg-[var(--color-surface-subtle)]'
              )}
            >
              <span className="min-w-0 wrap-anywhere">{item.name}</span>
              <Badge
                className="shrink-0 tabular-nums"
                tone={item.vehicles_in_stock ? 'info' : 'neutral'}
              >
                {item.vehicles_in_stock}
              </Badge>
            </button>
          </li>
        ))}
      </ul>
    </Panel>
  )
}
