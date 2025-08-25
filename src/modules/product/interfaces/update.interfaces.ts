export interface ProductUpdateRequest {
  name: string
  description?: string
  price: number
  created_by?: string
  category?: string
}

export interface ProductUpdateResponse {
  id: string
}
