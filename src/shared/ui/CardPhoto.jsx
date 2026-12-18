export function CardPhoto({ src, onError }) {
  return (
    <div className="relative h-full w-full overflow-hidden bg-[var(--color-surface-subtle)]">
      <img
        src={src}
        alt=""
        onError={onError}
        loading="lazy"
        className="relative block h-full! w-full object-contain"
      />
    </div>
  )
}
