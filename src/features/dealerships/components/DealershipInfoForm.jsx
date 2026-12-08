import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useAuth } from '@/features/auth/hooks/useAuth.js'
import { useUpdateDealershipMutation } from '@/features/dealerships/hooks/useDealershipMutations.js'
import { dealershipInfoFormSchema } from '@/features/dealerships/schemas.js'
import { parseApiError } from '@/services/api'
import { Alert } from '@/shared/ui/Alert.jsx'
import { Button } from '@/shared/ui/Button.jsx'
import { Input } from '@/shared/ui/Input.jsx'
import { Textarea } from '@/shared/ui/Textarea.jsx'
import { t } from '@/shared/i18n/index.js'

function toFormValues(dealership) {
  return {
    description: dealership.description ?? '',
    phone_number: dealership.phone_number ?? '',
    email: dealership.email ?? '',
    opening_hours: dealership.opening_hours ?? '',
  }
}

/** Description, contacts and opening hours of a dealership page. */
export function DealershipInfoForm({ dealership }) {
  const { api } = useAuth()
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isDirty },
  } = useForm({
    resolver: zodResolver(dealershipInfoFormSchema),
    values: toFormValues(dealership),
  })

  const mutation = useUpdateDealershipMutation(api, dealership.id, {
    onSuccess: (saved) => reset(toFormValues(saved)),
  })

  return (
    <form
      className="space-y-4"
      noValidate
      onSubmit={handleSubmit((values) =>
        mutation.mutate({
          description: values.description,
          // Contacts cannot be cleared through PATCH (null means "unchanged"), so only send filled values.
          phone_number: values.phone_number.trim() || undefined,
          email: values.email.trim() || undefined,
          opening_hours: values.opening_hours.trim() || undefined,
        })
      )}
    >
      <Textarea
        id="dealership-description"
        label={t('dealerships.infoForm.description')}
        rows={6}
        hint={t('dealerships.infoForm.descriptionHint')}
        error={errors.description?.message}
        {...register('description')}
      />
      <div className="grid gap-x-4 md:grid-cols-3">
        <Input
          id="dealership-phone"
          label={t('dealerships.detail.phone')}
          error={errors.phone_number?.message}
          {...register('phone_number')}
        />
        <Input
          id="dealership-email"
          label={t('dealerships.detail.email')}
          type="email"
          error={errors.email?.message}
          {...register('email')}
        />
        <Input
          id="dealership-hours"
          label={t('dealerships.detail.hours')}
          placeholder={t('dealerships.infoForm.hoursPlaceholder')}
          error={errors.opening_hours?.message}
          {...register('opening_hours')}
        />
      </div>
      {mutation.isError ? (
        <Alert variant="danger">{parseApiError(mutation.error).message}</Alert>
      ) : null}
      {mutation.isSuccess && !isDirty ? (
        <Alert variant="success">{t('dealerships.infoForm.saved')}</Alert>
      ) : null}
      <Button type="submit" loading={mutation.isPending} disabled={!isDirty}>
        {t('dealerships.infoForm.save')}
      </Button>
    </form>
  )
}
