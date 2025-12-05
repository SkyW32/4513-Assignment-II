import type { ShippingOption } from '../types'

export const shippingOptions: ShippingOption[] = [
  { id: 'standard', label: 'Standard', eta: '4-6 business days', price: 0 },
  { id: 'express', label: 'Express', eta: '2-3 business days', price: 12 },
  { id: 'priority', label: 'Priority', eta: 'Next business day', price: 25 },
]

export const FREE_SHIPPING_THRESHOLD = 250

