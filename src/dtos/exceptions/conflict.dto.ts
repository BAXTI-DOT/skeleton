import { ExceptionParams, HttpMessage } from '@exceptions'
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger'

export class ConflictDto implements Pick<ExceptionParams, 'message' | 'details'> {
  @ApiProperty({
    example: HttpMessage.CONFLICT,
  })
  message: string

  @ApiPropertyOptional()
  details?: unknown
}
