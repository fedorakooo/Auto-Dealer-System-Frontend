import { dealershipMapUrl } from '@/features/dealerships/dealershipUtils.js'
import { DescriptionList } from '@/shared/ui/DescriptionList.jsx'
import { Panel } from '@/shared/ui/Panel.jsx'
import { t } from '@/shared/i18n/index.js'

/** Contacts panel of a dealership page: city, address (map link), phone, e-mail and hours. */
export function DealershipContacts({ dealership, cityName }) {
  const mapUrl = dealershipMapUrl(dealership)
  return (
    <Panel title={t('dealerships.detail.contactsTitle')}>
      <DescriptionList
        items={[
          { label: t('dealerships.detail.city'), value: cityName },
          {
            label: t('dealerships.detail.address'),
            value: mapUrl ? (
              <a href={mapUrl} target="_blank" rel="noreferrer" className="link">
                {dealership.address}
              </a>
            ) : (
              dealership.address
            ),
          },
          {
            label: t('dealerships.detail.phone'),
            value: dealership.phone_number ? (
              <a href={`tel:${dealership.phone_number}`} className="link">
                {dealership.phone_number}
              </a>
            ) : null,
          },
          {
            label: t('dealerships.detail.email'),
            value: dealership.email ? (
              <a href={`mailto:${dealership.email}`} className="link">
                {dealership.email}
              </a>
            ) : null,
          },
          { label: t('dealerships.detail.hours'), value: dealership.opening_hours },
        ]}
      />
    </Panel>
  )
}
