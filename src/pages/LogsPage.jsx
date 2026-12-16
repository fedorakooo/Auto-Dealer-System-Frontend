import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { z } from 'zod'
import { useAuth } from '@/features/auth/hooks/useAuth.js'
import { LOG_EVENT_TYPES, fetchLogs } from '@/features/logs/logService.js'
import { LogReportsSection } from '@/features/logs/LogReportsSection.jsx'
import { parseApiError } from '@/services/api'
import { QK } from '@/constants/queryKeys.js'
import { formatDateTime } from '@/lib/format.js'
import { t } from '@/shared/i18n/index.js'
import { Badge } from '@/shared/ui/Badge.jsx'
import { Button } from '@/shared/ui/Button.jsx'
import { ErrorFallback } from '@/shared/ui/ErrorFallback.jsx'
import { Input } from '@/shared/ui/Input.jsx'
import { PageHeader } from '@/shared/ui/PageHeader.jsx'
import { Panel } from '@/shared/ui/Panel.jsx'
import { Select } from '@/shared/ui/Select.jsx'
import { Skeleton } from '@/shared/ui/Skeleton.jsx'
import { DataTable } from '@/shared/ui/Table.jsx'

const DEFAULT_LIMIT = 50
const MAX_LIMIT = 1000

const logListSchema = z.array(z.record(z.string(), z.unknown()))

const EVENT_TONES = { USER_ACTION: 'info', DB_QUERY: 'neutral', ERROR: 'danger' }

const EMPTY_FILTERS = {
  start_time: undefined,
  end_time: undefined,
  user_id: undefined,
  event_type: undefined,
  limit: DEFAULT_LIMIT,
  skip: 0,
}

function toIsoFromLocal(localDatetime) {
  if (!localDatetime) return undefined
  const date = new Date(localDatetime)
  return Number.isNaN(date.getTime()) ? undefined : date.toISOString()
}

function describeAction(row) {
  if (row.action != null) return String(row.action)
  if (row.query != null) {
    const text = String(row.query)
    return text.length > 120 ? `${text.slice(0, 120)}…` : text
  }
  return '—'
}

function buildColumns() {
  return [
    {
      key: 'timestamp',
      header: t('staff.logs.columns.time'),
      className: 'whitespace-nowrap',
      render: (row) => (row.timestamp ? formatDateTime(String(row.timestamp)) : '—'),
    },
    {
      key: 'event_type',
      header: t('staff.logs.columns.eventType'),
      render: (row) =>
        row.event_type ? (
          <Badge tone={EVENT_TONES[row.event_type] ?? 'neutral'}>{String(row.event_type)}</Badge>
        ) : (
          '—'
        ),
    },
    {
      key: 'user_id',
      header: t('staff.logs.columns.user'),
      className: 'font-mono text-xs wrap-anywhere',
      render: (row) => (row.user_id != null ? String(row.user_id) : '—'),
    },
    {
      key: 'action',
      header: t('staff.logs.columns.action'),
      render: describeAction,
    },
  ]
}

export function LogsPage() {
  const { api } = useAuth()
  const [startLocal, setStartLocal] = useState('')
  const [endLocal, setEndLocal] = useState('')
  const [userId, setUserId] = useState('')
  const [eventType, setEventType] = useState('')
  const [limit, setLimit] = useState(String(DEFAULT_LIMIT))
  const [skip, setSkip] = useState('0')
  const [applied, setApplied] = useState(EMPTY_FILTERS)

  const query = useQuery({
    queryKey: QK.logs(applied),
    queryFn: async () => {
      const raw = await fetchLogs(api, applied)
      return logListSchema.parse(raw)
    },
  })

  function applyFilters(event) {
    event.preventDefault()
    setApplied({
      start_time: toIsoFromLocal(startLocal),
      end_time: toIsoFromLocal(endLocal),
      user_id: userId.trim() || undefined,
      event_type: eventType || undefined,
      limit: Math.min(MAX_LIMIT, Math.max(1, parseInt(limit, 10) || DEFAULT_LIMIT)),
      skip: Math.max(0, parseInt(skip, 10) || 0),
    })
  }

  function clearFilters() {
    setStartLocal('')
    setEndLocal('')
    setUserId('')
    setEventType('')
    setLimit(String(DEFAULT_LIMIT))
    setSkip('0')
    setApplied(EMPTY_FILTERS)
  }

  return (
    <div>
      <PageHeader title={t('staff.logs.title')} />

      <Panel title={t('staff.logs.filters.title')} className="mb-5">
        <form
          onSubmit={applyFilters}
          className="grid items-end gap-3 sm:grid-cols-2 xl:grid-cols-3"
        >
          <Input
            id="log-start"
            className="min-w-0"
            label={t('staff.logs.filters.from')}
            type="datetime-local"
            inputClassName="min-w-0"
            value={startLocal}
            onChange={(event) => setStartLocal(event.target.value)}
          />
          <Input
            id="log-end"
            className="min-w-0"
            label={t('staff.logs.filters.to')}
            type="datetime-local"
            inputClassName="min-w-0"
            value={endLocal}
            onChange={(event) => setEndLocal(event.target.value)}
          />
          <Input
            id="log-user"
            className="min-w-0"
            label={t('staff.logs.filters.userId')}
            value={userId}
            onChange={(event) => setUserId(event.target.value)}
            placeholder="UUID"
          />
          <Select
            id="log-event"
            className="min-w-0"
            label={t('staff.logs.filters.eventType')}
            value={eventType}
            onChange={(event) => setEventType(event.target.value)}
          >
            <option value="">{t('staff.logs.filters.allEvents')}</option>
            {LOG_EVENT_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </Select>
          <Input
            id="log-limit"
            className="min-w-0"
            label={t('staff.logs.filters.limit')}
            type="number"
            min={1}
            max={MAX_LIMIT}
            value={limit}
            onChange={(event) => setLimit(event.target.value)}
          />
          <Input
            id="log-skip"
            className="min-w-0"
            label={t('staff.logs.filters.skip')}
            type="number"
            min={0}
            value={skip}
            onChange={(event) => setSkip(event.target.value)}
          />
          <div className="flex min-w-0 flex-wrap gap-2 sm:col-span-full">
            <Button type="submit">{t('staff.logs.filters.apply')}</Button>
            <Button variant="secondary" onClick={clearFilters}>
              {t('staff.logs.filters.reset')}
            </Button>
          </div>
        </form>
      </Panel>

      {query.isLoading ? <Skeleton className="h-64" /> : null}
      {query.isError ? (
        <ErrorFallback
          message={parseApiError(query.error).message}
          onRetry={() => query.refetch()}
        />
      ) : null}
      {query.isSuccess ? (
        <>
          <p className="mb-3 text-sm" aria-live="polite">
            {t('staff.logs.total')}{' '}
            <strong className="text-[var(--color-text)]">{query.data.length}</strong>
          </p>
          <DataTable
            caption={t('staff.logs.tableCaption')}
            columns={buildColumns()}
            rows={query.data}
            getRowKey={(row, index) => (typeof row._id === 'string' ? row._id : `row-${index}`)}
            emptyMessage={t('staff.logs.empty')}
          />
          <details className="mt-4 min-w-0 border border-[var(--color-border)] bg-[var(--color-surface)]">
            <summary className="cursor-pointer px-3 py-2 text-sm font-medium text-[var(--color-text)] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[var(--color-focus)]">
              {t('staff.logs.rawJson')}
            </summary>
            <pre
              tabIndex={0}
              aria-label={t('staff.logs.rawJson')}
              className="m-0 max-h-[50vh] overflow-auto border-t border-[var(--color-border)] bg-[var(--color-surface-subtle)] p-3 text-xs text-[var(--color-text)] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[var(--color-focus)]"
            >
              {JSON.stringify(query.data, null, 2)}
            </pre>
          </details>
        </>
      ) : null}

      <LogReportsSection />
    </div>
  )
}
