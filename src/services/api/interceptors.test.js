import { beforeEach, describe, expect, it, vi } from 'vitest'
vi.mock('axios', () => ({ default: { post: vi.fn() } }))
import axios from 'axios'
import { attachAuthInterceptors } from './interceptors.js'

function interceptorHost() {
  const handlers = []
  return {
    interceptors: { request: { use: vi.fn() }, response: { use: (_ok, failure) => handlers.push(failure) } },
    handlers,
  }
}

describe('authentication refresh', () => {
  beforeEach(() => vi.clearAllMocks())

  it('refreshes once and retries the original request with the new token', async () => {
    const host = Object.assign(vi.fn().mockResolvedValue({ data: { ok: true } }), interceptorHost())
    axios.post.mockResolvedValue({ data: { access_token: 'new-access', refresh_token: 'new-refresh' } })
    const persistTokens = vi.fn()
    attachAuthInterceptors(host, { getAccessToken: () => 'access', getRefreshToken: () => 'refresh', persistTokens, clearAuth: vi.fn(), baseURL: 'http://api' })
    await expect(host.handlers[0]({ config: { url: '/vehicles' }, response: { status: 401 } })).resolves.toEqual({ data: { ok: true } })
    expect(axios.post).toHaveBeenCalledOnce()
    expect(persistTokens).toHaveBeenCalledWith({ access_token: 'new-access', refresh_token: 'new-refresh' })
    expect(host).toHaveBeenCalledWith(expect.objectContaining({ headers: { Authorization: 'Bearer new-access' } }))
  })

  it('does not refresh an already retried 401 request', async () => {
    const host = interceptorHost()
    attachAuthInterceptors(host, { getAccessToken: () => 'access', getRefreshToken: () => 'refresh', persistTokens: vi.fn(), clearAuth: vi.fn(), baseURL: 'http://api' })
    const error = { config: { url: '/vehicles', _retry: true }, response: { status: 401 } }
    await expect(host.handlers[0](error)).rejects.toBe(error)
  })
})
