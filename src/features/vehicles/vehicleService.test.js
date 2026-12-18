import { describe, expect, it, vi } from 'vitest'
import { searchVehicles } from './vehicleService.js'

describe('catalogue API', () => {
  it('passes active catalogue filters and pagination to the vehicles endpoint', async () => {
    const get = vi.fn().mockResolvedValue({ data: { vehicles: [], total: 0 } })
    await searchVehicles({ get }, { page: 2, limit: 12, model_name: 'Nova', is_active: true })
    expect(get).toHaveBeenCalledWith('/vehicles', { params: { page: 2, limit: 12, model_name: 'Nova', is_active: true } })
  })
})
