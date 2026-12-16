import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useAuth } from '@/features/auth/hooks/useAuth.js'
import { useDealershipsCatalogQuery } from '@/features/dealerships/hooks/useDealershipQueries.js'
import {
  useModelDetailQuery,
  useModelTrimsQuery,
  useModelsCatalogQuery,
} from '@/features/models/hooks/useModelQueries.js'
import { StaffModelList } from '@/features/models/components/StaffModelList.jsx'
import { useModelVehiclesQuery } from '@/features/vehicles/hooks/useVehicleQueries.js'
import {
  useDeleteVehicleMutation,
  useSaveVehicleMutation,
} from '@/features/vehicles/hooks/useVehicleMutations.js'
import { VehicleFormModal } from '@/features/vehicles/components/VehicleFormModal.jsx'
import { VehiclesByTrim } from '@/features/vehicles/components/VehiclesByTrim.jsx'
import { ROUTES } from '@/constants/routes.js'
import { parseApiError } from '@/services/api'
import { t } from '@/shared/i18n/index.js'
import { Alert } from '@/shared/ui/Alert.jsx'
import { Button, LinkButton } from '@/shared/ui/Button.jsx'
import { ConfirmDialog } from '@/shared/ui/ConfirmDialog.jsx'
import { EmptyState } from '@/shared/ui/EmptyState.jsx'
import { PageHeader } from '@/shared/ui/PageHeader.jsx'
import { Panel } from '@/shared/ui/Panel.jsx'
import { Skeleton } from '@/shared/ui/Skeleton.jsx'

export function StaffCatalogPage() {
  const { api } = useAuth()
  const [params, setParams] = useSearchParams()
  const modelId = params.get('model') || ''
  const [editing, setEditing] = useState(null) // null | 'new' | vehicle
  const [deleteTarget, setDeleteTarget] = useState(null)

  const modelsQuery = useModelsCatalogQuery(api, { page: 1, limit: 100, sort_by: 'name' })
  const modelQuery = useModelDetailQuery(api, modelId)
  const trimsQuery = useModelTrimsQuery(api, modelId)
  const vehiclesQuery = useModelVehiclesQuery(api, modelId, { sort_by: 'price' })
  const dealershipsQuery = useDealershipsCatalogQuery(api)

  const trims = trimsQuery.data?.trims ?? []
  const vehicles = vehiclesQuery.data?.vehicles ?? []
  const dealerships = dealershipsQuery.data?.dealerships ?? []
  const model = modelQuery.data

  const saveMutation = useSaveVehicleMutation(api, modelId, { onSuccess: () => setEditing(null) })
  const deleteMutation = useDeleteVehicleMutation(api, modelId, {
    onSuccess: () => setDeleteTarget(null),
    onError: () => setDeleteTarget(null),
  })

  const openForm = (target) => {
    saveMutation.reset()
    setEditing(target)
  }

  return (
    <div>
      <PageHeader title={t('staff.catalog.title')} />

      <div className="grid grid-cols-[minmax(0,1fr)] gap-5 lg:grid-cols-[minmax(12rem,1fr)_minmax(0,3fr)] lg:items-start">
        <StaffModelList
          query={modelsQuery}
          selectedId={modelId}
          onSelect={(id) => setParams({ model: id })}
        />

        {!modelId ? (
          <EmptyState
            icon="car"
            title={t('staff.catalog.selectModelTitle')}
            description={t('staff.catalog.selectModelDescription')}
          />
        ) : (
          <div className="min-w-0 space-y-5">
            <Panel
              title={model?.name ?? '…'}
              description={
                model
                  ? t('staff.catalog.modelSummary', {
                      inStock: model.vehicles_in_stock,
                      total: vehicles.length,
                      trims: trims.length,
                    })
                  : undefined
              }
              actions={
                <>
                  <LinkButton to={ROUTES.modelDetail(modelId)} variant="secondary" size="sm">
                    {t('staff.catalog.modelPage')}
                  </LinkButton>
                  <LinkButton to={ROUTES.staffMediaOf(modelId)} variant="secondary" size="sm">
                    {t('staff.catalog.modelPhotos')}
                  </LinkButton>
                  <Button
                    size="sm"
                    onClick={() => openForm('new')}
                    disabled={!trims.length || !dealerships.length}
                  >
                    {t('staff.catalog.addVehicle')}
                  </Button>
                </>
              }
            >
              {trimsQuery.isSuccess && !trims.length ? (
                <Alert variant="info">{t('staff.catalog.noTrims')}</Alert>
              ) : null}
              {deleteMutation.isError ? (
                <Alert variant="danger">{parseApiError(deleteMutation.error).message}</Alert>
              ) : null}
              {vehiclesQuery.isError ? (
                <Alert variant="danger">{parseApiError(vehiclesQuery.error).message}</Alert>
              ) : null}
              {vehiclesQuery.isLoading || trimsQuery.isLoading ? (
                <Skeleton className="h-32" />
              ) : null}
            </Panel>

            <VehiclesByTrim
              trims={trims}
              vehicles={vehicles}
              dealerships={dealerships}
              onEdit={openForm}
              onDelete={setDeleteTarget}
            />
          </div>
        )}
      </div>

      <VehicleFormModal
        open={editing !== null}
        vehicle={editing === 'new' ? null : editing}
        modelName={model?.name ?? ''}
        trims={trims}
        dealerships={dealerships}
        submitting={saveMutation.isPending}
        error={saveMutation.isError ? parseApiError(saveMutation.error).message : null}
        onSubmit={(values, meta) =>
          saveMutation.mutate({ vehicle: editing === 'new' ? null : editing, values, ...meta })
        }
        onClose={() => setEditing(null)}
      />

      <ConfirmDialog
        open={deleteTarget !== null}
        title={t('staff.catalog.deleteTitle')}
        description={
          deleteTarget
            ? t('staff.catalog.deleteDescription', {
                model: model?.name ?? '',
                vin: deleteTarget.vin,
              })
            : ''
        }
        confirmLabel={t('staff.catalog.delete')}
        destructive
        loading={deleteMutation.isPending}
        onConfirm={() => deleteMutation.mutate(deleteTarget)}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  )
}
