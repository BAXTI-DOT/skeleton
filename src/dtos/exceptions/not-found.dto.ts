import { ExceptionParams, HttpMessage } from '@exceptions'
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger'

export class NotFoundDto implements Pick<ExceptionParams, 'message' | 'details'> {
  @ApiProperty({
    example: HttpMessage.NOT_FOUND,
  })
  message: string

  @ApiPropertyOptional()
  details?: unknown
}
