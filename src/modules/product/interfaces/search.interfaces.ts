export interface ProductSearchRequest {
  search?: string
  minPrice?: number
  maxPrice?: number
  category?: string
  limit?: number
  offset?: number
}

export interface ProductSearchEntity {
  id: string
  name: string
  description: string
  price: number
  category: string
  created_by: string
  created_at: string
}

export interface ProductSearchResponse {
  items: ProductSearchEntity[]
  offset: number
  limit: number
}
