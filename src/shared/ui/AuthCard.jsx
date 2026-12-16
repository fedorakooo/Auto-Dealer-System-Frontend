/** Centered form shell shared by the sign-in and registration pages. */
export function AuthCard({ title, children, footer }) {
  return (
    <div className="mx-auto w-full max-w-md py-4 sm:py-8">
      <section
        aria-labelledby="auth-title"
        className="border border-[var(--color-border)] bg-[var(--color-surface)] p-5 sm:p-8"
      >
        <h1
          id="auth-title"
          className="mb-6 text-2xl font-medium tracking-tight wrap-anywhere sm:text-3xl"
        >
          {title}
        </h1>
        {children}
        {footer ? (
          <p className="mt-6 mb-0 border-t border-[var(--color-border)] pt-4 text-sm wrap-anywhere text-[var(--color-text-muted)]">
            {footer}
          </p>
        ) : null}
      </section>
    </div>
  )
}
