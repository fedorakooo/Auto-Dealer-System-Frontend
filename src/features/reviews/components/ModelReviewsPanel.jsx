import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useAuth } from '@/features/auth/hooks/useAuth.js'
import { useCustomerRecord } from '@/features/customers/hooks/useCustomerRecord.js'
import { createReview } from '@/features/reviews/reviewService.js'
import { useReviewsByModelQuery } from '@/features/reviews/hooks/useReviewsByModelQuery.js'
import { modelReviewFormSchema } from '@/features/reviews/schemas.js'
import { parseApiError } from '@/services/api'
import { USER_ROLES } from '@/constants/roles.js'
import { QK } from '@/constants/queryKeys.js'
import { Alert } from '@/shared/ui/Alert.jsx'
import { Button } from '@/shared/ui/Button.jsx'
import { EmptyState } from '@/shared/ui/EmptyState.jsx'
import { Panel } from '@/shared/ui/Panel.jsx'
import { Select } from '@/shared/ui/Select.jsx'
import { Skeleton } from '@/shared/ui/Skeleton.jsx'
import { StarRating } from '@/shared/ui/StarRating.jsx'
import { Textarea } from '@/shared/ui/Textarea.jsx'
import { t } from '@/shared/i18n/index.js'

/** Reviews of a car model with the review form for signed-in customers. */
export function ModelReviewsPanel({ modelId }) {
  const { api, user } = useAuth()
  const { data: customer } = useCustomerRecord()
  const queryClient = useQueryClient()
  const reviewsQuery = useReviewsByModelQuery(api, modelId)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({ resolver: zodResolver(modelReviewFormSchema), defaultValues: { rating: 5 } })

  const reviewMutation = useMutation({
    mutationFn: async (values) => {
      if (!customer) throw new Error(t('catalog.modelDetail.noCustomer'))
      await createReview(api, {
        customer_id: customer.id,
        model_id: modelId,
        rating: values.rating,
        title: values.title || undefined,
        comment: values.comment || undefined,
      })
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QK.reviewsByModel(modelId) })
      reset()
    },
  })

  const canReview = user?.role === USER_ROLES.customer && customer
  const reviews = reviewsQuery.data?.reviews ?? []

  return (
    <Panel
      title={
        reviews.length
          ? t('catalog.modelDetail.reviewsWithCount', { count: reviews.length })
          : t('catalog.modelDetail.reviews')
      }
    >
      {reviewsQuery.isLoading ? <Skeleton className="h-24" /> : null}
      {reviewsQuery.isSuccess && !reviews.length ? (
        <EmptyState
          icon="star"
          title={t('catalog.modelDetail.noReviewsTitle')}
          description={t('catalog.modelDetail.noReviewsDescription')}
        />
      ) : null}
      {reviews.length ? (
        <ul className="m-0 list-none space-y-4 p-0">
          {reviews.map((review) => (
            <li
              key={review.id}
              className="min-w-0 border border-[var(--color-border)] bg-[var(--color-surface-subtle)] p-4 wrap-anywhere"
            >
              <StarRating value={review.rating} />
              {review.title ? (
                <p className="mt-2 mb-0 font-semibold text-[var(--color-text)]">{review.title}</p>
              ) : null}
              {review.comment ? <p className="mt-1 mb-0 text-sm">{review.comment}</p> : null}
            </li>
          ))}
        </ul>
      ) : null}

      {canReview ? (
        <form
          className="mt-8 max-w-md border-t border-[var(--color-border)] pt-6"
          onSubmit={handleSubmit((values) => reviewMutation.mutate(values))}
          noValidate
        >
          <h3 className="mb-4 text-base">{t('catalog.modelDetail.leaveReview')}</h3>
          <Select
            id="review-rating"
            label={t('catalog.modelDetail.rating')}
            error={errors.rating?.message}
            {...register('rating')}
          >
            {[5, 4, 3, 2, 1].map((value) => (
              <option key={value} value={value}>
                {t('catalog.modelDetail.ratingOption', { value })}
              </option>
            ))}
          </Select>
          <Textarea
            id="review-title"
            label={t('catalog.modelDetail.reviewTitle')}
            rows={2}
            {...register('title')}
          />
          <Textarea
            id="review-comment"
            label={t('catalog.modelDetail.reviewComment')}
            {...register('comment')}
          />
          {reviewMutation.isError ? (
            <Alert variant="danger">{parseApiError(reviewMutation.error).message}</Alert>
          ) : null}
          <Button type="submit" loading={reviewMutation.isPending}>
            {t('catalog.modelDetail.submitReview')}
          </Button>
        </form>
      ) : null}
    </Panel>
  )
}
