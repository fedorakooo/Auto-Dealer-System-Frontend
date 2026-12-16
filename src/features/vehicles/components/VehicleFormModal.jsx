import { useEffect } from 'react'
import { useForm, useWatch } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { vehicleFormSchema } from '@/features/vehicles/schemas.js'
import { MANUAL_VEHICLE_STATUSES, VEHICLE_IN_STOCK } from '@/constants/enums.js'
import { statusLabel } from '@/constants/statuses.js'
import { getCurrency } from '@/lib/format.js'
import { t } from '@/shared/i18n/index.js'
import { Alert } from '@/shared/ui/Alert.jsx'
import { Button } from '@/shared/ui/Button.jsx'
import { Input } from '@/shared/ui/Input.jsx'
import { Modal } from '@/shared/ui/Modal.jsx'
import { Select } from '@/shared/ui/Select.jsx'

const currentYear = new Date().getFullYear()

function toDefaults(vehicle, trims) {
  if (!vehicle) {
    return {
      trim_id: trims[0]?.id ?? '',
      dealership_id: '',
      vin: '',
      production_year: String(currentYear),
      exterior_color: '',
      interior_color: '',
      price: '',
      status: VEHICLE_IN_STOCK,
      status_reason: '',
    }
  }
  return {
    trim_id: vehicle.trim_id,
    dealership_id: String(vehicle.dealership_id),
    vin: vehicle.vin,
    production_year: String(vehicle.production_year),
    exterior_color: vehicle.exterior_color,
    interior_color: vehicle.interior_color ?? '',
    price: String(vehicle.price),
    status: vehicle.status ?? VEHICLE_IN_STOCK,
    status_reason: '',
  }
}

/**
 * Create or edit a vehicle of one model. The trim picker only offers that model's trims.
 * `onSubmit(values, { statusChanged })` receives normalized values.
 */
export function VehicleFormModal({
  open,
  vehicle,
  modelName,
  trims,
  dealerships,
  submitting,
  error,
  onSubmit,
  onClose,
}) {
  const isEdit = Boolean(vehicle)
  const lockedStatus = isEdit && !MANUAL_VEHICLE_STATUSES.includes(vehicle.status)
  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(vehicleFormSchema),
    defaultValues: toDefaults(vehicle, trims),
  })

  useEffect(() => {
    if (open) reset(toDefaults(vehicle, trims))
  }, [open, vehicle, trims, reset])

  const selectedStatus = useWatch({ control, name: 'status' })
  const statusChanged = isEdit && !lockedStatus && selectedStatus !== vehicle.status

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={
        isEdit
          ? t('staff.vehicleForm.editTitle', { vin: vehicle.vin })
          : t('staff.vehicleForm.newTitle', { model: modelName })
      }
      className="max-w-2xl"
    >
      <form
        noValidate
        onSubmit={handleSubmit((values) => onSubmit(values, { statusChanged }))}
        className="grid gap-3 sm:grid-cols-2"
      >
        <Select
          id="vehicle-trim"
          className="min-w-0"
          label={t('staff.vehicleForm.trim')}
          required
          error={errors.trim_id?.message}
          {...register('trim_id')}
        >
          {trims.map((trim) => (
            <option key={trim.id} value={trim.id}>
              {trim.name}
            </option>
          ))}
        </Select>
        <Select
          id="vehicle-dealership"
          className="min-w-0"
          label={t('staff.vehicleForm.dealership')}
          required
          error={errors.dealership_id?.message}
          {...register('dealership_id')}
        >
          <option value="">{t('staff.vehicleForm.selectPlaceholder')}</option>
          {dealerships.map((dealership) => (
            <option key={dealership.id} value={dealership.id}>
              {dealership.name}
            </option>
          ))}
        </Select>
        <Input
          id="vehicle-vin"
          label="VIN"
          required
          autoComplete="off"
          className="min-w-0 sm:col-span-2"
          inputClassName="font-mono uppercase"
          error={errors.vin?.message}
          {...register('vin')}
        />
        <Input
          id="vehicle-year"
          className="min-w-0"
          label={t('staff.vehicleForm.year')}
          inputMode="numeric"
          required
          error={errors.production_year?.message}
          {...register('production_year')}
        />
        <Input
          id="vehicle-price"
          className="min-w-0"
          label={t('price.withCurrency', { currency: getCurrency() })}
          inputMode="decimal"
          required
          error={errors.price?.message}
          {...register('price')}
        />
        <Input
          id="vehicle-exterior"
          className="min-w-0"
          label={t('staff.vehicleForm.exteriorColor')}
          required
          error={errors.exterior_color?.message}
          {...register('exterior_color')}
        />
        <Input
          id="vehicle-interior"
          className="min-w-0"
          label={t('staff.vehicleForm.interiorColor')}
          error={errors.interior_color?.message}
          {...register('interior_color')}
        />
        <Select
          id="vehicle-status"
          className="min-w-0"
          label={t('staff.vehicleForm.status')}
          disabled={lockedStatus}
          hint={lockedStatus ? t('staff.vehicleForm.statusLocked') : undefined}
          error={errors.status?.message}
          {...register('status')}
        >
          {(lockedStatus ? [vehicle.status] : MANUAL_VEHICLE_STATUSES).map((status) => (
            <option key={status} value={status}>
              {statusLabel(status)}
            </option>
          ))}
        </Select>
        {statusChanged ? (
          <Input
            id="vehicle-status-reason"
            className="min-w-0"
            label={t('staff.vehicleForm.statusReason')}
            error={errors.status_reason?.message}
            {...register('status_reason')}
          />
        ) : null}

        {error ? (
          <div className="sm:col-span-2">
            <Alert variant="danger">{error}</Alert>
          </div>
        ) : null}
        <div className="mt-1 flex flex-wrap justify-end gap-2 border-t border-[var(--color-border)] pt-3 sm:col-span-2">
          <Button variant="secondary" onClick={onClose}>
            {t('staff.vehicleForm.cancel')}
          </Button>
          <Button type="submit" loading={submitting}>
            {isEdit ? t('staff.vehicleForm.save') : t('staff.vehicleForm.add')}
          </Button>
        </div>
      </form>
    </Modal>
  )
}
