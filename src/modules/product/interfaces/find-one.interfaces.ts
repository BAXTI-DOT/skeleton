export interface ProductFindOneRequest {
  id: string
}

export interface ProductFindOneResponse {
  id: string
  name: string
  description: string
  price: number
  category: string
  created_by: string
  created_at: string
}
