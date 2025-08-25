export interface ProductCreateRequest {
  name: string
  description?: string
  price: number
  category?: string
  userId: string
}

export interface ProductCreateResponse {
  id: string
}
