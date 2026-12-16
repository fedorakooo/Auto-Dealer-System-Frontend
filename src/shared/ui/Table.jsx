import clsx from 'clsx'
import { EmptyState } from '@/shared/ui/EmptyState.jsx'
import { t } from '@/shared/i18n/index.js'

/**
 * Generic read-only table. `columns` items: { key, header, render?(row), className? }.
 * Wrapped in a scroll container so wide tables never break the page layout.
 */
export function DataTable({
  columns,
  rows,
  getRowKey,
  caption,
  emptyMessage = t('common.noData'),
  className,
}) {
  if (!rows.length) {
    return <EmptyState title={emptyMessage} className="py-8" />
  }
  return (
    <div
      role="region"
      tabIndex={0}
      aria-label={caption || t('common.table')}
      className={clsx(
        'max-w-full min-w-0 overflow-x-auto border border-[var(--color-border)] bg-[var(--color-surface)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus)]',
        className
      )}
    >
      <table className="w-full min-w-lg text-left text-sm">
        {caption ? <caption className="sr-only">{caption}</caption> : null}
        <thead className="border-b border-[var(--color-border)] bg-[var(--color-surface-subtle)] text-sm text-[var(--color-text-muted)]">
          <tr>
            {columns.map((column) => (
              <th
                key={column.key}
                scope="col"
                className={clsx('px-3 py-2 font-medium wrap-anywhere', column.className)}
              >
                {column.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-[var(--color-border)]">
          {rows.map((row, index) => (
            <tr
              key={getRowKey(row, index)}
              className="hover:bg-[var(--color-surface-subtle)] motion-safe:transition-colors"
            >
              {columns.map((column) => (
                <td
                  key={column.key}
                  className={clsx('px-3 py-2 align-top wrap-anywhere', column.className)}
                >
                  {column.render ? column.render(row) : (row[column.key] ?? '—')}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
