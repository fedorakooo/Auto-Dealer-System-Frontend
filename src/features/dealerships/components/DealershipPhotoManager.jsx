import { useRef, useState } from 'react'
import { useMutation } from '@tanstack/react-query'
import { useAuth } from '@/features/auth/hooks/useAuth.js'
import { useRefreshDealership } from '@/features/dealerships/hooks/useDealershipMutations.js'
import {
  ACCEPTED_IMAGE_TYPES,
  deleteMedia,
  mediaFileUrl,
  onlyImages,
  updateMedia,
  uploadMedia,
} from '@/features/media/mediaService.js'
import { useMediaQuery } from '@/features/media/hooks/useMediaQueries.js'
import { parseApiError } from '@/services/api'
import { resolveMediaUrl } from '@/lib/mediaUrl.js'
import { Alert } from '@/shared/ui/Alert.jsx'
import { Badge } from '@/shared/ui/Badge.jsx'
import { Button } from '@/shared/ui/Button.jsx'
import { ConfirmDialog } from '@/shared/ui/ConfirmDialog.jsx'
import { EmptyState } from '@/shared/ui/EmptyState.jsx'
import { Spinner } from '@/shared/ui/Spinner.jsx'
import { t } from '@/shared/i18n/index.js'

/** Gallery of a dealership: upload, choose the cover (first photo) and delete. */
export function DealershipPhotoManager({ dealership }) {
  const { api } = useAuth()
  const fileInput = useRef(null)
  const [deleteTarget, setDeleteTarget] = useState(null)
  const owner = { id: dealership.id }
  const mediaQuery = useMediaQuery(api, 'dealership', owner)
  const refresh = useRefreshDealership(dealership.id)

  const media = onlyImages(mediaQuery.data)
  const nextSortOrder = media.length ? Math.max(...media.map((item) => item.sort_order)) + 1 : 0

  const uploadMutation = useMutation({
    mutationFn: async (files) => {
      let order = nextSortOrder
      for (const file of files) {
        await uploadMedia(api, 'dealership', owner, file, { sort_order: order })
        order += 1
      }
    },
    onSettled: () => {
      if (fileInput.current) fileInput.current.value = ''
      refresh()
    },
  })

  const coverMutation = useMutation({
    mutationFn: (item) =>
      updateMedia(api, 'dealership', owner, item.id, {
        sort_order: Math.min(...media.map((m) => m.sort_order)) - 1,
      }),
    onSuccess: refresh,
  })

  const deleteMutation = useMutation({
    mutationFn: (mediaId) => deleteMedia(api, 'dealership', owner, mediaId),
    onSuccess: () => {
      setDeleteTarget(null)
      refresh()
    },
    onError: () => setDeleteTarget(null),
  })

  const error =
    uploadMutation.error || coverMutation.error || deleteMutation.error || mediaQuery.error

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="mb-0 text-sm text-[var(--color-text-muted)]">
          {t('dealerships.photos.hint')}
        </p>
        <input
          ref={fileInput}
          id="dealership-photo-file"
          type="file"
          accept={ACCEPTED_IMAGE_TYPES}
          multiple
          className="sr-only"
          onChange={(event) => {
            const files = [...(event.target.files ?? [])]
            if (files.length) uploadMutation.mutate(files)
          }}
        />
        <Button loading={uploadMutation.isPending} onClick={() => fileInput.current?.click()}>
          {t('dealerships.photos.upload')}
        </Button>
      </div>
      {error ? <Alert variant="danger">{parseApiError(error).message}</Alert> : null}
      {mediaQuery.isLoading ? <Spinner /> : null}
      {mediaQuery.isSuccess && !media.length ? (
        <EmptyState
          icon="building"
          title={t('dealerships.photos.emptyTitle')}
          description={t('dealerships.photos.emptyDescription')}
        />
      ) : null}
      {media.length ? (
        <ul className="m-0 grid list-none gap-4 p-0 sm:grid-cols-2 lg:grid-cols-3">
          {media.map((item, index) => (
            <li
              key={item.id}
              className="overflow-hidden rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)]"
            >
              <div className="relative">
                <img
                  src={resolveMediaUrl(mediaFileUrl('dealership', owner, item.id))}
                  alt={item.description || t('dealerships.photos.alt', { number: index + 1 })}
                  className="aspect-[4/3] w-full object-cover"
                  loading="lazy"
                />
                {index === 0 ? (
                  <Badge tone="info" className="absolute top-2 left-2">
                    {t('dealerships.photos.cover')}
                  </Badge>
                ) : null}
              </div>
              <div className="flex flex-wrap items-center justify-end gap-2 p-3">
                {index > 0 ? (
                  <Button
                    variant="ghost"
                    size="sm"
                    loading={coverMutation.isPending && coverMutation.variables?.id === item.id}
                    onClick={() => coverMutation.mutate(item)}
                  >
                    {t('dealerships.photos.makeCover')}
                  </Button>
                ) : null}
                <Button variant="secondary" size="sm" onClick={() => setDeleteTarget(item.id)}>
                  {t('dealerships.photos.delete')}
                </Button>
              </div>
            </li>
          ))}
        </ul>
      ) : null}

      <ConfirmDialog
        open={deleteTarget !== null}
        title={t('dealerships.photos.confirmTitle')}
        description={t('dealerships.photos.confirmDescription')}
        confirmLabel={t('dealerships.photos.delete')}
        destructive
        loading={deleteMutation.isPending}
        onConfirm={() => deleteMutation.mutate(deleteTarget)}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  )
}
