import { endpoints } from '@/services/api/endpoints.js'

export async function fetchDealerships(api, params = {}) {
  const { data } = await api.get(endpoints.dealerships, { params })
  return data
}

export async function fetchActiveDealerships(api) {
  const { data } = await api.get(`${endpoints.dealerships}/active`)
  return data
}

export async function fetchDealership(api, id) {
  const { data } = await api.get(endpoints.dealership(id))
  return data
}

export async function fetchManagedDealerships(api) {
  const { data } = await api.get(endpoints.dealershipsManaged)
  return data
}

export async function updateDealership(api, id, body) {
  const { data } = await api.patch(endpoints.dealership(id), body)
  return data
}

export async function fetchDealershipReviews(api, id, params = {}) {
  const { data } = await api.get(endpoints.dealershipReviews(id), { params })
  return data
}

export async function createDealershipReview(api, id, body) {
  const { data } = await api.post(endpoints.dealershipReviews(id), body)
  return data
}

export async function updateDealershipReview(api, id, reviewId, body) {
  const { data } = await api.patch(endpoints.dealershipReview(id, reviewId), body)
  return data
}

export async function deleteDealershipReview(api, id, reviewId) {
  await api.delete(endpoints.dealershipReview(id, reviewId))
}

export async function setDealershipReviewVisibility(api, id, reviewId, isHidden) {
  const { data } = await api.patch(endpoints.dealershipReviewVisibility(id, reviewId), {
    is_hidden: isHidden,
  })
  return data
}

export async function addDealershipReviewComment(api, id, reviewId, body) {
  const { data } = await api.post(endpoints.dealershipReviewComments(id, reviewId), { body })
  return data
}

export async function deleteDealershipReviewComment(api, id, reviewId, commentId) {
  await api.delete(endpoints.dealershipReviewComment(id, reviewId, commentId))
}
