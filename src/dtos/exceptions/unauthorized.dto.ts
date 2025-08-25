import { ExceptionParams, HttpMessage } from '@exceptions'
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger'

export class UnauthorizedDto implements Pick<ExceptionParams, 'message' | 'details'> {
  @ApiProperty({
    example: HttpMessage.UNAUTHORIZED,
  })
  message: string

  @ApiPropertyOptional()
  details?: unknown
}
