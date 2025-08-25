import { registerAs } from '@nestjs/config'

export declare interface MailerConfig {
  SMTP_USER: string
  SMTP_PWD: string
}

export const mailerConfig = registerAs(
  'mailer',
  (): MailerConfig => ({
    SMTP_USER: process.env.SMTP_USER ? String(process.env.SMTP_USER) : undefined,
    SMTP_PWD: process.env.SMTP_PWD ? String(process.env.SMTP_PWD) : '',
  }),
)
