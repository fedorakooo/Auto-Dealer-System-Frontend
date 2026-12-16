import { Button } from '@/shared/ui/Button.jsx'
import { Icon } from '@/shared/ui/Icon.jsx'
import { t } from '@/shared/i18n/index.js'

export function Pagination({ page, totalPages, onPageChange }) {
  if (totalPages <= 1) return null
  return (
    <nav
      className="mt-8 grid grid-cols-2 items-center gap-2 border-t border-[var(--color-border)] pt-4 sm:flex sm:justify-between sm:gap-4"
      aria-label={t('common.pagination.label')}
    >
      <Button
        variant="secondary"
        size="sm"
        className="min-h-11 min-w-0 wrap-anywhere"
        disabled={page <= 1}
        onClick={() => onPageChange(page - 1)}
      >
        <Icon name="chevronLeft" className="h-4 w-4" />
        {t('common.pagination.prev')}
      </Button>
      <span
        className="order-first col-span-2 text-center text-sm wrap-anywhere text-[var(--color-text-muted)] sm:order-none"
        aria-live="polite"
      >
        {t('common.pagination.page')} <strong className="text-[var(--color-text)]">{page}</strong>{' '}
        {t('common.pagination.of', { total: totalPages })}
      </span>
      <Button
        variant="secondary"
        size="sm"
        className="min-h-11 min-w-0 wrap-anywhere"
        disabled={page >= totalPages}
        onClick={() => onPageChange(page + 1)}
      >
        {t('common.pagination.next')}
        <Icon name="chevronRight" className="h-4 w-4" />
      </Button>
    </nav>
  )
}
