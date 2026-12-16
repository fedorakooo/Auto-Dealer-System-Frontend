import { Link } from 'react-router-dom'
import { ROUTES } from '@/constants/routes.js'
import { Container } from '@/shared/ui/Container.jsx'
import { Brand } from '@/shared/ui/Brand.jsx'
import { useBrand } from '@/features/brand/brandContext.js'
import { ContactList, SocialLinks } from '@/features/brand/components/ContactList.jsx'
import { t, localize } from '@/shared/i18n/index.js'

const footerLinkClass =
  'wrap-anywhere text-[var(--color-on-primary)] underline-offset-4 hover:underline focus-visible:outline-[var(--color-on-primary)]!'
const headingClass = 'mb-0 text-sm font-medium wrap-anywhere text-[var(--color-on-primary)]'

export function Footer() {
  const brand = useBrand()
  const { contacts } = brand
  return (
    <footer className="bg-[var(--color-primary)] text-[var(--color-on-primary)]">
      <Container className="py-16 sm:py-24">
        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-4 [&>*]:min-w-0">
          <div className="max-w-xs">
            <Brand
              showTagline={false}
              alwaysShowName
              className="focus-visible:outline-[var(--color-on-primary)]!"
            />
          </div>

          <nav aria-label={t('layout.footer.navLabel')}>
            <h2 className={headingClass}>{t('layout.footer.navigation')}</h2>
            <ul className="m-0 mt-3 list-none space-y-2 p-0 text-sm">
              <li>
                <Link to={ROUTES.models} className={footerLinkClass}>
                  {t('layout.footer.models')}
                </Link>
              </li>
              <li>
                <Link to={ROUTES.vehicles} className={footerLinkClass}>
                  {t('layout.footer.vehicles')}
                </Link>
              </li>
              <li>
                <Link to={ROUTES.dealerships} className={footerLinkClass}>
                  {t('layout.footer.dealerships')}
                </Link>
              </li>
              <li>
                <Link to={ROUTES.company} className={footerLinkClass}>
                  {t('layout.footer.company')}
                </Link>
              </li>
            </ul>
          </nav>

          <div>
            <h2 className={headingClass}>{t('layout.footer.workingHours')}</h2>
            <ul className="m-0 mt-3 list-none space-y-2 p-0 text-sm wrap-anywhere text-[var(--color-on-primary)]">
              {contacts.working_hours.map((row) => (
                <li key={localize(row.days)}>
                  {localize(row.days)}: {localize(row.hours)}
                </li>
              ))}
              {contacts.service_hours_note ? (
                <li className="pt-1 text-xs text-[var(--color-on-primary)]">
                  {localize(contacts.service_hours_note)}
                </li>
              ) : null}
            </ul>
          </div>

          <div>
            <h2 className={headingClass}>{t('layout.footer.contacts')}</h2>
            <ContactList
              className="mt-4 space-y-3 text-sm wrap-anywhere text-[var(--color-on-primary)]"
              linkClassName={footerLinkClass}
              iconClassName="size-4 shrink-0 text-[var(--color-on-primary)]"
            />
            <SocialLinks className="mt-4 text-sm" linkClassName={footerLinkClass} />
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-2 border-t border-current/25 pt-6 text-xs wrap-anywhere text-[var(--color-on-primary)] md:flex-row md:items-center md:justify-between">
          <p className="mb-0 text-current">
            © {new Date().getFullYear()} {brand.legal_name}
          </p>
          {contacts.location_line ? (
            <p className="mb-0 text-current">{localize(contacts.location_line)}</p>
          ) : null}
        </div>
      </Container>
    </footer>
  )
}
