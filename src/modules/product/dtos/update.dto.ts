import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger'
import { IsString, IsNotEmpty, IsNumber, IsOptional } from 'class-validator'
import type { ProductUpdateRequest, ProductUpdateResponse } from '../interfaces'

export class ProductUpdateRequestDto implements ProductUpdateRequest {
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
  created_by?: string

  @ApiPropertyOptional({
    format: 'string',
  })
  @IsString()
  @IsOptional()
  category?: string
}

export class ProductUpdateResponseDto implements ProductUpdateResponse {
  @ApiProperty({
    format: 'uuid',
  })
  id: string
}
