import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger'
import { IsEmail, IsString } from 'class-validator'
import type { SendVerifyCodeRequest, SendVerifyCodeResponse } from '../interfaces'

export class SendVerifyCodeRequesDto implements SendVerifyCodeRequest {
  @ApiPropertyOptional({
    format: 'string',
  })
  @IsEmail()
  @IsString()
  email: string
}
export class SendVerifyCodeResponseDto implements SendVerifyCodeResponse {
  @ApiProperty({
    format: 'string',
  })
  message: string
}
