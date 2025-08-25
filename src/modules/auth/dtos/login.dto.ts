import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger'
import { IsEmail, IsString } from 'class-validator'
import type { LoginRequest, LoginResponse } from '../interfaces'

export class LoginRequestDto implements LoginRequest {
  @ApiPropertyOptional({
    format: 'string',
  })
  @IsEmail()
  @IsString()
  email: string

  @ApiPropertyOptional({
    format: 'string',
  })
  @IsString()
  password: string
}
export class LoginResponseDto implements LoginResponse {
  @ApiProperty({
    format: 'string',
  })
  access_token: string

  @ApiProperty({
    format: 'string',
  })
  refresh_token: string
}
