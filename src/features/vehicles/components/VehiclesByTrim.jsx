import { Link } from 'react-router-dom'
import { ROUTES } from '@/constants/routes.js'
import { formatPrice } from '@/lib/format.js'
import { t } from '@/shared/i18n/index.js'
import { Button } from '@/shared/ui/Button.jsx'
import { Panel } from '@/shared/ui/Panel.jsx'
import { StatusBadge } from '@/shared/ui/StatusBadge.jsx'
import { DataTable } from '@/shared/ui/Table.jsx'

function buildColumns({ dealershipName, onEdit, onDelete }) {
  return [
    {
      key: 'vin',
      header: 'VIN',
      render: (v) => (
        <Link to={ROUTES.vehicleDetail(v.model_id, v.id)} className="link font-mono text-xs">
          {v.vin}
        </Link>
      ),
    },
    { key: 'production_year', header: t('staff.catalog.columns.year') },
    {
      key: 'colors',
      header: t('staff.catalog.columns.color'),
      render: (v) => [v.exterior_color, v.interior_color].filter(Boolean).join(' / '),
    },
    {
      key: 'dealership',
      header: t('staff.catalog.columns.dealership'),
      render: (v) => dealershipName(v.dealership_id),
    },
    {
      key: 'price',
      header: t('staff.catalog.columns.price'),
      className: 'text-right [font-variant-numeric:tabular-nums]',
      render: (v) => formatPrice(v.price),
    },
    {
      key: 'status',
      header: t('staff.catalog.columns.status'),
      render: (v) => <StatusBadge status={v.status} />,
    },
    {
      key: 'actions',
      header: <span className="sr-only">{t('staff.catalog.columns.actions')}</span>,
      // `relative` keeps the absolutely positioned sr-only label inside the scroll container.
      className: 'relative text-right',
      render: (v) => (
        <div className="flex min-w-36 flex-wrap items-center justify-end gap-2">
          <Button size="sm" variant="secondary" onClick={() => onEdit(v)}>
            {t('staff.catalog.edit')}
          </Button>
          <Link to={ROUTES.staffMediaOf(v.model_id, v.id)} className="link self-center text-sm">
            {t('staff.catalog.photos')}
          </Link>
          <Button size="sm" variant="ghost" onClick={() => onDelete(v)}>
            {t('staff.catalog.delete')}
          </Button>
        </div>
      ),
    },
  ]
}

/** Staff table of a model's vehicles, one panel per trim (trims without cars stay listed). */
export function VehiclesByTrim({ trims, vehicles, dealerships, onEdit, onDelete }) {
  const dealershipName = (id) => dealerships.find((d) => d.id === id)?.name ?? `#${id}`
  const columns = buildColumns({ dealershipName, onEdit, onDelete })

  return (
    <>
      {trims.map((trim) => {
        const rows = vehicles.filter((v) => v.trim_id === trim.id)
        return (
          <Panel
            key={trim.id}
            title={trim.name}
            description={
              rows.length
                ? t('staff.catalog.trimVehicles', { count: rows.length })
                : t('staff.catalog.noVehicles')
            }
            padded={false}
          >
            {rows.length ? (
              <DataTable
                caption={t('staff.catalog.trimCaption', { name: trim.name })}
                columns={columns}
                rows={rows}
                getRowKey={(row) => row.id}
                className="border-0"
              />
            ) : null}
          </Panel>
        )
      })}
    </>
  )
}
