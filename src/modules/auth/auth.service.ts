import { Injectable } from '@nestjs/common'
import type {
  ChangePasswordRequest,
  ChangePasswordResponse,
  LoginRequest,
  LoginResponse,
  SendVerifyCodeRequest,
  SendVerifyCodeResponse,
  SignUpRequest,
  SignUpResponse,
  VerifyCodeRequest,
  VerifyCodeResponse,
} from './interfaces'
import { AuthModelService } from './auth.model'

@Injectable()
export class AuthService {
  readonly #_authModel: AuthModelService

  constructor(authModel: AuthModelService) {
    this.#_authModel = authModel
  }

  async signUp(payload: SignUpRequest): Promise<SignUpResponse> {
    const response = await this.#_authModel.signUp(payload)
    return response ?? null
  }

  async login(payload: LoginRequest): Promise<LoginResponse> {
    const tokens = await this.#_authModel.login(payload)
    return tokens ?? null
  }

  async verifyCode(payload: VerifyCodeRequest): Promise<VerifyCodeResponse> {
    const tokens = await this.#_authModel.verifyCode(payload)
    return tokens ?? null
  }

  async sendVerifyCodeForRecoveryPassword(payload: SendVerifyCodeRequest): Promise<SendVerifyCodeResponse> {
    const response = await this.#_authModel.revoveryPasswordSendCode(payload)
    return response ?? null
  }

  async changePassword(payload: ChangePasswordRequest): Promise<ChangePasswordResponse> {
    const tokens = await this.#_authModel.changePassword(payload)
    return tokens ?? null
  }
}
