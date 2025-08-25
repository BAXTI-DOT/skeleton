import { ExceptionParams, HttpMessage } from '@exceptions'
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger'

export class UnprocessableEntityDto implements Pick<ExceptionParams, 'message' | 'details'> {
  @ApiProperty({
    example: HttpMessage.UNPROCESSABLE_ENTITY,
  })
  message: string

  @ApiPropertyOptional()
  details?: unknown
}
