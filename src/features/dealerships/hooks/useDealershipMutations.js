import { useMutation, useQueryClient } from '@tanstack/react-query'
import {
  addDealershipReviewComment,
  createDealershipReview,
  deleteDealershipReview,
  deleteDealershipReviewComment,
  setDealershipReviewVisibility,
  updateDealership,
  updateDealershipReview,
} from '@/features/dealerships/dealershipService.js'
import { QK } from '@/constants/queryKeys.js'

/** Refetches one dealership (with its reviews and photos) and every dealership list. */
export function useRefreshDealership(dealershipId) {
  const queryClient = useQueryClient()
  return () => {
    queryClient.invalidateQueries({ queryKey: QK.dealership(dealershipId) })
    queryClient.invalidateQueries({ queryKey: QK.all.dealerships })
  }
}

/** Runs the caller's handler, then refreshes the dealership caches. */
function thenRefresh(refresh, handler) {
  return (...args) => {
    handler?.(...args)
    refresh()
  }
}

export function useUpdateDealershipMutation(api, dealershipId, { onSuccess } = {}) {
  const refresh = useRefreshDealership(dealershipId)
  return useMutation({
    mutationFn: (body) => updateDealership(api, dealershipId, body),
    onSuccess: thenRefresh(refresh, onSuccess),
  })
}

/**
 * Review moderation and authoring for one dealership.
 * Handlers run before the caches are refreshed: onCreated, onUpdated, onCommented, onDeleted, onDeleteFailed.
 */
export function useDealershipReviewMutations(api, dealershipId, handlers = {}) {
  const refresh = useRefreshDealership(dealershipId)

  const create = useMutation({
    mutationFn: (values) =>
      createDealershipReview(api, dealershipId, {
        rating: values.rating,
        title: values.title.trim() || null,
        comment: values.comment.trim() || null,
      }),
    onSuccess: thenRefresh(refresh, handlers.onCreated),
  })

  const update = useMutation({
    mutationFn: ({ reviewId, values }) =>
      updateDealershipReview(api, dealershipId, reviewId, {
        rating: values.rating,
        title: values.title,
        comment: values.comment,
      }),
    onSuccess: thenRefresh(refresh, handlers.onUpdated),
  })

  const visibility = useMutation({
    mutationFn: (review) =>
      setDealershipReviewVisibility(api, dealershipId, review.id, !review.is_hidden),
    onSuccess: refresh,
  })

  const comment = useMutation({
    mutationFn: ({ reviewId, body }) =>
      addDealershipReviewComment(api, dealershipId, reviewId, body),
    onSuccess: thenRefresh(refresh, handlers.onCommented),
  })

  /** `target` is { type: 'review', reviewId } or { type: 'comment', reviewId, commentId }. */
  const remove = useMutation({
    mutationFn: (target) =>
      target.type === 'review'
        ? deleteDealershipReview(api, dealershipId, target.reviewId)
        : deleteDealershipReviewComment(api, dealershipId, target.reviewId, target.commentId),
    onSuccess: thenRefresh(refresh, handlers.onDeleted),
    onError: handlers.onDeleteFailed,
  })

  return { create, update, visibility, comment, remove }
}
