import { useEffect, useMemo, useRef } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import markerIcon from 'leaflet/dist/images/marker-icon.png'
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png'
import markerShadow from 'leaflet/dist/images/marker-shadow.png'
import { t } from '@/shared/i18n/index.js'

const icon = L.icon({
  iconUrl: markerIcon,
  iconRetinaUrl: markerIcon2x,
  shadowUrl: markerShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  shadowSize: [41, 41],
})

export function DealershipMap({ dealerships, selectedId, onSelect }) {
  const containerRef = useRef(null)
  const markersRef = useRef(new Map())
  const points = useMemo(
    () =>
      dealerships.flatMap((item) => {
        if (
          item.latitude == null ||
          item.longitude == null ||
          item.latitude === '' ||
          item.longitude === ''
        )
          return []
        const lat = Number(item.latitude)
        const lon = Number(item.longitude)
        return Number.isFinite(lat) &&
          Number.isFinite(lon) &&
          Math.abs(lat) <= 90 &&
          Math.abs(lon) <= 180
          ? [{ id: item.id, name: item.name, lat, lon }]
          : []
      }),
    [dealerships]
  )

  useEffect(() => {
    if (!points.length) return undefined
    const map = L.map(containerRef.current, { scrollWheelZoom: false })
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    }).addTo(map)
    const markers = new Map()
    points.forEach((point) => {
      const marker = L.marker([point.lat, point.lon], { icon, title: point.name, alt: point.name })
        .addTo(map)
        .on('click', () => onSelect(point.id))
      markers.set(point.id, marker)
    })
    markersRef.current = markers
    map.fitBounds(
      points.map(({ lat, lon }) => [lat, lon]),
      { padding: [30, 30], maxZoom: 14 }
    )
    return () => {
      markersRef.current = new Map()
      map.remove()
    }
  }, [points, onSelect])

  useEffect(() => {
    markersRef.current.forEach((marker, id) => {
      marker.setOpacity(id === selectedId ? 1 : 0.7)
      marker.setZIndexOffset(id === selectedId ? 1000 : 0)
    })
  }, [points, selectedId])

  return points.length ? (
    <div
      ref={containerRef}
      role="region"
      aria-label={t('home.dealerships.mapLabel')}
      className="z-0 h-80 min-w-0 overflow-hidden rounded-xl bg-[var(--color-surface-subtle)] lg:h-full lg:min-h-[30rem]"
    />
  ) : (
    <div className="min-h-80 rounded-xl bg-[var(--color-surface-subtle)] p-8 text-[var(--color-text-muted)]">
      {t('home.dealerships.noCoordinates')}
    </div>
  )
}
