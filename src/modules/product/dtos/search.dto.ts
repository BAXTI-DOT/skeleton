import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger'
import { IsString, IsNumber, IsOptional } from 'class-validator'
import { Transform } from 'class-transformer'
import type { ProductSearchRequest, ProductSearchEntity, ProductSearchResponse } from '../interfaces'

export class ProductSearchRequestDto implements ProductSearchRequest {
  @ApiPropertyOptional({ format: 'string' })
  @IsString()
  @IsOptional()
  search?: string

  @ApiPropertyOptional({ format: 'number' })
  @Transform(({ value }) => (value !== undefined ? Number(value) : undefined))
  @IsNumber()
  @IsOptional()
  minPrice?: number

  @ApiPropertyOptional({ format: 'number' })
  @Transform(({ value }) => (value !== undefined ? Number(value) : undefined))
  @IsNumber()
  @IsOptional()
  maxPrice?: number

  @ApiPropertyOptional({ format: 'string' })
  @IsString()
  @IsOptional()
  category?: string

  @ApiPropertyOptional({ format: 'number' })
  @Transform(({ value }) => (value !== undefined ? Number(value) : undefined))
  @IsNumber()
  @IsOptional()
  limit?: number

  @ApiPropertyOptional({ format: 'number' })
  @Transform(({ value }) => (value !== undefined ? Number(value) : undefined))
  @IsNumber()
  @IsOptional()
  offset?: number
}

export class ProductSearchEntityDto implements ProductSearchEntity {
  @ApiProperty({
    format: 'uuid',
  })
  id: string

  @ApiProperty({
    format: 'string',
  })
  name: string

  @ApiProperty({
    format: 'string',
  })
  description: string

  @ApiProperty({
    format: 'number',
  })
  price: number

  @ApiProperty({
    format: 'string',
  })
  category: string

  @ApiProperty({
    format: 'string',
  })
  created_by: string

  @ApiProperty({
    format: 'string',
  })
  created_at: string
}

export class ProductSearchEntityResponseDto implements ProductSearchResponse {
  @ApiProperty({
    type: ProductSearchEntityDto,
    format: 'array',
    isArray: true,
  })
  items: ProductSearchEntity[]

  @ApiProperty({
    format: 'number',
  })
  offset: number

  @ApiProperty({
    format: 'number',
  })
  limit: number
}
