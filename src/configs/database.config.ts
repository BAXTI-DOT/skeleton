import { registerAs } from '@nestjs/config'

export declare interface DatabaseConfig {
  url?: string
}

export const databaseConfig = registerAs(
  'database',
  (): DatabaseConfig => ({
    url: process.env.DATABASE_URL ? String(process.env.DATABASE_URL) : undefined,
  }),
)
