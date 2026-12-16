import { useState } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { Link, useParams } from 'react-router-dom'
import { useAuth } from '@/features/auth/hooks/useAuth.js'
import { useCustomerRecord } from '@/features/customers/hooks/useCustomerRecord.js'
import { useVehicleDetailQuery } from '@/features/vehicles/hooks/useVehicleQueries.js'
import { createOrder } from '@/features/orders/orderService.js'
import {
  addFavorite,
  fetchFavorites,
  removeFavorite,
} from '@/features/favorites/favoriteService.js'
import { favoritesResponseSchema } from '@/features/favorites/schemas.js'
import { QK } from '@/constants/queryKeys.js'
import { ROUTES } from '@/constants/routes.js'
import { USER_ROLES } from '@/constants/roles.js'
import { parseApiError } from '@/services/api'
import { formatPrice } from '@/lib/format.js'
import { getVehiclePhotos } from '@/lib/photos.js'
import { Alert } from '@/shared/ui/Alert.jsx'
import { Breadcrumbs } from '@/shared/ui/Breadcrumbs.jsx'
import { Button, LinkButton } from '@/shared/ui/Button.jsx'
import { ConfirmDialog } from '@/shared/ui/ConfirmDialog.jsx'
import { DescriptionList } from '@/shared/ui/DescriptionList.jsx'
import { ErrorFallback } from '@/shared/ui/ErrorFallback.jsx'
import { Gallery } from '@/shared/ui/Gallery.jsx'
import { Icon } from '@/shared/ui/Icon.jsx'
import { PageHeader } from '@/shared/ui/PageHeader.jsx'
import { Panel } from '@/shared/ui/Panel.jsx'
import { Spinner } from '@/shared/ui/Spinner.jsx'
import { StatusBadge } from '@/shared/ui/StatusBadge.jsx'
import { useFeature } from '@/features/brand/brandContext.js'
import { t } from '@/shared/i18n/index.js'

export function VehicleDetailPage() {
  const { modelId, vehicleId: id } = useParams()
  const { api, user } = useAuth()
  const { data: customer, isLoading: customerLoading } = useCustomerRecord()
  const queryClient = useQueryClient()
  const [feedback, setFeedback] = useState(null)
  const [confirmOpen, setConfirmOpen] = useState(false)

  const vehicleQuery = useVehicleDetailQuery(api, modelId, id)
  const favoritesEnabled = useFeature('favorites')

  const favoritesQuery = useQuery({
    queryKey: QK.favorites(customer?.id),
    queryFn: async () => {
      const raw = await fetchFavorites(api, customer.id)
      return favoritesResponseSchema.parse(raw)
    },
    enabled: favoritesEnabled && !!customer?.id && !!vehicleQuery.data?.id,
  })

  const isFavorite = favoritesQuery.data?.vehicles?.some((item) => item.id === id)

  const favoriteMutation = useMutation({
    mutationFn: async () => {
      if (!customer || !vehicleQuery.data) return
      const body = { customer_id: customer.id, vehicle_id: vehicleQuery.data.id }
      if (isFavorite) await removeFavorite(api, body)
      else await addFavorite(api, body)
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QK.all.favorites })
      setFeedback(null)
    },
    onError: (error) => setFeedback({ variant: 'danger', text: parseApiError(error).message }),
  })

  const orderMutation = useMutation({
    mutationFn: async () => {
      if (!customer || !vehicleQuery.data) throw new Error(t('catalog.vehicleDetail.orderNoData'))
      await createOrder(api, {
        customer_id: customer.id,
        vehicle_id: vehicleQuery.data.id,
        dealership_id: vehicleQuery.data.dealership_id,
        final_price: String(vehicleQuery.data.price),
      })
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QK.all.orders })
      setConfirmOpen(false)
      setFeedback({
        variant: 'success',
        text: t('catalog.vehicleDetail.orderCreated'),
      })
    },
    onError: (error) => {
      setConfirmOpen(false)
      setFeedback({ variant: 'danger', text: parseApiError(error).message })
    },
  })

  if (vehicleQuery.isLoading) return <Spinner />
  if (vehicleQuery.isError || !vehicleQuery.data) {
    return (
      <ErrorFallback
        message={parseApiError(vehicleQuery.error).message}
        onRetry={() => vehicleQuery.refetch()}
      />
    )
  }

  const vehicle = vehicleQuery.data
  const photos = getVehiclePhotos(vehicle)
  const isCustomer = user?.role === USER_ROLES.customer
  const canBuy = isCustomer && customer && !customerLoading
  const title = vehicle.model_name || t('catalog.vehicle')
  // Show the car's own photos first; fall back to the model's appearance when none were uploaded.
  const galleryPhotos = photos.own.length ? photos.own : photos.model
  const trimAndYear = [vehicle.trim_name, vehicle.production_year].filter(Boolean).join(' · ')

  return (
    <div>
      <Breadcrumbs
        items={[
          { label: t('catalog.models.title'), to: ROUTES.models },
          { label: title, to: ROUTES.modelDetail(vehicle.model_id) },
          { label: trimAndYear },
        ]}
      />

      <PageHeader title={title} />

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:items-start">
        <div>
          <Gallery photos={galleryPhotos} alt={title} />
          {photos.coverIsModelPhoto ? (
            <p className="mt-3 mb-0 text-sm wrap-anywhere text-[var(--color-text-muted)]">
              {t('catalog.vehicleDetail.noOwnPhotos')}
            </p>
          ) : null}
        </div>

        <Panel padded={false}>
          <div className="flex min-w-0 flex-col gap-4 p-4 sm:p-6">
            <div className="flex min-w-0 flex-wrap items-baseline gap-x-4 gap-y-2 border-b border-[var(--color-border)] pb-4">
              <p className="mb-0 text-3xl font-medium tracking-tight wrap-anywhere text-[var(--color-text)] [font-variant-numeric:tabular-nums]">
                {formatPrice(vehicle.price)}
              </p>
              {vehicle.status ? <StatusBadge status={vehicle.status} /> : null}
            </div>

            {feedback ? (
              <Alert variant={feedback.variant} className="mb-0">
                {feedback.text}
              </Alert>
            ) : null}

            {canBuy ? (
              <div className="flex flex-wrap gap-3">
                <Button size="lg" variant="accent" onClick={() => setConfirmOpen(true)}>
                  {t('catalog.vehicleDetail.order')}
                </Button>
                {favoritesEnabled ? (
                  <Button
                    size="lg"
                    variant="secondary"
                    loading={favoriteMutation.isPending}
                    onClick={() => favoriteMutation.mutate()}
                  >
                    <Icon
                      name="heart"
                      className={
                        isFavorite ? 'fill-[var(--color-accent)] text-[var(--color-accent)]' : ''
                      }
                    />
                    {isFavorite
                      ? t('catalog.vehicleDetail.removeFavorite')
                      : t('catalog.vehicleDetail.addFavorite')}
                  </Button>
                ) : null}
              </div>
            ) : null}
            {isCustomer && customerLoading ? <Spinner className="justify-start py-2" /> : null}
            {!user ? (
              <Alert variant="info" className="mb-0">
                <p>
                  <Link to={ROUTES.login} className="link">
                    {t('catalog.vehicleDetail.signIn')}
                  </Link>
                  {t('catalog.vehicleDetail.signInHint')}
                </p>
              </Alert>
            ) : null}

            <div className="flex flex-wrap gap-2">
              <LinkButton
                to={ROUTES.modelDetail(vehicle.model_id)}
                variant="secondary"
                icon="arrowRight"
              >
                {t('catalog.vehicleDetail.allOfModel')}
              </LinkButton>
              <LinkButton
                to={ROUTES.dealershipDetail(vehicle.dealership_id)}
                variant="ghost"
                icon="arrowRight"
              >
                {t('catalog.vehicleDetail.dealershipContacts', { id: vehicle.dealership_id })}
              </LinkButton>
            </div>
          </div>
        </Panel>
      </div>

      <Panel title={t('catalog.vehicleDetail.specsTitle')} className="mt-10">
        <DescriptionList
          items={[
            { label: t('catalog.vehicleDetail.trim'), value: vehicle.trim_name },
            { label: 'VIN', value: vehicle.vin },
            { label: t('catalog.vehicleDetail.year'), value: vehicle.production_year },
            { label: t('catalog.vehicleDetail.exteriorColor'), value: vehicle.exterior_color },
            { label: t('catalog.vehicleDetail.interiorColor'), value: vehicle.interior_color },
          ]}
        />
      </Panel>

      {photos.own.length && photos.model.length ? (
        <Panel
          title={t('catalog.vehicleDetail.modelLookTitle')}
          description={t('catalog.vehicleDetail.modelLookDescription')}
          className="mt-6"
        >
          <Gallery
            photos={photos.model}
            alt={t('catalog.vehicleDetail.modelPhotoAlt', { title })}
          />
        </Panel>
      ) : null}

      <ConfirmDialog
        open={confirmOpen}
        title={t('catalog.vehicleDetail.confirmTitle')}
        description={t('catalog.vehicleDetail.confirmDescription', {
          title,
          price: formatPrice(vehicle.price),
        })}
        confirmLabel={t('catalog.vehicleDetail.confirmLabel')}
        loading={orderMutation.isPending}
        onConfirm={() => orderMutation.mutate()}
        onCancel={() => setConfirmOpen(false)}
      />
    </div>
  )
}
