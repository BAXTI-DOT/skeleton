import { Injectable } from '@nestjs/common'
import { PgService } from '@postgres'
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
} from './interfaces'
import { BadRequestException, ConflictException, NotFoundException, RequestTimeoutException } from '@exceptions'
import * as bcrypt from 'bcrypt'
import * as jwt from 'jsonwebtoken'
import type { Transporter } from 'nodemailer'
import * as nodemailer from 'nodemailer'
import { jwtConfig, mailerConfig } from '@configs'

@Injectable()
export class AuthModelService {
  readonly #_pgService: PgService

  private transporter: Transporter

  constructor(pgService: PgService) {
    this.#_pgService = pgService
    this.transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: mailerConfig().SMTP_USER,
        pass: mailerConfig().SMTP_PWD,
      },
    })
  }

  async signUp(payload: SignUpRequest): Promise<SignUpResponse> {
    const user = await this.#_pgService.fetch(
      ` 
        select 
            *
        from users 
            where email = $1
        `,
      payload.email,
    )

    const now = new Date()
    const sentAt = user?.verify_code_send_at ? new Date(user.verify_code_send_at) : new Date()

    const diffMs = now.getTime() - sentAt.getTime()
    const diffMinutes = diffMs / 1000 / 60

    if (user && diffMinutes > 3 && !user.is_verify) {
      await this.#_pgService.fetch(`DELETE FROM users WHERE email = $1`, payload.email)
    } else if (user && diffMinutes < 3 && !user.is_verify) {
      throw new RequestTimeoutException('', 'Please check your email — a verification code has been sent')
    } else if (user) {
      throw new ConflictException('', 'User with this email already exists')
    }

    payload.password = await bcrypt.hash(payload.password, 10)

    const verifyCode = Math.floor(100000 + Math.random() * 900000)

    await this.#_pgService.fetch(
      `insert into 
            users (email, password_hash, name, last_verify_code, verify_code_send_at) 
        values ($1, $2, $3, $4, $5) 
            returning id, email, name`,
      payload.email,
      payload.password,
      payload.name,
      verifyCode,
      new Date(),
    )

    await this.sendMail(payload.email, verifyCode)

    return {
      message: `Verification code has been sent to ${payload.email}. The code will expire in 3 minutes.`,
    }
  }

  async login(payload: LoginRequest): Promise<LoginResponse> {
    const user = await this.#_pgService.fetch(
      `
        select 
            *
        from users 
            where email = $1
        `,
      payload.email,
    )

    if (!user) {
      throw new NotFoundException('', 'User not found')
    }

    const isPasswordValid = await bcrypt.compare(payload.password, user?.password_hash)

    if (!isPasswordValid) {
      throw new NotFoundException('', 'User not found')
    }
    return this.generateTokens(user.id)
  }

  async verifyCode(payload: VerifyCodeRequest) {
    const user = await this.#_pgService.fetch(
      `
        select 
            *
        from users 
            where email = $1
        `,

      payload.email,
    )

    if (!user) {
      throw new NotFoundException('', 'User not found')
    }

    const now = new Date()
    const sentAt = new Date(user ?? user.verify_code_send_at)

    const diffMs = now.getTime() - sentAt.getTime()
    const diffMinutes = diffMs / 1000 / 60

    if (diffMinutes > 3 || user.verify_attempt_count >= 3) {
      await this.#_pgService.fetch(`DELETE FROM users WHERE email = $1`, payload.email)
      throw new BadRequestException('', 'Verification expired or too many attempts. Please sign up again.')
    }

    if (payload.code !== user.last_verify_code) {
      await this.#_pgService.fetch(
        `
      UPDATE users
      SET verify_attempt_count = verify_attempt_count + 1
      WHERE email = $1
      `,
        payload.email,
      )
      throw new BadRequestException('', 'Verification code is incorrect.')
    } else {
      await this.#_pgService.fetch(
        `
      UPDATE users
      SET is_verify = true
      WHERE email = $1
      `,
        payload.email,
      )
    }

    return this.generateTokens(user.id)
  }

  async revoveryPasswordSendCode(payload: SendVerifyCodeRequest): Promise<SendVerifyCodeResponse> {
    const user = await this.#_pgService.fetch(
      ` 
        select 
            *
        from users 
            where email = $1
        `,
      payload.email,
    )

    if (!user) {
      throw new NotFoundException('', 'User with this email not found')
    }

    const verifyCode = Math.floor(100000 + Math.random() * 900000)

    await this.#_pgService.fetch(
      ` UPDATE users
      SET  verify_attempt_count = 0 , last_verify_code = $2 , verify_code_send_at = $3 
      WHERE email = $1`,
      payload.email,
      verifyCode,
      new Date(),
    )

    await this.sendMail(payload.email, verifyCode)

    return {
      message: `Verification code has been sent to ${payload.email}. The code will expire in 3 minutes.`,
    }
  }

  async changePassword(payload: ChangePasswordRequest): Promise<ChangePasswordResponse> {
    const user = await this.#_pgService.fetch(
      `
        select 
            *
        from users 
            where email = $1
        `,

      payload.email,
    )

    if (!user) {
      throw new NotFoundException('', 'User not found')
    }

    const now = new Date()
    const sentAt = new Date(user.verify_code_send_at)

    const diffMs = now.getTime() - sentAt.getTime()
    const diffMinutes = diffMs / 1000 / 60

    if (diffMinutes > 3 || user.verify_attempt_count >= 3) {
      throw new BadRequestException('', 'Verification expired or too many attempts. Please sign up again.')
    }

    if (payload.verify_code !== user.last_verify_code) {
      await this.#_pgService.fetch(
        `
      UPDATE users
      SET verify_attempt_count = verify_attempt_count + 1
      WHERE email = $1
      `,
        payload.email,
      )
      throw new BadRequestException('', 'Verification code is incorrect.')
    } else {
      const new_password = await bcrypt.hash(payload.new_password, 10)
      await this.#_pgService.fetch(
        ` UPDATE users
      SET password_hash = $2  
      WHERE email = $1`,
        payload.email,
        new_password,
      )
    }

    return this.generateTokens(user.id)
  }
  async sendMail(email: string, code: number): Promise<void> {
    await this.transporter.sendMail({
      from: 'Check Verify From Products App',
      to: email,
      subject: 'Verify code',
      html: `<div>
          <h1>Your verify code</h1>

          <p>${code}</p>
       
      </div>`,
    })
  }

  generateTokens(userId: string): LoginResponse {
    const access_token = this.#_generateToken(userId, 'access')
    const refresh_token = this.#_generateToken(userId, 'refresh')
    return { access_token, refresh_token }
  }

  #_generateToken(userId: string, type: 'access' | 'refresh'): string {
    const payload = { sub: userId, type }
    const secret = jwtConfig().secret
    const expiration = jwtConfig().expiration
    const expiresIn = type === 'access' ? (expiration ? expiration : 3600) : '7d'
    return jwt.sign(payload, secret, { expiresIn })
  }

  verifyToken(token: string): { sub: string; type: 'access' | 'refresh' } {
    const secret = jwtConfig().secret
    return jwt.verify(token, secret) as { sub: string; type: 'access' | 'refresh' }
  }
}
