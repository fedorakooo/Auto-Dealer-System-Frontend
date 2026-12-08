import { useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useAuth } from '@/features/auth/hooks/useAuth.js'
import {
  ACCEPTED_IMAGE_TYPES,
  deleteMedia,
  mediaFileUrl,
  onlyImages,
  uploadMedia,
} from '@/features/media/mediaService.js'
import { mediaQueryKey, useMediaQuery } from '@/features/media/hooks/useMediaQueries.js'
import { useModelsCatalogQuery } from '@/features/models/hooks/useModelQueries.js'
import { useModelVehiclesQuery } from '@/features/vehicles/hooks/useVehicleQueries.js'
import { useRefreshCatalog } from '@/features/vehicles/hooks/useVehicleMutations.js'
import { parseApiError } from '@/services/api'
import { resolveMediaUrl } from '@/lib/mediaUrl.js'
import { t } from '@/shared/i18n/index.js'
import { Alert } from '@/shared/ui/Alert.jsx'
import { Button } from '@/shared/ui/Button.jsx'
import { ConfirmDialog } from '@/shared/ui/ConfirmDialog.jsx'
import { EmptyState } from '@/shared/ui/EmptyState.jsx'
import { PageHeader } from '@/shared/ui/PageHeader.jsx'
import { Panel } from '@/shared/ui/Panel.jsx'
import { Select } from '@/shared/ui/Select.jsx'
import { Spinner } from '@/shared/ui/Spinner.jsx'

export function StaffMediaPage() {
  const { api } = useAuth()
  const queryClient = useQueryClient()
  const fileInput = useRef(null)
  // ?model=<id>&vehicle=<id> lets other staff pages deep-link here.
  const [params, setParams] = useSearchParams()
  const modelId = params.get('model') || ''
  const vehicleId = params.get('vehicle') || ''
  const [deleteTarget, setDeleteTarget] = useState(null)

  const kind = vehicleId ? 'vehicle' : 'model'
  const owner = vehicleId ? { modelId, id: vehicleId } : { id: modelId }

  const modelsQuery = useModelsCatalogQuery(api, { page: 1, limit: 100 })
  const vehiclesQuery = useModelVehiclesQuery(api, modelId)

  const select = (nextModelId, nextVehicleId = '') => {
    const next = new URLSearchParams()
    if (nextModelId) next.set('model', nextModelId)
    if (nextVehicleId) next.set('vehicle', nextVehicleId)
    setParams(next)
  }

  const mediaQuery = useMediaQuery(api, kind, owner, { enabled: Boolean(modelId) })
  const refreshCatalog = useRefreshCatalog()

  const refreshMedia = () => {
    queryClient.invalidateQueries({ queryKey: mediaQueryKey(kind, owner) })
    refreshCatalog()
  }

  const uploadMutation = useMutation({
    mutationFn: (file) => uploadMedia(api, kind, owner, file),
    onSuccess: () => {
      if (fileInput.current) fileInput.current.value = ''
      refreshMedia()
    },
  })

  const deleteMutation = useMutation({
    mutationFn: (mediaId) => deleteMedia(api, kind, owner, mediaId),
    onSuccess: () => {
      setDeleteTarget(null)
      refreshMedia()
    },
    onError: () => setDeleteTarget(null),
  })

  const imageMedia = onlyImages(mediaQuery.data)

  return (
    <div>
      <PageHeader
        kicker={t('staff.media.kicker')}
        title={t('staff.media.title')}
        subtitle={t('staff.media.subtitle')}
      />

      <Panel title={t('staff.media.target.title')} className="mb-6">
        <div className="grid gap-x-4 md:grid-cols-2">
          <Select
            id="media-model"
            label={t('staff.media.target.model')}
            value={modelId}
            onChange={(event) => select(event.target.value)}
          >
            <option value="">{t('staff.media.target.modelPlaceholder')}</option>
            {modelsQuery.data?.models.map((model) => (
              <option key={model.id} value={model.id}>
                {model.name}
              </option>
            ))}
          </Select>
          <Select
            id="media-owner"
            label={t('staff.media.target.owner')}
            value={vehicleId}
            disabled={!modelId}
            onChange={(event) => select(modelId, event.target.value)}
          >
            <option value="">{t('staff.media.target.modelLook')}</option>
            {vehiclesQuery.data?.vehicles.map((vehicle) => (
              <option key={vehicle.id} value={vehicle.id}>
                {[vehicle.trim_name, vehicle.production_year, vehicle.exterior_color, vehicle.vin]
                  .filter(Boolean)
                  .join(' · ')}
              </option>
            ))}
          </Select>
        </div>
        {modelsQuery.isError || vehiclesQuery.isError ? (
          <Alert variant="danger">
            {parseApiError(modelsQuery.error || vehiclesQuery.error).message}
          </Alert>
        ) : null}
      </Panel>

      {modelId ? (
        <Panel
          title={t('staff.media.gallery.title')}
          description={t('staff.media.gallery.description')}
          actions={
            <>
              <input
                ref={fileInput}
                id="media-file"
                type="file"
                accept={ACCEPTED_IMAGE_TYPES}
                className="sr-only"
                onChange={(event) => {
                  const file = event.target.files?.[0]
                  if (file) uploadMutation.mutate(file)
                }}
              />
              <Button loading={uploadMutation.isPending} onClick={() => fileInput.current?.click()}>
                {t('staff.media.gallery.upload')}
              </Button>
            </>
          }
        >
          {uploadMutation.isError ? (
            <Alert variant="danger">{parseApiError(uploadMutation.error).message}</Alert>
          ) : null}
          {deleteMutation.isError ? (
            <Alert variant="danger">{parseApiError(deleteMutation.error).message}</Alert>
          ) : null}
          {mediaQuery.isLoading ? <Spinner /> : null}
          {mediaQuery.isError ? (
            <Alert variant="danger">{parseApiError(mediaQuery.error).message}</Alert>
          ) : null}
          {mediaQuery.isSuccess && !imageMedia.length ? (
            <EmptyState
              icon="box"
              title={t('staff.media.gallery.emptyTitle')}
              description={t('staff.media.gallery.emptyDescription')}
            />
          ) : null}
          {imageMedia.length ? (
            <ul className="m-0 grid list-none gap-4 p-0 sm:grid-cols-2 lg:grid-cols-3">
              {imageMedia.map((item) => (
                <li
                  key={item.id}
                  className="overflow-hidden rounded-lg border border-[var(--color-border)]"
                >
                  <img
                    src={resolveMediaUrl(mediaFileUrl(kind, owner, item.id))}
                    alt={item.description || ''}
                    className="aspect-[4/3] w-full object-cover"
                    loading="lazy"
                  />
                  <div className="flex items-center justify-between gap-2 p-3">
                    <span className="truncate text-xs text-[var(--color-text-muted)]">
                      {t('staff.media.gallery.order', { order: item.sort_order })}
                    </span>
                    <Button variant="secondary" size="sm" onClick={() => setDeleteTarget(item.id)}>
                      {t('staff.media.delete')}
                    </Button>
                  </div>
                </li>
              ))}
            </ul>
          ) : null}
        </Panel>
      ) : (
        <EmptyState
          icon="search"
          title={t('staff.media.selectModelTitle')}
          description={t('staff.media.selectModelDescription')}
        />
      )}

      <ConfirmDialog
        open={deleteTarget !== null}
        title={t('staff.media.confirm.title')}
        description={t('staff.media.confirm.description')}
        confirmLabel={t('staff.media.delete')}
        destructive
        loading={deleteMutation.isPending}
        onConfirm={() => deleteMutation.mutate(deleteTarget)}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  )
}
