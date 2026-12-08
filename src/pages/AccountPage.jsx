import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useAuth } from '@/features/auth/hooks/useAuth.js'
import { useCustomerRecord } from '@/features/customers/hooks/useCustomerRecord.js'
import { patchCustomer } from '@/features/customers/customerService.js'
import { QK } from '@/constants/queryKeys.js'
import { ROLE_LABELS } from '@/constants/catalog.js'
import { USER_ROLES } from '@/constants/roles.js'
import { parseApiError } from '@/services/api'
import { Alert } from '@/shared/ui/Alert.jsx'
import { Button } from '@/shared/ui/Button.jsx'
import { DescriptionList } from '@/shared/ui/DescriptionList.jsx'
import { Input } from '@/shared/ui/Input.jsx'
import { PageHeader } from '@/shared/ui/PageHeader.jsx'
import { Panel } from '@/shared/ui/Panel.jsx'
import { Spinner } from '@/shared/ui/Spinner.jsx'
import { t } from '@/shared/i18n/index.js'

const profileSchema = z.object({
  date_of_birth: z.string().optional(),
})

export function AccountPage() {
  const { api, user } = useAuth()
  const { data: customer, isLoading } = useCustomerRecord()
  const queryClient = useQueryClient()

  const {
    register,
    handleSubmit,
    formState: { isDirty },
  } = useForm({
    resolver: zodResolver(profileSchema),
    values: {
      date_of_birth: customer?.date_of_birth ? String(customer.date_of_birth).slice(0, 10) : '',
    },
  })

  const mutation = useMutation({
    mutationFn: async (values) => {
      if (!customer) return
      await patchCustomer(api, customer.id, {
        date_of_birth: values.date_of_birth ? values.date_of_birth : null,
      })
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QK.customerByUser(user?.id) })
    },
  })

  if (!user) return <Spinner />

  return (
    <div>
      <PageHeader kicker={t('account.common.kicker')} title={t('account.profile.title')} />

      <Panel title={t('account.profile.credentials')} className="mb-6">
        <DescriptionList
          items={[
            { label: t('account.profile.name'), value: `${user.first_name} ${user.second_name}` },
            { label: t('account.profile.email'), value: user.email },
            { label: t('account.profile.phone'), value: user.phone_number },
            { label: t('account.profile.role'), value: ROLE_LABELS[user.role] ?? user.role },
          ]}
        />
      </Panel>

      {user.role === USER_ROLES.customer ? (
        <Panel
          title={t('account.profile.customerData')}
          description={t('account.profile.customerDataHint')}
        >
          {isLoading ? <Spinner className="py-4" /> : null}
          {!isLoading && !customer ? (
            <Alert variant="warning">{t('account.profile.customerNotFound')}</Alert>
          ) : null}
          {customer ? (
            <form className="max-w-sm" onSubmit={handleSubmit((values) => mutation.mutate(values))}>
              <Input
                id="date_of_birth"
                label={t('account.profile.dateOfBirth')}
                type="date"
                {...register('date_of_birth')}
              />
              {mutation.isError ? (
                <Alert variant="danger">{parseApiError(mutation.error).message}</Alert>
              ) : null}
              {mutation.isSuccess && !isDirty ? (
                <Alert variant="success">{t('account.profile.saved')}</Alert>
              ) : null}
              <Button type="submit" loading={mutation.isPending} disabled={!isDirty}>
                {t('account.profile.save')}
              </Button>
            </form>
          ) : null}
        </Panel>
      ) : null}
    </div>
  )
}
