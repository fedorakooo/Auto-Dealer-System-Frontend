import { useState } from 'react'
import { useMutation, useQuery } from '@tanstack/react-query'
import { useAuth } from '@/features/auth/hooks/useAuth.js'
import { fetchOperationList, mutateOperation } from '@/features/operations/operationsService.js'
import { parseApiError } from '@/services/api/errors.js'
import { QK } from '@/constants/queryKeys.js'
import { endpoints } from '@/services/api/endpoints.js'
import { t } from '@/shared/i18n/index.js'
import { Alert } from '@/shared/ui/Alert.jsx'
import { Button } from '@/shared/ui/Button.jsx'
import { ConfirmDialog } from '@/shared/ui/ConfirmDialog.jsx'
import { EmptyState } from '@/shared/ui/EmptyState.jsx'
import { Input } from '@/shared/ui/Input.jsx'
import { PageHeader } from '@/shared/ui/PageHeader.jsx'
import { Panel } from '@/shared/ui/Panel.jsx'
import { Spinner } from '@/shared/ui/Spinner.jsx'
import { DataTable } from '@/shared/ui/Table.jsx'

function buildInventoryColumns() {
  return [
    {
      key: 'part',
      header: t('staff.inventory.columns.part'),
      render: (row) => row.part_name || row.part_id,
    },
    {
      key: 'quantity',
      header: t('staff.inventory.columns.quantity'),
      className: 'w-px whitespace-nowrap tabular-nums',
      render: (row) => row.quantity ?? row.available_quantity ?? '—',
    },
    {
      key: 'reserved_quantity',
      header: t('staff.inventory.columns.reserved'),
      className: 'w-px whitespace-nowrap tabular-nums',
      render: (row) => row.reserved_quantity ?? '—',
    },
  ]
}

export function StaffInventoryPage() {
  const { api } = useAuth()
  const [dealershipInput, setDealershipInput] = useState('')
  const [dealershipId, setDealershipId] = useState('')
  const [partId, setPartId] = useState('')
  const [quantity, setQuantity] = useState('1')
  const [confirmOpen, setConfirmOpen] = useState(false)

  const partsQuery = useQuery({
    queryKey: QK.parts,
    queryFn: () => fetchOperationList(api, endpoints.parts, { limit: 100 }),
  })

  const inventoryQuery = useQuery({
    queryKey: QK.inventory(dealershipId),
    queryFn: () =>
      fetchOperationList(api, endpoints.dealershipInventory(dealershipId), { limit: 100 }),
    enabled: Boolean(dealershipId),
  })

  const reserveMutation = useMutation({
    mutationFn: () =>
      mutateOperation(api, 'post', endpoints.inventoryReservations(dealershipId, partId), {
        quantity: Number(quantity),
      }),
    onSuccess: () => {
      setConfirmOpen(false)
      inventoryQuery.refetch()
    },
    onError: () => setConfirmOpen(false),
  })

  const rows = Array.isArray(inventoryQuery.data) ? inventoryQuery.data : []
  const quantityValid = Number.isInteger(Number(quantity)) && Number(quantity) >= 1

  return (
    <div>
      <PageHeader title={t('staff.inventory.title')} subtitle={t('staff.inventory.subtitle')} />

      <Panel title={t('staff.inventory.stock.title')}>
        <form
          className="flex flex-wrap items-end gap-3"
          onSubmit={(event) => {
            event.preventDefault()
            setDealershipId(dealershipInput.trim())
          }}
        >
          <Input
            id="inventory-dealer"
            className="min-w-0 flex-[1_1_15rem] sm:max-w-64"
            label={t('staff.inventory.stock.dealershipId')}
            inputMode="numeric"
            value={dealershipInput}
            onChange={(event) => setDealershipInput(event.target.value)}
          />
          <Button type="submit" disabled={!dealershipInput.trim()}>
            {t('staff.inventory.stock.show')}
          </Button>
        </form>

        <div className="not-empty:mt-4">
          {inventoryQuery.isLoading ? <Spinner /> : null}
          {inventoryQuery.isError ? (
            <Alert variant="danger">{parseApiError(inventoryQuery.error).message}</Alert>
          ) : null}
          {dealershipId && inventoryQuery.isSuccess && !rows.length ? (
            <EmptyState
              icon="box"
              title={t('staff.inventory.stock.emptyTitle')}
              description={t('staff.inventory.stock.emptyDescription')}
            />
          ) : null}
          {rows.length ? (
            <DataTable
              caption={t('staff.inventory.stock.caption')}
              className="[&>table]:min-w-0"
              columns={buildInventoryColumns()}
              rows={rows}
              getRowKey={(row, index) => row.id || row.part_id || index}
            />
          ) : null}
        </div>
      </Panel>

      <Panel title={t('staff.inventory.reserve.title')} className="mt-5">
        <div className="grid gap-3 sm:max-w-xl sm:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
          <Input
            className="min-w-0"
            id="reserve-part"
            label={t('staff.inventory.reserve.partId')}
            value={partId}
            onChange={(event) => setPartId(event.target.value)}
          />
          <Input
            className="min-w-0"
            id="reserve-quantity"
            label={t('staff.inventory.reserve.quantity')}
            type="number"
            min="1"
            value={quantity}
            onChange={(event) => setQuantity(event.target.value)}
          />
        </div>
        <div className="my-3 empty:hidden">
          {reserveMutation.isError ? (
            <Alert variant="danger">{parseApiError(reserveMutation.error).message}</Alert>
          ) : null}
          {reserveMutation.isSuccess ? (
            <Alert variant="success">{t('staff.inventory.reserve.success')}</Alert>
          ) : null}
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2">
          <Button
            disabled={!dealershipId || !partId.trim() || !quantityValid}
            onClick={() => setConfirmOpen(true)}
          >
            {t('staff.inventory.reserve.submit')}
          </Button>
          {Array.isArray(partsQuery.data) ? (
            <p className="mb-0 min-w-0 text-sm wrap-anywhere">
              {t('staff.inventory.reserve.partsCount', { count: partsQuery.data.length })}
            </p>
          ) : null}
        </div>
      </Panel>

      <ConfirmDialog
        open={confirmOpen}
        title={t('staff.inventory.confirm.title')}
        description={t('staff.inventory.confirm.description', {
          part: partId,
          quantity,
          dealership: dealershipId,
        })}
        confirmLabel={t('staff.inventory.reserve.submit')}
        loading={reserveMutation.isPending}
        onConfirm={() => reserveMutation.mutate()}
        onCancel={() => setConfirmOpen(false)}
      />
    </div>
  )
}
