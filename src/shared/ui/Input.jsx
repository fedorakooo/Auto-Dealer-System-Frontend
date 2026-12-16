import { useState } from 'react'
import clsx from 'clsx'
import { Field, fieldControlClass } from '@/shared/ui/Field.jsx'
import { Icon } from '@/shared/ui/Icon.jsx'
import { t } from '@/shared/i18n/index.js'

export function Input({ id, label, error, hint, required, className, inputClassName, ...rest }) {
  return (
    <Field
      id={id}
      label={label}
      error={error}
      hint={hint}
      required={required}
      className={className}
    >
      {(aria) => (
        <input
          className={clsx(fieldControlClass, 'min-h-11', inputClassName)}
          {...aria}
          {...rest}
        />
      )}
    </Field>
  )
}

/** Password input with a built-in show/hide toggle that stays aligned when errors appear. */
export function PasswordInput({ id, label, error, hint, required, className, ...rest }) {
  const [visible, setVisible] = useState(false)
  return (
    <Field
      id={id}
      label={label}
      error={error}
      hint={hint}
      required={required}
      className={className}
    >
      {(aria) => (
        <div className="relative">
          <input
            className={clsx(fieldControlClass, 'min-h-11 pr-11')}
            type={visible ? 'text' : 'password'}
            {...aria}
            {...rest}
          />
          <button
            type="button"
            className="absolute inset-y-px right-px flex w-11 cursor-pointer items-center justify-center text-[var(--color-text-muted)] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[var(--color-focus)] enabled:hover:bg-[var(--color-surface-subtle)] enabled:hover:text-[var(--color-text)] disabled:cursor-not-allowed"
            onClick={() => setVisible((value) => !value)}
            aria-label={visible ? t('common.password.hide') : t('common.password.show')}
            aria-pressed={visible}
            disabled={rest.disabled}
          >
            <Icon name={visible ? 'eyeOff' : 'eye'} className="h-5 w-5" />
          </button>
        </div>
      )}
    </Field>
  )
}
