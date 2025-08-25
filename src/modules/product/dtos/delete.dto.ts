import { ApiProperty } from '@nestjs/swagger'
import { IsNotEmpty, IsUUID } from 'class-validator'
import type { ProductDeleteRequest, ProductDeleteResponse } from '../interfaces'

export class ProductDeleteRequestDto implements ProductDeleteRequest {
  @ApiProperty({
    format: 'uuid',
  })
  @IsUUID()
  @IsNotEmpty()
  id: string
}

export class ProductDeleteResponseDto implements ProductDeleteResponse {
  @ApiProperty({
    format: 'uuid',
  })
  id: string
}
