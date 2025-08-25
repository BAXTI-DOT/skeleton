import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger'
import { IsEmail, IsNumber, IsString } from 'class-validator'
import type { VerifyCodeRequest, VerifyCodeResponse } from '../interfaces'

export class VerifyCodeRequestDto implements VerifyCodeRequest {
  @ApiPropertyOptional({
    format: 'string',
  })
  @IsEmail()
  @IsString()
  email: string

  @ApiPropertyOptional({
    format: 'number',
  })
  @IsNumber()
  code: number
}
export class VerifyCodeResponseDto implements VerifyCodeResponse {
  @ApiProperty({
    format: 'string',
  })
  access_token: string

  @ApiProperty({
    format: 'string',
  })
  refresh_token: string
}
