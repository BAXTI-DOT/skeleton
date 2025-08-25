import { ApiProperty } from '@nestjs/swagger'
import { IsUUID, IsNotEmpty } from 'class-validator'
import type { ProductFindOneRequest, ProductFindOneResponse } from '../interfaces'

export class ProductFindOneRequestDto implements ProductFindOneRequest {
  @ApiProperty({
    format: 'uuid',
  })
  @IsUUID()
  @IsNotEmpty()
  id: string
}

export class ProductFindOneResponseDto implements ProductFindOneResponse {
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
