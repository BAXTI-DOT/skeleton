import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger'
import { IsEmail, IsString, MinLength } from 'class-validator'
import type { SignUpRequest, SignUpResponse } from '../interfaces'

export class SignUpRequestDto implements SignUpRequest {
  @ApiPropertyOptional({
    format: 'string',
  })
  @IsEmail()
  @IsString()
  email: string

  @ApiPropertyOptional({
    format: 'string',
  })
  @MinLength(6)
  @IsString()
  password: string

  @ApiPropertyOptional({
    format: 'string',
  })
  @IsString()
  name: string
}
export class SignUpResponseDto implements SignUpResponse {
  @ApiProperty({
    format: 'string',
  })
  message: string
}
