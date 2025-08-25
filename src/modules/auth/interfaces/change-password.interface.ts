export interface ChangePasswordRequest {
  email: string
  verify_code: number
  new_password: string
}

export interface ChangePasswordResponse {
  access_token: string
  refresh_token: string
}
