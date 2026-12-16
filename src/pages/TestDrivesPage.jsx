import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useAuth } from '@/features/auth/hooks/useAuth.js'
import { useCustomerRecord } from '@/features/customers/hooks/useCustomerRecord.js'
import {
  createTestDrive,
  fetchTestDrivesByCustomer,
} from '@/features/test-drives/testDriveService.js'
import { testDrivesResponseSchema } from '@/features/test-drives/schemas.js'
import { useVehicleSearchQuery } from '@/features/vehicles/hooks/useVehicleQueries.js'
import { useDealershipsCatalogQuery } from '@/features/dealerships/hooks/useDealershipQueries.js'
import { QK } from '@/constants/queryKeys.js'
import { VEHICLE_IN_STOCK } from '@/constants/enums.js'
import { parseApiError } from '@/services/api'
import { formatDateTime } from '@/lib/format.js'
import { Alert } from '@/shared/ui/Alert.jsx'
import { Button } from '@/shared/ui/Button.jsx'
import { EmptyState } from '@/shared/ui/EmptyState.jsx'
import { ErrorFallback } from '@/shared/ui/ErrorFallback.jsx'
import { Input } from '@/shared/ui/Input.jsx'
import { PageHeader } from '@/shared/ui/PageHeader.jsx'
import { Panel } from '@/shared/ui/Panel.jsx'
import { Select } from '@/shared/ui/Select.jsx'
import { Spinner } from '@/shared/ui/Spinner.jsx'
import { StatusBadge } from '@/shared/ui/StatusBadge.jsx'
import { Textarea } from '@/shared/ui/Textarea.jsx'
import { t } from '@/shared/i18n/index.js'

const VEHICLE_PARAMS = { page: 1, limit: 100, status: VEHICLE_IN_STOCK }

const formSchema = z.object({
  vehicle_id: z.string().uuid({ error: () => t('account.common.chooseVehicle') }),
  dealership_id: z.coerce.number().positive({ error: () => t('account.common.chooseDealership') }),
  requested_datetime: z.string().min(1, { error: () => t('account.testDrives.dateTimeRequired') }),
  notes: z.string().optional(),
})

export function TestDrivesPage() {
  const { api } = useAuth()
  const { data: customer, isLoading: customerLoading } = useCustomerRecord()
  const queryClient = useQueryClient()

  const testDrivesQuery = useQuery({
    queryKey: QK.testDrives(customer?.id),
    queryFn: async () => {
      const raw = await fetchTestDrivesByCustomer(api, customer.id)
      return testDrivesResponseSchema.parse(raw)
    },
    enabled: !!customer?.id,
  })

  const vehiclesQuery = useVehicleSearchQuery(api, VEHICLE_PARAMS)
  const dealershipsQuery = useDealershipsCatalogQuery(api, { page: 1, limit: 100 })

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({ resolver: zodResolver(formSchema) })

  const mutation = useMutation({
    mutationFn: async (values) => {
      await createTestDrive(api, {
        customer_id: customer.id,
        vehicle_id: values.vehicle_id,
        dealership_id: values.dealership_id,
        requested_datetime: new Date(values.requested_datetime).toISOString(),
        notes: values.notes || null,
      })
    },
    onSuccess: () => {
      reset()
      queryClient.invalidateQueries({ queryKey: QK.all.testDrives })
    },
  })

  const testDrives = testDrivesQuery.data?.test_drives ?? []
  const activeDealerships =
    dealershipsQuery.data?.dealerships.filter((dealership) => dealership.is_active !== false) ?? []

  return (
    <div>
      <PageHeader title={t('account.testDrives.title')} />
      {customerLoading || (customer && testDrivesQuery.isLoading) ? (
        <Spinner />
      ) : !customer ? (
        <EmptyState
          icon="gauge"
          title={t('account.common.customerRequiredTitle')}
          description={t('account.testDrives.customerRequired')}
        />
      ) : testDrivesQuery.isError ? (
        <ErrorFallback
          message={parseApiError(testDrivesQuery.error).message}
          onRetry={() => testDrivesQuery.refetch()}
        />
      ) : (
        <>
          {testDrives.length ? (
            <Panel padded={false} className="mb-6 sm:mb-8">
              <ul className="m-0 list-none divide-y divide-[var(--color-border)] p-0">
                {testDrives.map((testDrive) => (
                  <li
                    key={testDrive.id}
                    className="flex min-w-0 flex-wrap items-baseline justify-between gap-x-6 gap-y-3 px-4 py-4 sm:px-6"
                  >
                    <span className="min-w-0 font-medium wrap-anywhere text-[var(--color-text)]">
                      {formatDateTime(testDrive.requested_datetime)}
                    </span>
                    <StatusBadge status={testDrive.status} />
                  </li>
                ))}
              </ul>
            </Panel>
          ) : (
            <EmptyState
              className="mb-6 sm:mb-8"
              icon="gauge"
              title={t('account.testDrives.emptyTitle')}
              description={t('account.testDrives.emptyDescription')}
            />
          )}

          <Panel title={t('account.testDrives.newRequest')} className="max-w-xl">
            <form onSubmit={handleSubmit((values) => mutation.mutate(values))} noValidate>
              <Select
                id="vehicle_id"
                label={t('account.common.vehicle')}
                error={errors.vehicle_id?.message}
                {...register('vehicle_id')}
              >
                <option value="">{t('account.common.chooseVehicle')}</option>
                {vehiclesQuery.data?.vehicles.map((vehicle) => (
                  <option key={vehicle.id} value={vehicle.id}>
                    {vehicle.model_name} · {vehicle.production_year}
                  </option>
                ))}
              </Select>
              <Select
                id="dealership_id"
                label={t('account.common.dealership')}
                error={errors.dealership_id?.message}
                {...register('dealership_id')}
              >
                <option value="">{t('account.common.chooseDealership')}</option>
                {activeDealerships.map((dealership) => (
                  <option key={dealership.id} value={dealership.id}>
                    {dealership.name}
                  </option>
                ))}
              </Select>
              <Input
                id="requested_datetime"
                label={t('account.common.dateTime')}
                type="datetime-local"
                error={errors.requested_datetime?.message}
                {...register('requested_datetime')}
              />
              <Textarea id="td-notes" label={t('account.common.comment')} {...register('notes')} />
              {mutation.isError ? (
                <Alert variant="danger">{parseApiError(mutation.error).message}</Alert>
              ) : null}
              {mutation.isSuccess ? (
                <Alert variant="success">{t('account.testDrives.sent')}</Alert>
              ) : null}
              <Button type="submit" loading={mutation.isPending}>
                {t('account.testDrives.submit')}
              </Button>
            </form>
          </Panel>
        </>
      )}
    </div>
  )
}
