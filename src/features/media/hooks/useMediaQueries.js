import { useQuery } from '@tanstack/react-query'
import { fetchMedia } from '@/features/media/mediaService.js'
import { QK } from '@/constants/queryKeys.js'

/** Query key of an owner's media list; dealership photos live under the dealership key. */
export function mediaQueryKey(kind, owner) {
  return kind === 'dealership' ? QK.dealershipMedia(owner.id) : QK.media(kind, owner.id)
}

/** Media of one owner (see MEDIA_KINDS for the `owner` shape). */
export function useMediaQuery(api, kind, owner, { enabled = true } = {}) {
  return useQuery({
    queryKey: mediaQueryKey(kind, owner),
    queryFn: () => fetchMedia(api, kind, owner),
    enabled,
  })
}
