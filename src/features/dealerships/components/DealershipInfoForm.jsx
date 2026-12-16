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
    latitude: String(dealership.latitude ?? ''),
    longitude: String(dealership.longitude ?? ''),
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
      className="grid gap-3"
      noValidate
      onSubmit={handleSubmit((values) =>
        mutation.mutate({
          description: values.description,
          latitude: Number(values.latitude),
          longitude: Number(values.longitude),
          // Contacts cannot be cleared through PATCH (null means "unchanged"), so only send filled values.
          phone_number: values.phone_number.trim() || undefined,
          email: values.email.trim() || undefined,
          opening_hours: values.opening_hours.trim() || undefined,
        })
      )}
    >
      <Textarea
        id="dealership-description"
        className="min-w-0"
        label={t('dealerships.infoForm.description')}
        rows={6}
        hint={t('dealerships.infoForm.descriptionHint')}
        error={errors.description?.message}
        {...register('description')}
      />
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        <Input
          id="dealership-phone"
          className="min-w-0"
          label={t('dealerships.detail.phone')}
          error={errors.phone_number?.message}
          {...register('phone_number')}
        />
        <Input
          id="dealership-email"
          className="min-w-0"
          label={t('dealerships.detail.email')}
          type="email"
          error={errors.email?.message}
          {...register('email')}
        />
        <Input
          id="dealership-hours"
          className="min-w-0"
          label={t('dealerships.detail.hours')}
          placeholder={t('dealerships.infoForm.hoursPlaceholder')}
          error={errors.opening_hours?.message}
          {...register('opening_hours')}
        />
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <Input
          id="dealership-latitude"
          label={t('dealerships.infoForm.latitude')}
          type="number"
          step="any"
          min="-90"
          max="90"
          required
          error={errors.latitude?.message}
          {...register('latitude')}
        />
        <Input
          id="dealership-longitude"
          label={t('dealerships.infoForm.longitude')}
          type="number"
          step="any"
          min="-180"
          max="180"
          required
          error={errors.longitude?.message}
          {...register('longitude')}
        />
      </div>
      {mutation.isError ? (
        <Alert variant="danger">{parseApiError(mutation.error).message}</Alert>
      ) : null}
      {mutation.isSuccess && !isDirty ? (
        <Alert variant="success">{t('dealerships.infoForm.saved')}</Alert>
      ) : null}
      <Button
        type="submit"
        className="justify-self-start"
        loading={mutation.isPending}
        disabled={!isDirty}
      >
        {t('dealerships.infoForm.save')}
      </Button>
    </form>
  )
}
