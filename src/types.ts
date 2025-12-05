export interface ProductColor {
  name: string
  hex: string
}

export interface ProductSales {
  domestic: number
  international: number
  total: number
}

export type ProductCategory =
  | 'Accessories'
  | 'Bottoms'
  | 'Dresses'
  | 'Intimates'
  | 'Jumpsuits'
  | 'Loungewear'
  | 'Outerwear'
  | 'Shoes'
  | 'Sweaters'
  | 'Swimwear'
  | 'Tops'

export interface Product {
  id: string
  name: string
  gender: 'mens' | 'womens'
  category: ProductCategory | string
  description: string
  price: number
  cost: number
  color: ProductColor[]
  sizes: string[]
  material: string
  sales: ProductSales
}

export interface ProductWithMetrics extends Product {
  grossMargin: number
  profit: number
  inventoryTurns: number
  monthlySales: Array<{ month: string; units: number }>
}

export interface CartItem {
  id: string
  product: Product
  size: string
  color: string
  quantity: number
}

export interface ShippingOption {
  id: string
  label: string
  eta: string
  price: number
}

export type Destination = 'canada' | 'us' | 'international'

export type SortOption = 'featured' | 'name' | 'price' | 'category'

export interface FilterState {
  gender: string[]
  category: string[]
  sizes: string[]
  colors: string[]
}

