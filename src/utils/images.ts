import type { Product } from '../types'

const baseCollections: Record<string, string> = {
  womens: '404339/800x800',
  mens: '888146/800x800',
}

const hashId = (id: string) =>
  id.split('').reduce((acc, char, idx) => acc + char.charCodeAt(0) * (idx + 7), 0)

export const productImage = (product: Product) => {
  const collection = product.gender === 'mens' ? baseCollections.mens : baseCollections.womens
  return `https://source.unsplash.com/collection/${collection}?sig=${hashId(product.id)}`
}

