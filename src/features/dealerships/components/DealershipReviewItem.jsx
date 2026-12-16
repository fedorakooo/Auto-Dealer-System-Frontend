import { useState } from 'react'
import clsx from 'clsx'
import { ReviewForm } from '@/features/dealerships/components/ReviewForm.jsx'
import { formatDate } from '@/lib/format.js'
import { Badge } from '@/shared/ui/Badge.jsx'
import { Button } from '@/shared/ui/Button.jsx'
import { StarRating } from '@/shared/ui/StarRating.jsx'
import { Textarea } from '@/shared/ui/Textarea.jsx'
import { t } from '@/shared/i18n/index.js'

function ReviewComments({ review, dealershipName, currentUserId, canManage, onDelete }) {
  if (!review.comments.length) return null
  return (
    <ul className="m-0 mt-4 list-none space-y-3 border-l-2 border-[var(--color-border)] p-0 pl-4">
      {review.comments.map((comment) => (
        <li
          key={comment.id}
          className={clsx(
            'min-w-0 p-3 text-sm wrap-anywhere',
            comment.is_official
              ? 'bg-[var(--color-info-subtle)]'
              : 'bg-[var(--color-surface-subtle)]'
          )}
        >
          <div className="mb-1 flex flex-wrap items-center gap-2">
            <span className="font-medium text-[var(--color-text)]">
              {comment.is_official ? dealershipName : comment.author_name}
            </span>
            {comment.is_official ? (
              <Badge tone="info">{t('dealerships.reviews.officialReply')}</Badge>
            ) : null}
            <span className="text-xs text-[var(--color-text-muted)]">
              {formatDate(comment.created_at)}
            </span>
            {comment.author_user_id === currentUserId || canManage ? (
              <button
                type="button"
                className="ml-auto min-h-8 px-2 text-xs text-[var(--color-text-muted)] hover:text-[var(--color-danger)] focus-visible:outline-2 focus-visible:outline-[var(--color-focus)]"
                onClick={() =>
                  onDelete({ type: 'comment', reviewId: review.id, commentId: comment.id })
                }
              >
                {t('dealerships.reviews.delete')}
              </button>
            ) : null}
          </div>
          <p className="mb-0 whitespace-pre-line">{comment.body}</p>
        </li>
      ))}
    </ul>
  )
}

/** Reply box under a review; mounted only while open, so every opening starts empty. */
function ReplyForm({ reviewId, asDealership, submitting, onSubmit, onCancel }) {
  const [text, setText] = useState('')
  return (
    <form
      className="mt-4 space-y-3"
      onSubmit={(event) => {
        event.preventDefault()
        if (text.trim()) onSubmit(text.trim())
      }}
    >
      <Textarea
        id={`reply-${reviewId}`}
        label={
          asDealership
            ? t('dealerships.reviews.replyAsDealership')
            : t('dealerships.reviews.yourComment')
        }
        rows={3}
        maxLength={2000}
        value={text}
        onChange={(event) => setText(event.target.value)}
      />
      <div className="flex flex-wrap gap-3">
        <Button type="submit" size="sm" loading={submitting} disabled={!text.trim()}>
          {t('dealerships.reviews.send')}
        </Button>
        <Button type="button" size="sm" variant="secondary" onClick={onCancel}>
          {t('dealerships.reviews.cancel')}
        </Button>
      </div>
    </form>
  )
}

/**
 * One review thread: the review (or its edit form), comments, reply box and actions.
 * `onDelete` receives { type: 'review' | 'comment', reviewId, commentId? } for confirmation upstream.
 */
export function DealershipReviewItem({
  review,
  dealershipName,
  currentUserId,
  isOwn,
  canManage,
  canDelete,
  editing,
  editSubmitting,
  editError,
  onEdit,
  onSubmitEdit,
  onCancelEdit,
  replying,
  replySubmitting,
  onReply,
  onSubmitReply,
  onCancelReply,
  visibilityPending,
  onToggleVisibility,
  onDelete,
}) {
  const asDealership = canManage && !isOwn
  return (
    <li
      className={clsx(
        'min-w-0 border p-3 wrap-anywhere sm:p-5',
        review.is_hidden
          ? 'border-dashed border-[var(--color-border-strong)] bg-[var(--color-surface-subtle)]'
          : 'border-[var(--color-border)] bg-[var(--color-surface)]'
      )}
    >
      {editing ? (
        <ReviewForm
          idPrefix="dealership-review-edit"
          initial={review}
          submitting={editSubmitting}
          error={editError}
          onSubmit={onSubmitEdit}
          onCancel={onCancelEdit}
        />
      ) : (
        <>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <StarRating value={review.rating} />
            <span className="text-sm font-medium text-[var(--color-text)]">
              {review.author_name || t('dealerships.reviews.anonymous')}
            </span>
            <span className="text-xs text-[var(--color-text-muted)]">
              {formatDate(review.created_at)}
            </span>
            {review.is_verified_customer ? (
              <Badge tone="success">{t('dealerships.reviews.verified')}</Badge>
            ) : null}
            {isOwn ? <Badge tone="info">{t('dealerships.reviews.own')}</Badge> : null}
            {review.is_hidden ? (
              <Badge tone="warning">{t('dealerships.reviews.hidden')}</Badge>
            ) : null}
          </div>
          {review.title ? (
            <p className="mt-3 mb-0 font-semibold text-[var(--color-text)]">{review.title}</p>
          ) : null}
          {review.comment ? (
            <p className="mt-1 mb-0 text-sm whitespace-pre-line">{review.comment}</p>
          ) : null}
        </>
      )}

      <ReviewComments
        review={review}
        dealershipName={dealershipName}
        currentUserId={currentUserId}
        canManage={canManage}
        onDelete={onDelete}
      />

      {replying ? (
        <ReplyForm
          reviewId={review.id}
          asDealership={asDealership}
          submitting={replySubmitting}
          onSubmit={onSubmitReply}
          onCancel={onCancelReply}
        />
      ) : null}

      {!editing && !replying ? (
        <div className="mt-4 flex flex-wrap gap-2">
          {isOwn || canManage ? (
            <Button size="sm" variant="secondary" onClick={onReply}>
              {asDealership ? t('dealerships.reviews.reply') : t('dealerships.reviews.comment')}
            </Button>
          ) : null}
          {isOwn ? (
            <Button size="sm" variant="ghost" onClick={onEdit}>
              {t('dealerships.reviews.edit')}
            </Button>
          ) : null}
          {canManage ? (
            <Button
              size="sm"
              variant="ghost"
              loading={visibilityPending}
              onClick={onToggleVisibility}
            >
              {review.is_hidden ? t('dealerships.reviews.show') : t('dealerships.reviews.hide')}
            </Button>
          ) : null}
          {canDelete ? (
            <Button
              size="sm"
              variant="ghost"
              onClick={() => onDelete({ type: 'review', reviewId: review.id })}
            >
              {t('dealerships.reviews.delete')}
            </Button>
          ) : null}
        </div>
      ) : null}
    </li>
  )
}
