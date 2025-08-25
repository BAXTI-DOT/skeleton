import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger'
import { IsEmail, IsNumber, IsString, MinLength } from 'class-validator'
import type { ChangePasswordRequest, ChangePasswordResponse } from '../interfaces'

export class ChangePasswordRequestDto implements ChangePasswordRequest {
  @ApiPropertyOptional({
    format: 'string',
  })
  @IsEmail()
  @IsString()
  email: string

  @ApiPropertyOptional({
    format: 'number',
  })
  @MinLength(5)
  @IsNumber()
  verify_code: number

  @ApiPropertyOptional({
    format: 'string',
  })
  @MinLength(6)
  @IsString()
  new_password: string
}
export class ChangePasswordResponseDto implements ChangePasswordResponse {
  @ApiProperty({
    format: 'string',
  })
  access_token: string

  @ApiProperty({
    format: 'string',
  })
  refresh_token: string
}
