import { ContactList, SocialLinks } from '@/features/brand/components/ContactList.jsx'
import { t } from '@/shared/i18n/index.js'

export function ContactBlock() {
  return (
    <section className="min-w-0">
      <h2 className="m-0 text-2xl font-normal tracking-tight sm:text-3xl">
        {t('company.headOffice')}
      </h2>
      <ContactList
        showHours
        className="mt-8 space-y-5 border-t border-[var(--color-border-strong)] pt-5 text-sm leading-relaxed text-[var(--color-text-muted)]"
        linkClassName="text-[var(--color-text)] underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus)]"
        iconClassName="text-[var(--color-text-muted)]"
      />
      <SocialLinks
        className="mt-4 text-sm"
        linkClassName="text-[var(--color-text)] underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus)]"
      />
    </section>
  )
}
