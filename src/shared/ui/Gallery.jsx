import { useState } from 'react'
import clsx from 'clsx'
import { Icon } from '@/shared/ui/Icon.jsx'
import { t } from '@/shared/i18n/index.js'

/** Main image with a thumbnail strip. `photos` is a list of resolved URLs. */
export function Gallery({ photos, alt, className }) {
  const [selected, setSelected] = useState(0)
  const [failedPhotos, setFailedPhotos] = useState([])
  const active = Math.min(selected, Math.max(photos.length - 1, 0))

  return (
    <div className={clsx('min-w-0', className)}>
      <div className="aspect-[16/10] overflow-hidden border border-[var(--color-border)] bg-[var(--color-surface-subtle)]">
        {photos.length && !failedPhotos.includes(photos[active]) ? (
          <img
            src={photos[active]}
            alt={alt}
            onError={() => setFailedPhotos((failed) => [...failed, photos[active]])}
            className="h-full! w-full object-cover"
          />
        ) : (
          <div
            className="grid h-full place-items-center text-[var(--color-text-muted)]"
            role="img"
            aria-label={t('common.gallery.noPhoto')}
          >
            <Icon name="car" className="size-12" />
          </div>
        )}
      </div>
      {photos.length > 1 ? (
        <ul className="m-0 mt-3 grid list-none grid-cols-[repeat(auto-fill,minmax(3.75rem,5rem))] gap-3 p-0">
          {photos.map((photo, index) => (
            <li key={photo}>
              <button
                type="button"
                onClick={() => setSelected(index)}
                aria-label={t('common.gallery.showPhoto', {
                  index: index + 1,
                  total: photos.length,
                })}
                aria-pressed={index === active}
                className={clsx(
                  'block w-full cursor-pointer border-2 p-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus)]',
                  index === active
                    ? 'border-[var(--color-accent-strong)]'
                    : 'border-transparent hover:border-[var(--color-control-border)]'
                )}
              >
                {failedPhotos.includes(photo) ? (
                  <span className="grid aspect-[4/3] min-h-11 place-items-center bg-[var(--color-surface-subtle)] text-[var(--color-text-muted)]">
                    <Icon name="car" className="size-6" />
                  </span>
                ) : (
                  <img
                    src={photo}
                    onError={() => setFailedPhotos((failed) => [...failed, photo])}
                    alt=""
                    className="aspect-[4/3] min-h-11 w-full object-cover"
                    loading="lazy"
                  />
                )}
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  )
}
