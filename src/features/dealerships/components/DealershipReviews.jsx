import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useAuth } from '@/features/auth/hooks/useAuth.js'
import { useCustomerRecord } from '@/features/customers/hooks/useCustomerRecord.js'
import { useDealershipReviewsQuery } from '@/features/dealerships/hooks/useDealershipQueries.js'
import { useDealershipReviewMutations } from '@/features/dealerships/hooks/useDealershipMutations.js'
import { hasOfficialReply } from '@/features/dealerships/dealershipUtils.js'
import { DealershipReviewItem } from '@/features/dealerships/components/DealershipReviewItem.jsx'
import { RatingSummary } from '@/features/dealerships/components/RatingSummary.jsx'
import { ReviewForm } from '@/features/dealerships/components/ReviewForm.jsx'
import { parseApiError } from '@/services/api'
import { ROUTES } from '@/constants/routes.js'
import { USER_ROLES } from '@/constants/roles.js'
import { Alert } from '@/shared/ui/Alert.jsx'
import { ConfirmDialog } from '@/shared/ui/ConfirmDialog.jsx'
import { EmptyState } from '@/shared/ui/EmptyState.jsx'
import { Pagination } from '@/shared/ui/Pagination.jsx'
import { Skeleton } from '@/shared/ui/Skeleton.jsx'
import { t } from '@/shared/i18n/index.js'

const PAGE_SIZE = 10

/**
 * Reviews of one dealership: rating summary, the customer's own review form and the threads.
 * `canManage` (admin or an employee of this dealership) adds hidden reviews, official replies and moderation;
 * `staffMode` adds the "without a reply" filter used on the staff page.
 */
export function DealershipReviews({ dealership, canManage = false, staffMode = false }) {
  const { api, user, isAuthenticated } = useAuth()
  const { data: customer } = useCustomerRecord()
  const location = useLocation()

  const [page, setPage] = useState(1)
  const [onlyUnanswered, setOnlyUnanswered] = useState(false)
  const [editing, setEditing] = useState(false)
  const [replyTo, setReplyTo] = useState(null)
  const [confirm, setConfirm] = useState(null)

  const params = { page, limit: PAGE_SIZE, ...(canManage ? { include_hidden: true } : {}) }
  const query = useDealershipReviewsQuery(api, dealership.id, params)
  const { create, update, visibility, comment, remove } = useDealershipReviewMutations(
    api,
    dealership.id,
    {
      onCreated: () => setPage(1),
      onUpdated: () => setEditing(false),
      onCommented: () => setReplyTo(null),
      onDeleted: () => setConfirm(null),
      onDeleteFailed: () => setConfirm(null),
    }
  )

  const isCustomer = user?.role === USER_ROLES.customer
  const isAdmin = user?.role === USER_ROLES.admin
  const reviews = query.data?.reviews ?? []
  const ownReview = customer ? reviews.find((review) => review.customer_id === customer.id) : null
  const visibleReviews = onlyUnanswered
    ? reviews.filter((review) => !hasOfficialReply(review))
    : reviews
  const totalPages = Math.max(1, Math.ceil((query.data?.total ?? 0) / PAGE_SIZE))
  const actionError = visibility.error || remove.error || comment.error || null

  const openReply = (reviewId) => {
    comment.reset()
    setReplyTo(reviewId)
  }

  const startEdit = () => {
    update.reset()
    setEditing(true)
  }

  return (
    <div className="space-y-6">
      {query.isLoading ? <Skeleton className="h-28" /> : null}
      {query.isError ? <Alert variant="danger">{parseApiError(query.error).message}</Alert> : null}
      {query.data ? <RatingSummary summary={query.data.summary} /> : null}

      {!canManage && query.isSuccess && page === 1 && !ownReview ? (
        <div className="min-w-0 border border-[var(--color-border)] bg-[var(--color-surface-subtle)] p-4 wrap-anywhere sm:p-5">
          {isCustomer && customer ? (
            <>
              <h3 className="mb-4 text-base font-semibold">{t('dealerships.reviews.rateTitle')}</h3>
              <ReviewForm
                idPrefix="dealership-review"
                submitting={create.isPending}
                error={create.isError ? parseApiError(create.error).message : null}
                onSubmit={(values) => create.mutate(values)}
              />
            </>
          ) : !isAuthenticated ? (
            <p className="mb-0 text-sm">
              <Link to={ROUTES.login} state={{ from: location }} className="link">
                {t('dealerships.reviews.signIn')}
              </Link>{' '}
              {t('dealerships.reviews.signInHint')}
            </p>
          ) : (
            <p className="mb-0 text-sm text-[var(--color-text-muted)]">
              {t('dealerships.reviews.customersOnly')}
            </p>
          )}
        </div>
      ) : null}

      {staffMode ? (
        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={onlyUnanswered}
            onChange={(event) => setOnlyUnanswered(event.target.checked)}
          />
          {t('dealerships.reviews.onlyUnanswered')}
        </label>
      ) : null}

      {actionError ? <Alert variant="danger">{parseApiError(actionError).message}</Alert> : null}

      {query.isSuccess && !visibleReviews.length ? (
        <EmptyState
          icon="star"
          title={
            onlyUnanswered
              ? t('dealerships.reviews.allAnswered')
              : t('dealerships.reviews.emptyTitle')
          }
          description={onlyUnanswered ? undefined : t('dealerships.reviews.emptyDescription')}
        />
      ) : null}

      {visibleReviews.length ? (
        <ul className="m-0 list-none space-y-4 p-0">
          {visibleReviews.map((review) => {
            const isOwn = ownReview?.id === review.id
            return (
              <DealershipReviewItem
                key={review.id}
                review={review}
                dealershipName={dealership.name}
                currentUserId={user?.id}
                isOwn={isOwn}
                canManage={canManage}
                canDelete={isOwn || isAdmin}
                editing={isOwn && editing}
                editSubmitting={update.isPending}
                editError={update.isError ? parseApiError(update.error).message : null}
                onEdit={startEdit}
                onSubmitEdit={(values) => update.mutate({ reviewId: review.id, values })}
                onCancelEdit={() => setEditing(false)}
                replying={replyTo === review.id}
                replySubmitting={comment.isPending}
                onReply={() => openReply(review.id)}
                onSubmitReply={(body) => comment.mutate({ reviewId: review.id, body })}
                onCancelReply={() => setReplyTo(null)}
                visibilityPending={visibility.isPending && visibility.variables?.id === review.id}
                onToggleVisibility={() => visibility.mutate(review)}
                onDelete={setConfirm}
              />
            )
          })}
        </ul>
      ) : null}

      <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />

      <ConfirmDialog
        open={confirm !== null}
        title={confirm ? t(`dealerships.reviews.confirm.${confirm.type}.title`) : ''}
        description={confirm ? t(`dealerships.reviews.confirm.${confirm.type}.description`) : ''}
        confirmLabel={t('dealerships.reviews.delete')}
        destructive
        loading={remove.isPending}
        onConfirm={() => remove.mutate(confirm)}
        onCancel={() => setConfirm(null)}
      />
    </div>
  )
}
