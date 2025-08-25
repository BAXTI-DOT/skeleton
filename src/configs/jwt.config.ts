import { registerAs } from '@nestjs/config'

export declare interface JwtConfig {
  secret: string
  expiration: number
}

export const jwtConfig = registerAs(
  'jwt',
  (): JwtConfig => ({
    secret: process.env.JWT_SECRET ? String(process.env.JWT_SECRET) : undefined,
    expiration: process.env.JWT_EXPIRATION ? Number(process.env.JWT_EXPIRATION) : undefined,
  }),
)
