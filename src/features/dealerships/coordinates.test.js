import { describe, expect, it } from 'vitest'
import { dealershipInfoFormSchema } from '@/features/dealerships/schemas.js'
import { dealershipMapUrl } from '@/features/dealerships/dealershipUtils.js'

const form = { description: '', phone_number: '', email: '', opening_hours: '' }

describe('dealership coordinates', () => {
  it('requires both coordinates and validates geographic ranges', () => {
    expect(
      dealershipInfoFormSchema.safeParse({ ...form, latitude: '', longitude: '0' }).success
    ).toBe(false)
    expect(
      dealershipInfoFormSchema.safeParse({ ...form, latitude: '91', longitude: '0' }).success
    ).toBe(false)
    expect(
      dealershipInfoFormSchema.safeParse({ ...form, latitude: '0', longitude: '181' }).success
    ).toBe(false)
    expect(
      dealershipInfoFormSchema.safeParse({ ...form, latitude: '0', longitude: '0' }).success
    ).toBe(true)
  })

  it('supports zero coordinates in map links', () => {
    expect(dealershipMapUrl({ latitude: 0, longitude: 0 })).toContain('mlat=0&mlon=0')
    expect(dealershipMapUrl({ latitude: 91, longitude: 0 })).toBeNull()
  })
})
