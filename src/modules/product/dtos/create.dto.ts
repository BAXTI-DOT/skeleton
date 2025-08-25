import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger'
import { IsString, IsNotEmpty, IsNumber, IsOptional } from 'class-validator'
import type { ProductCreateRequest, ProductCreateResponse } from '../interfaces'

export class ProductCreateRequestDto implements ProductCreateRequest {
  @ApiProperty({
    format: 'string',
  })
  @IsString()
  @IsNotEmpty()
  name: string

  @ApiPropertyOptional({
    format: 'string',
  })
  @IsString()
  @IsOptional()
  description?: string

  @ApiProperty({
    format: 'number',
  })
  @IsNumber()
  @IsNotEmpty()
  price: number

  @ApiPropertyOptional({
    format: 'string',
  })
  @IsString()
  @IsOptional()
  category?: string

  @IsOptional()
  userId: string
}

export class ProductCreateResponseDto implements ProductCreateResponse {
  @ApiProperty({
    format: 'uuid',
  })
  id: string
}
