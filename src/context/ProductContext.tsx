import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react'
import type { ReactNode } from 'react'

import type { Product, ProductWithMetrics } from '../types'
import { withMetrics } from '../utils/sales'

const PRODUCT_URL =
  'https://gist.githubusercontent.com/rconnolly/d37a491b50203d66d043c26f33dbd798/raw/37b5b68c527ddbe824eaed12073d266d5455432a/clothing-compact.json'

interface ProductContextValue {
  products: ProductWithMetrics[]
  loading: boolean
  error: string | null
  refresh: () => Promise<void>
  getProductById: (id: string) => ProductWithMetrics | undefined
}

const ProductContext = createContext<ProductContextValue | undefined>(undefined)

export const ProductProvider = ({ children }: { children: ReactNode }) => {
  const [products, setProducts] = useState<ProductWithMetrics[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchProducts = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const response = await fetch(PRODUCT_URL)
      if (!response.ok) {
        throw new Error('Unable to load products')
      }
      const payload: Product[] = await response.json()
      const enriched = payload.map(withMetrics)
      setProducts(enriched)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unexpected error')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchProducts()
  }, [fetchProducts])

  const value = useMemo<ProductContextValue>(
    () => ({
      products,
      loading,
      error,
      refresh: fetchProducts,
      getProductById: (id: string) => products.find((product) => product.id === id),
    }),
    [products, loading, error, fetchProducts]
  )

  return <ProductContext.Provider value={value}>{children}</ProductContext.Provider>
}

export const useProducts = () => {
  const ctx = useContext(ProductContext)
  if (!ctx) {
    throw new Error('useProducts must be used within ProductProvider')
  }
  return ctx
}

