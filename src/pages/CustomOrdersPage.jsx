import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useForm, useWatch } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useAuth } from '@/features/auth/hooks/useAuth.js'
import { useCustomerRecord } from '@/features/customers/hooks/useCustomerRecord.js'
import {
  createCustomOrder,
  fetchCustomOrdersByCustomer,
} from '@/features/custom-orders/customOrderService.js'
import { customOrdersResponseSchema } from '@/features/custom-orders/schemas.js'
import {
  useModelTrimsQuery,
  useModelsCatalogQuery,
} from '@/features/models/hooks/useModelQueries.js'
import { useDealershipsCatalogQuery } from '@/features/dealerships/hooks/useDealershipQueries.js'
import { QK } from '@/constants/queryKeys.js'
import { parseApiError } from '@/services/api'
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

const formSchema = z.object({
  model_id: z.string().uuid({ error: () => t('account.customOrders.chooseModel') }),
  trim_id: z.string().uuid({ error: () => t('account.customOrders.chooseTrim') }),
  dealership_id: z.coerce.number().positive({ error: () => t('account.common.chooseDealership') }),
  exterior_color: z
    .string()
    .min(1, { error: () => t('account.customOrders.exteriorColorRequired') }),
  interior_color: z.string().optional(),
  estimated_price: z.string().optional(),
  notes: z.string().optional(),
})

export function CustomOrdersPage() {
  const { api } = useAuth()
  const { data: customer, isLoading: customerLoading } = useCustomerRecord()
  const queryClient = useQueryClient()

  const ordersQuery = useQuery({
    queryKey: QK.customOrders(customer?.id),
    queryFn: async () => {
      const raw = await fetchCustomOrdersByCustomer(api, customer.id)
      return customOrdersResponseSchema.parse(raw)
    },
    enabled: !!customer?.id,
  })

  const modelsQuery = useModelsCatalogQuery(api, { page: 1, limit: 100 })
  const dealershipsQuery = useDealershipsCatalogQuery(api, { page: 1, limit: 100 })

  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors },
  } = useForm({ resolver: zodResolver(formSchema) })
  const modelId = useWatch({ control, name: 'model_id' })

  const trimsQuery = useModelTrimsQuery(api, modelId)

  const mutation = useMutation({
    mutationFn: async (values) => {
      if (!customer) throw new Error(t('account.customOrders.customerNotFound'))
      await createCustomOrder(api, {
        customer_id: customer.id,
        dealership_id: values.dealership_id,
        trim_id: values.trim_id,
        exterior_color: values.exterior_color,
        interior_color: values.interior_color || null,
        estimated_price: values.estimated_price ? values.estimated_price : null,
        notes: values.notes || null,
      })
    },
    onSuccess: () => {
      reset()
      queryClient.invalidateQueries({ queryKey: QK.all.customOrders })
    },
  })

  const orders = ordersQuery.data?.custom_orders ?? []
  const activeDealerships =
    dealershipsQuery.data?.dealerships.filter((dealership) => dealership.is_active !== false) ?? []

  return (
    <div>
      <PageHeader
        title={t('account.customOrders.title')}
        subtitle={t('account.customOrders.subtitle')}
      />
      {customerLoading || (customer && ordersQuery.isLoading) ? (
        <Spinner />
      ) : !customer ? (
        <EmptyState
          icon="key"
          title={t('account.common.customerRequiredTitle')}
          description={t('account.customOrders.customerRequired')}
        />
      ) : ordersQuery.isError ? (
        <ErrorFallback
          message={parseApiError(ordersQuery.error).message}
          onRetry={() => ordersQuery.refetch()}
        />
      ) : (
        <>
          {orders.length ? (
            <Panel padded={false} className="mb-6 sm:mb-8">
              <ul className="m-0 list-none divide-y divide-[var(--color-border)] p-0">
                {orders.map((order) => (
                  <li
                    key={order.id}
                    className="flex min-w-0 flex-wrap items-baseline justify-between gap-x-6 gap-y-3 px-4 py-4 sm:px-6"
                  >
                    <span className="min-w-0 font-medium wrap-anywhere text-[var(--color-text)]">
                      {order.exterior_color}
                    </span>
                    <StatusBadge status={order.status} />
                  </li>
                ))}
              </ul>
            </Panel>
          ) : (
            <EmptyState
              className="mb-6 sm:mb-8"
              icon="key"
              title={t('account.customOrders.emptyTitle')}
              description={t('account.customOrders.emptyDescription')}
            />
          )}

          <Panel title={t('account.customOrders.newOrder')} className="max-w-xl">
            <form onSubmit={handleSubmit((values) => mutation.mutate(values))} noValidate>
              <Select
                id="model_id"
                label={t('account.customOrders.model')}
                error={errors.model_id?.message}
                {...register('model_id')}
              >
                <option value="">{t('account.customOrders.chooseModel')}</option>
                {modelsQuery.data?.models.map((model) => (
                  <option key={model.id} value={model.id}>
                    {model.name}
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
              <Select
                id="trim_id"
                label={t('account.customOrders.trim')}
                error={errors.trim_id?.message}
                disabled={!trimsQuery.data?.trims.length}
                {...register('trim_id')}
              >
                <option value="">{t('account.customOrders.chooseTrim')}</option>
                {trimsQuery.data?.trims.map((trim) => (
                  <option key={trim.id} value={trim.id}>
                    {trim.name}
                  </option>
                ))}
              </Select>
              <Input
                id="exterior_color"
                label={t('account.customOrders.exteriorColor')}
                error={errors.exterior_color?.message}
                {...register('exterior_color')}
              />
              <Input
                id="interior_color"
                label={t('account.customOrders.interiorColor')}
                {...register('interior_color')}
              />
              <Input
                id="estimated_price"
                label={t('account.customOrders.estimatedPrice')}
                inputMode="decimal"
                {...register('estimated_price')}
              />
              <Textarea
                id="co-notes"
                label={t('account.customOrders.notes')}
                {...register('notes')}
              />
              {mutation.isError ? (
                <Alert variant="danger">{parseApiError(mutation.error).message}</Alert>
              ) : null}
              {mutation.isSuccess ? (
                <Alert variant="success">{t('account.customOrders.sent')}</Alert>
              ) : null}
              <Button
                type="submit"
                loading={mutation.isPending}
                disabled={!trimsQuery.data?.trims.length}
              >
                {t('account.customOrders.submit')}
              </Button>
            </form>
          </Panel>
        </>
      )}
    </div>
  )
}
