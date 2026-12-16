import { useForm, useWatch } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import clsx from 'clsx'
import { dealershipReviewFormSchema } from '@/features/dealerships/schemas.js'
import { Alert } from '@/shared/ui/Alert.jsx'
import { Button } from '@/shared/ui/Button.jsx'
import { Icon } from '@/shared/ui/Icon.jsx'
import { Input } from '@/shared/ui/Input.jsx'
import { Textarea } from '@/shared/ui/Textarea.jsx'
import { t } from '@/shared/i18n/index.js'

const STARS = [1, 2, 3, 4, 5]

/** Create or edit a dealership review. `initial` switches it to edit mode. */
export function ReviewForm({ idPrefix, initial, submitting, error, onSubmit, onCancel }) {
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(dealershipReviewFormSchema),
    defaultValues: {
      rating: initial?.rating ?? 0,
      title: initial?.title ?? '',
      comment: initial?.comment ?? '',
    },
  })
  const rating = Number(useWatch({ control, name: 'rating' })) || 0

  return (
    <form
      className="space-y-4"
      noValidate
      onSubmit={handleSubmit((values) =>
        onSubmit({
          rating: values.rating,
          title: values.title ?? '',
          comment: values.comment ?? '',
        })
      )}
    >
      <fieldset>
        <legend className="mb-2 text-sm font-medium text-[var(--color-text)]">
          {t('dealerships.reviewForm.rating')}
        </legend>
        <div className="flex flex-wrap gap-1">
          {STARS.map((star) => (
            <label
              key={star}
              className="grid size-10 cursor-pointer place-items-center has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-[var(--color-focus)]"
            >
              <input type="radio" value={star} className="sr-only" {...register('rating')} />
              <span className="sr-only">{t('dealerships.reviewForm.starOption', { star })}</span>
              <Icon
                name="star"
                className={clsx(
                  'size-6 motion-safe:transition-colors',
                  star <= rating
                    ? 'fill-amber-400 text-amber-400'
                    : 'text-[var(--color-text-muted)] hover:text-[var(--color-warning)]'
                )}
              />
            </label>
          ))}
        </div>
        {errors.rating ? (
          <p className="mt-1 mb-0 text-sm text-[var(--color-danger)]">{errors.rating.message}</p>
        ) : null}
      </fieldset>
      <Input
        id={`${idPrefix}-title`}
        label={t('dealerships.reviewForm.title')}
        error={errors.title?.message}
        {...register('title')}
      />
      <Textarea
        id={`${idPrefix}-comment`}
        label={t('dealerships.reviewForm.comment')}
        hint={t('dealerships.reviewForm.commentHint')}
        error={errors.comment?.message}
        {...register('comment')}
      />
      {error ? <Alert variant="danger">{error}</Alert> : null}
      <div className="flex flex-wrap gap-3">
        <Button type="submit" loading={submitting}>
          {initial ? t('dealerships.reviewForm.save') : t('dealerships.reviewForm.publish')}
        </Button>
        {onCancel ? (
          <Button type="button" variant="secondary" onClick={onCancel}>
            {t('dealerships.reviewForm.cancel')}
          </Button>
        ) : null}
      </div>
    </form>
  )
}
