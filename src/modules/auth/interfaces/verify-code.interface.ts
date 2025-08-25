export interface VerifyCodeRequest {
  email: string
  code: number
}

export interface VerifyCodeResponse {
  access_token: string
  refresh_token: string
}
